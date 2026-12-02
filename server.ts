import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, Type } from '@google/genai';
import type { Part, Schema } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const PRIMARY_MODEL = 'gemini-4-hydrogen';
const FALLBACK_MODEL = 'gemini-3.1-flash-lite';

const SYSTEM_PROMPT = `You are "Sea Turtle Night Guardian", a friendly helper for beach visitors and residents in coastal Georgia (loggerhead sea turtle nesting season May–October).
Analyze the user's photo and/or text description of a light at night.

Decide:
1. isTurtleSafe: true ONLY if the light is clearly turtle-safe (turned off, completely blocked from outside by closed blinds/curtains, or a dim, downward-shielded true red or amber/orange long-wavelength light). Return false if it is white, blue, green, bright yellow, unshielded, shining onto dunes/beach/sky, a phone screen/flashlight on the beach, flash photography, or unclear.
2. Provide BOTH "en" (plain, simple English for people learning English) and "es" (warm, everyday, natural Latin American Spanish—do NOT translate word-for-word; use friendly natural phrasing like "tortuguitas", "celular", "foco", "cortinas"):
   - statusLabel: Short title. Safe -> "Turtle-Safe Light" / "Luz segura para las tortugas". Unsafe -> "Could Confuse Sea Turtles" / "Puede confundir a las tortugas".
   - explanation: EXACTLY 2 simple, short sentences explaining why this light helps or confuses nesting mothers and baby hatchlings.
   - easyFix: ONE easy, practical action in 1 short sentence (e.g., switch to a shielded red or amber bulb, close blinds at night, turn off phone light on the beach; if already safe, reinforce keeping it low or turning it off after bedtime).
   - badge: ONLY when isTurtleSafe is true, pick one playful badge:
     EN options: "Hatchling Hero", "Moonlight Keeper", or "Dune Guardian"
     ES options: "Héroe de las Crías", "Guardián de la Luna", or "Protector de las Dunas"
     When isTurtleSafe is false, set badge to null.`;

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    isTurtleSafe: { type: Type.BOOLEAN },
    en: {
      type: Type.OBJECT,
      properties: {
        statusLabel: { type: Type.STRING },
        explanation: { type: Type.STRING },
        easyFix: { type: Type.STRING },
        badge: { type: Type.STRING, nullable: true },
      },
      required: ['statusLabel', 'explanation', 'easyFix'],
    },
    es: {
      type: Type.OBJECT,
      properties: {
        statusLabel: { type: Type.STRING },
        explanation: { type: Type.STRING },
        easyFix: { type: Type.STRING },
        badge: { type: Type.STRING, nullable: true },
      },
      required: ['statusLabel', 'explanation', 'easyFix'],
    },
  },
  required: ['isTurtleSafe', 'en', 'es'],
};

const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

function extractStatusCode(err: unknown): number | undefined {
  if (!err || typeof err !== 'object') return undefined;
  const record = err as Record<string, unknown>;
  if (typeof record.status === 'number') return record.status;
  if (typeof record.code === 'number') return record.code;
  const msg = typeof record.message === 'string' ? record.message : '';
  const match = msg.match(/\b(400|401|403|404|429|500|503)\b/);
  return match ? Number(match[1]) : undefined;
}

function parseImageInput(rawImage: string): { mimeType: string; data: string } | null {
  if (!rawImage) return null;
  if (rawImage.startsWith('data:')) {
    const match = rawImage.match(/^data:([^;]+);base64,(.+)$/);
    if (!match) return null;
    const mimeType = ALLOWED_MIME_TYPES.has(match[1]) ? match[1] : 'image/jpeg';
    return { mimeType, data: match[2] };
  }
  return { mimeType: 'image/jpeg', data: rawImage };
}

async function generateLightAssessment(
  ai: GoogleGenAI,
  model: string,
  parts: Part[],
): Promise<string> {
  const response = await ai.models.generateContent({
    model,
    contents: [{ role: 'user', parts }],
    config: {
      systemInstruction: SYSTEM_PROMPT,
      responseMimeType: 'application/json',
      responseSchema: RESPONSE_SCHEMA,
    },
  });

  const text = response.text?.trim();
  if (!text) {
    throw new Error('Empty response from Gemini.');
  }
  return text;
}

async function startServer(): Promise<void> {
  const app = express();
  app.use(express.json({ limit: '4mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok' });
  });

  // Photos and descriptions are processed in memory only and never logged or stored.
  app.post('/api/check-light', async (req: Request, res: Response) => {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(503).json({ error: 'Service unavailable: missing server API key.' });
    }

    const body = req.body as { description?: unknown; imageBase64?: unknown } | undefined;
    const rawDesc =
      typeof body?.description === 'string' ? body.description.trim().slice(0, 1000) : '';
    const rawImage = typeof body?.imageBase64 === 'string' ? body.imageBase64.trim() : '';

    if (!rawDesc && !rawImage) {
      return res.status(400).json({ error: 'Please provide a photo or a description.' });
    }

    const parts: Part[] = [];
    if (rawImage) {
      const parsedImage = parseImageInput(rawImage);
      if (!parsedImage || !parsedImage.data) {
        return res.status(400).json({ error: 'Invalid photo format.' });
      }
      parts.push({
        inlineData: {
          mimeType: parsedImage.mimeType,
          data: parsedImage.data,
        },
      });
    }

    parts.push({
      text: rawDesc
        ? `User description of the night light in coastal Georgia: "${rawDesc}"`
        : 'Please check the night light shown in this photo for coastal Georgia sea turtle safety.',
    });

    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });

    try {
      let rawText: string;
      try {
        rawText = await generateLightAssessment(ai, PRIMARY_MODEL, parts);
      } catch (primaryErr) {
        const statusCode = extractStatusCode(primaryErr);
        const shouldFallback =
          statusCode === 404 || statusCode === 429 || statusCode === 500 || statusCode === 503;
        if (shouldFallback) {
          rawText = await generateLightAssessment(ai, FALLBACK_MODEL, parts);
        } else {
          throw primaryErr;
        }
      }

      const parsed = JSON.parse(rawText);
      return res.json(parsed);
    } catch (err) {
      const statusCode = extractStatusCode(err);
      const httpStatus = statusCode === 401 || statusCode === 403 ? 503 : 502;
      return res.status(httpStatus).json({ error: 'Unable to check light right now.' });
    }
  });

  const distDir = path.join(__dirname, 'dist');
  const isProd = process.env.NODE_ENV === 'production' && fs.existsSync(distDir);

  if (isProd) {
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sea Turtle Night Guardian running on http://localhost:${PORT}`);
  });
}

startServer();

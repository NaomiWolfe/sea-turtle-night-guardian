import { useCallback, useEffect, useRef, useState } from 'react';
import type { ChangeEvent } from 'react';
import { LightInputPanel } from './components/LightInputPanel';
import { ResultPanel } from './components/ResultPanel';
import { TurtleEmblem } from './components/TurtleEmblem';
import { COPY, PROXY_ENDPOINT } from './copy';
import type { ErrorType, ExampleKey, Language, LightCheckResult } from './types';
import { processPhotoFile } from './utils/image';

export default function App() {
  // Volatile in-memory state only (no cookies, localStorage, or server persistence)
  const [lang, setLang] = useState<Language>('en');
  const [imageBase64, setImageBase64] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [result, setResult] = useState<LightCheckResult | null>(null);
  const [errorType, setErrorType] = useState<ErrorType | null>(null);
  const [isChecking, setIsChecking] = useState(false);
  const [announcement, setAnnouncement] = useState('');

  const photoInputRef = useRef<HTMLInputElement | null>(null);
  const clearPhotoBtnRef = useRef<HTMLButtonElement | null>(null);
  const descRef = useRef<HTMLTextAreaElement | null>(null);
  const resultPanelRef = useRef<HTMLElement | null>(null);

  const copy = COPY[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const announce = useCallback((message: string) => {
    setAnnouncement('');
    requestAnimationFrame(() => {
      setAnnouncement(message);
    });
  }, []);

  const handleLanguageChange = (nextLang: Language) => {
    setLang(nextLang);
  };

  const handlePhotoSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorType(null);

    try {
      const processed = await processPhotoFile(file);
      setImageBase64(processed);
      announce(COPY[lang].photoReadySr);
      requestAnimationFrame(() => {
        clearPhotoBtnRef.current?.focus();
      });
    } catch {
      setImageBase64(null);
      if (photoInputRef.current) {
        photoInputRef.current.value = '';
      }
      setErrorType('imageRead');
    }
  };

  const handleClearPhoto = () => {
    setImageBase64(null);
    if (photoInputRef.current) {
      photoInputRef.current.value = '';
    }
    announce(COPY[lang].photoRemovedSr);
    requestAnimationFrame(() => {
      photoInputRef.current?.focus();
    });
  };

  const handleDescriptionChange = (value: string) => {
    setDescription(value);
    if (errorType === 'noInput' && value.trim()) {
      setErrorType(null);
    }
  };

  const handleSelectExample = (key: ExampleKey) => {
    const ex = COPY[lang].examples[key];
    setDescription(ex.text);
    setErrorType(null);
    announce(COPY[lang].exampleAdded);
  };

  const handleCheckLight = async () => {
    const currentCopy = COPY[lang];
    setErrorType(null);

    const trimmedDesc = description.trim();
    if (!imageBase64 && !trimmedDesc) {
      setErrorType('noInput');
      descRef.current?.focus();
      return;
    }

    setIsChecking(true);
    announce(currentCopy.checkingBtn);

    try {
      const response = await fetch(PROXY_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imageBase64 || '',
          description: trimmedDesc,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = (await response.json()) as LightCheckResult;
      setResult(data);

      const localized = data[lang] || data.en;
      const badgeMsg = data.isTurtleSafe && localized.badge ? ` ${localized.badge}.` : '';
      announce(
        `${localized.statusLabel}.${badgeMsg} ${currentCopy.whyHeading}: ${localized.explanation} ${currentCopy.fixHeading}: ${localized.easyFix}`,
      );

      if (window.innerWidth < 860) {
        requestAnimationFrame(() => {
          resultPanelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
    } catch {
      setErrorType(imageBase64 ? 'apiPhotoFail' : 'apiGeneralFail');
    } finally {
      setIsChecking(false);
    }
  };

  const handleReset = () => {
    setImageBase64(null);
    setDescription('');
    setResult(null);
    setErrorType(null);
    requestAnimationFrame(() => {
      photoInputRef.current?.focus();
    });
  };

  return (
    <div className="flex min-h-dvh justify-center px-3.5 py-4 sm:px-6 sm:py-6">
      <a
        href="#mainWorkspace"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#fbbf24] focus:px-4 focus:py-2.5 focus:font-extrabold focus:text-[#08121f]"
      >
        {copy.skipLink}
      </a>

      {/* Dedicated polite live region for screen readers */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      <div className="flex w-full max-w-5xl flex-col justify-between gap-4 sm:gap-5">
        {/* Top Bar & Coastal Context */}
        <div className="flex flex-col gap-3">
          <header className="flex items-center justify-between gap-4 rounded-2xl border border-slate-400/25 bg-[#0e2744]/95 px-4 py-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <TurtleEmblem />
              <h1 className="truncate text-lg font-extrabold tracking-tight text-[#f8fafc] sm:text-2xl">
                {copy.title}
              </h1>
            </div>

            <div
              className="inline-flex shrink-0 items-center rounded-xl border border-slate-500/60 bg-[#07172b] p-1"
              role="group"
              aria-label="Language / Idioma"
            >
              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                aria-pressed={lang === 'en'}
                aria-label="English"
                className={`min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-bold transition-colors duration-150 ${
                  lang === 'en'
                    ? 'bg-[#fbbf24] text-[#08121f]'
                    : 'text-[#f8fafc] hover:text-[#5eead4]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange('es')}
                aria-pressed={lang === 'es'}
                aria-label="Español"
                className={`min-h-[40px] cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-bold transition-colors duration-150 ${
                  lang === 'es'
                    ? 'bg-[#fbbf24] text-[#08121f]'
                    : 'text-[#f8fafc] hover:text-[#5eead4]'
                }`}
              >
                ES
              </button>
            </div>
          </header>

          <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 px-1 text-sm font-medium text-[#d1d9e6] sm:text-[0.95rem]">
            <span className="font-semibold text-[#5eead4]">{copy.subtitle}</span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span>{copy.seasonNote}</span>
          </p>
        </div>

        {/* Single-Screen Two-Column Workspace */}
        <main
          id="mainWorkspace"
          className="grid flex-1 grid-cols-1 items-stretch gap-4 lg:grid-cols-[1.06fr_0.94fr] lg:gap-5"
        >
          <LightInputPanel
            lang={lang}
            copy={copy}
            imageBase64={imageBase64}
            description={description}
            errorType={errorType}
            isChecking={isChecking}
            photoInputRef={photoInputRef}
            clearPhotoBtnRef={clearPhotoBtnRef}
            descRef={descRef}
            onPhotoSelect={handlePhotoSelect}
            onClearPhoto={handleClearPhoto}
            onDescriptionChange={handleDescriptionChange}
            onSelectExample={handleSelectExample}
            onCheckLight={handleCheckLight}
          />

          <ResultPanel
            lang={lang}
            copy={copy}
            result={result}
            panelRef={resultPanelRef}
            onReset={handleReset}
          />
        </main>

        {/* Privacy & Georgia DNR Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-xl border border-slate-400/20 bg-[#0a1e36]/90 px-4 py-3 text-sm text-[#d1d9e6]">
          <span>
            <strong className="font-semibold text-[#5eead4]">{copy.privacyStrong}</strong>{' '}
            {copy.privacyText}
          </span>
          <span>{copy.dnrText}</span>
        </footer>
      </div>
    </div>
  );
}

import type { ChangeEvent, RefObject } from 'react';
import { Camera, Loader2, Trash2 } from 'lucide-react';
import { EXAMPLE_KEYS } from '../copy';
import type { LanguageCopy } from '../copy';
import type { ErrorType, ExampleKey, Language } from '../types';

interface LightInputPanelProps {
  lang: Language;
  copy: LanguageCopy;
  imageBase64: string | null;
  description: string;
  errorType: ErrorType | null;
  isChecking: boolean;
  photoInputRef: RefObject<HTMLInputElement | null>;
  clearPhotoBtnRef: RefObject<HTMLButtonElement | null>;
  descRef: RefObject<HTMLTextAreaElement | null>;
  onPhotoSelect: (e: ChangeEvent<HTMLInputElement>) => void;
  onClearPhoto: () => void;
  onDescriptionChange: (value: string) => void;
  onSelectExample: (key: ExampleKey) => void;
  onCheckLight: () => void;
}

export function LightInputPanel({
  lang,
  copy,
  imageBase64,
  description,
  errorType,
  isChecking,
  photoInputRef,
  clearPhotoBtnRef,
  descRef,
  onPhotoSelect,
  onClearPhoto,
  onDescriptionChange,
  onSelectExample,
  onCheckLight,
}: LightInputPanelProps) {
  const errorPair = errorType ? copy.bilingualErrors[errorType] : null;

  return (
    <section
      className="flex flex-col gap-5 rounded-2xl border border-slate-400/25 bg-[#0e2744]/95 p-5 sm:p-6"
      aria-labelledby="inputHeading"
    >
      <h2 id="inputHeading" className="text-lg font-bold tracking-tight text-[#f8fafc] sm:text-xl">
        {copy.inputHeading}
      </h2>

      {/* Photo capture / upload or in-memory preview */}
      {!imageBase64 ? (
        <label
          htmlFor="photoInput"
          className="group relative flex min-h-[82px] cursor-pointer items-center gap-3.5 rounded-xl border-2 border-dashed border-[#5eead4]/75 bg-[#07172b] p-4 transition-colors duration-150 hover:border-[#5eead4] hover:bg-[#0a203b] focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-[#fbbf24]"
        >
          <input
            ref={photoInputRef}
            id="photoInput"
            type="file"
            accept="image/*"
            onChange={onPhotoSelect}
            aria-label={copy.photoInputLabel}
            aria-describedby="uploadSub"
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
          <div
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#133b4e] text-[#5eead4] transition-transform duration-150 group-hover:scale-105"
            aria-hidden="true"
          >
            <Camera className="h-6 w-6" strokeWidth={2} />
          </div>
          <div className="min-w-0" aria-hidden="true">
            <strong className="block text-base font-bold text-[#5eead4]">{copy.uploadTitle}</strong>
            <span id="uploadSub" className="block text-sm text-[#d1d9e6]">
              {copy.uploadSub}
            </span>
          </div>
        </label>
      ) : (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#5eead4]/70 bg-[#07172b] p-3">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={imageBase64}
              alt={copy.previewAlt}
              referrerPolicy="no-referrer"
              className="h-16 w-16 shrink-0 rounded-lg border border-slate-500/50 object-cover"
            />
            <div className="min-w-0">
              <strong className="block text-sm font-bold text-[#f8fafc]">{copy.previewLabel}</strong>
              <span className="block text-sm text-[#d1d9e6]">{copy.previewNote}</span>
            </div>
          </div>
          <button
            ref={clearPhotoBtnRef}
            type="button"
            onClick={onClearPhoto}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-500/60 bg-[#173457] px-3.5 py-2 text-sm font-bold text-[#f8fafc] transition-colors duration-150 hover:bg-[#1f4470]"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>{copy.remove}</span>
          </button>
        </div>
      )}

      {/* Text description input */}
      <div className="flex flex-col gap-2">
        <label htmlFor="lightDesc" className="text-sm font-semibold text-[#f8fafc] sm:text-base">
          {copy.descLabel}
        </label>
        <textarea
          ref={descRef}
          id="lightDesc"
          rows={3}
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          placeholder={copy.descPlaceholder}
          maxLength={1000}
          className="min-h-[96px] w-full resize-y rounded-xl border border-slate-500/60 bg-[#07172b] px-3.5 py-3 text-base text-[#f8fafc] placeholder-[#b3c1d4] transition-colors duration-150 hover:border-slate-400/80"
        />
      </div>

      {/* Interactive quick-example buttons */}
      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label={copy.examplesGroupLabel}
      >
        {EXAMPLE_KEYS.map((key) => {
          const ex = copy.examples[key];
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectExample(key)}
              aria-label={ex.aria}
              className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-lg border border-[#5eead4]/55 bg-[#0b263d] px-3.5 py-2 text-sm font-semibold text-[#5eead4] transition-colors duration-150 hover:border-[#5eead4] hover:bg-[#133b4e]"
            >
              {ex.label}
            </button>
          );
        })}
      </div>

      {/* Bilingual accessible error alert */}
      {errorPair && (
        <div
          role="alert"
          aria-live="assertive"
          className="flex flex-col gap-2 rounded-xl border border-[#fca5a5] bg-[#3b1520] px-4 py-3 text-sm text-[#fecaca]"
        >
          <p className="font-medium leading-relaxed">{errorPair.primary}</p>
          <p
            lang={lang === 'en' ? 'es' : 'en'}
            className="border-t border-[#fca5a5]/30 pt-2 text-[0.875rem] leading-relaxed text-[#ffe4e6]"
          >
            {errorPair.secondary}
          </p>
        </div>
      )}

      {/* Primary action CTA */}
      <button
        type="button"
        onClick={onCheckLight}
        disabled={isChecking}
        aria-busy={isChecking}
        className="mt-auto inline-flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-br from-[#fbbf24] to-[#f59e0b] px-5 py-3 text-lg font-extrabold text-[#08121f] shadow-[0_6px_20px_rgba(245,158,11,0.24)] transition-all duration-150 hover:brightness-105 active:scale-[0.99] disabled:cursor-wait disabled:opacity-75"
      >
        {isChecking && <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />}
        <span>{isChecking ? copy.checkingBtn : copy.checkBtn}</span>
      </button>
    </section>
  );
}

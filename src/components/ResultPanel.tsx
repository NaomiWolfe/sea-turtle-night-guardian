import type { RefObject } from 'react';
import { AlertTriangle, Award, RotateCcw, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import type { LanguageCopy } from '../copy';
import type { Language, LightCheckResult } from '../types';

interface ResultPanelProps {
  lang: Language;
  copy: LanguageCopy;
  result: LightCheckResult | null;
  panelRef: RefObject<HTMLElement | null>;
  onReset: () => void;
}

export function ResultPanel({ lang, copy, result, panelRef, onReset }: ResultPanelProps) {
  const localized = result ? result[lang] || result.en : null;
  const isSafe = Boolean(result?.isTurtleSafe);

  return (
    <section
      ref={panelRef}
      className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-400/25 bg-[#0e2744]/95 p-5 sm:p-6"
      aria-labelledby="resultHeading"
    >
      <h2 id="resultHeading" className="text-lg font-bold tracking-tight text-[#f8fafc] sm:text-xl">
        {copy.resultHeading}
      </h2>

      {!result || !localized ? (
        <div className="flex flex-1 flex-col justify-center">
          <ol className="divide-y divide-slate-400/15">
            <li className="py-4 first:pt-1">
              <div className="flex items-baseline gap-3">
                <span className="shrink-0 font-mono text-sm font-bold text-[#5eead4] tabular-nums">
                  01
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#f8fafc]">{copy.tip1Title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#d1d9e6] sm:text-[0.96rem]">
                    {copy.tip1}
                  </p>
                </div>
              </div>
            </li>
            <li className="py-4">
              <div className="flex items-baseline gap-3">
                <span className="shrink-0 font-mono text-sm font-bold text-[#fbbf24] tabular-nums">
                  02
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#f8fafc]">{copy.tip2Title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#d1d9e6] sm:text-[0.96rem]">
                    {copy.tip2}
                  </p>
                </div>
              </div>
            </li>
            <li className="py-4 last:pb-1">
              <div className="flex items-baseline gap-3">
                <span className="shrink-0 font-mono text-sm font-bold text-[#5eead4] tabular-nums">
                  03
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#f8fafc]">{copy.tip3Title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#d1d9e6] sm:text-[0.96rem]">
                    {copy.tip3}
                  </p>
                </div>
              </div>
            </li>
          </ol>
        </div>
      ) : (
        <motion.div
          key={`${isSafe}-${localized.statusLabel}`}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-1 flex-col gap-5"
        >
          {/* Status Banner */}
          <div
            className={`flex flex-col gap-3 rounded-xl border-2 p-4 ${
              isSafe
                ? 'border-[#5eead4] bg-[#133b4e]'
                : 'border-[#fbbf24] bg-[#2e2f2b]'
            }`}
          >
            <div
              className={`flex items-center gap-2.5 text-xl font-extrabold tracking-tight ${
                isSafe ? 'text-[#5eead4]' : 'text-[#fde68a]'
              }`}
            >
              {isSafe ? (
                <ShieldCheck className="h-6 w-6 shrink-0" aria-hidden="true" />
              ) : (
                <AlertTriangle className="h-6 w-6 shrink-0" aria-hidden="true" />
              )}
              <span>{localized.statusLabel}</span>
            </div>

            {isSafe && localized.badge && (
              <div className="flex items-center gap-2 border-t border-[#5eead4]/25 pt-3">
                <Award className="h-5 w-5 shrink-0 text-[#fbbf24]" aria-hidden="true" />
                <div className="flex flex-wrap items-baseline gap-x-2 text-sm">
                  <span className="font-medium text-[#d1d9e6]">{copy.badgeLabel}:</span>
                  <span className="text-base font-extrabold text-[#fde68a]">{localized.badge}</span>
                </div>
              </div>
            )}
          </div>

          {/* Why & One Easy Fix separated by clean hairline divider */}
          <div className="flex flex-1 flex-col divide-y divide-slate-400/15">
            <div className="pb-4">
              <h3 className="text-sm font-bold text-[#5eead4]">{copy.whyHeading}</h3>
              <p className="mt-1.5 text-base leading-relaxed text-[#f8fafc]">
                {localized.explanation}
              </p>
            </div>

            <div className="pt-4">
              <h3 className="text-sm font-bold text-[#fde68a]">{copy.fixHeading}</h3>
              <p className="mt-1.5 text-base leading-relaxed text-[#f8fafc]">
                {localized.easyFix}
              </p>
            </div>
          </div>

          {/* Reset button */}
          <button
            type="button"
            onClick={onReset}
            className="mt-auto inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#5eead4]/75 bg-[#0a203b] px-4 py-2.5 text-base font-bold text-[#5eead4] transition-colors duration-150 hover:border-[#5eead4] hover:bg-[#133b4e]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{copy.resetBtn}</span>
          </button>
        </motion.div>
      )}
    </section>
  );
}

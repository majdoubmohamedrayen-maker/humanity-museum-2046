import React from 'react';
import { ArrowUpRight, Compass, Sparkles } from 'lucide-react';
import type { Language } from '../types/museum';
import { UI_COPY } from '../data/translations';

interface ClosingSectionProps {
  lang: Language;
  onExploreFuture: () => void;
  onOpenProgress: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  lang,
  onExploreFuture,
  onOpenProgress,
}) => {
  const copy = UI_COPY[lang];

  return (
    <footer className="relative overflow-hidden py-24 sm:py-32">
      {/* Glow Ambient */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-cyan-500/20 via-blue-600/20 to-purple-600/25 blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/35 bg-cyan-950/40 px-4 py-1.5 font-mono text-xs tracking-widest text-cyan-300">
          <Sparkles className="h-4 w-4 text-purple-400" />
          <span>{copy.closing.eyebrow}</span>
        </div>

        <h2 className="bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text font-display text-3xl font-bold leading-tight tracking-tight text-transparent sm:text-5xl lg:text-6xl">
          “{copy.closing.quote}”
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
          {copy.closing.subtext}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onExploreFuture}
            className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 px-8 py-4 font-display text-sm font-bold tracking-wider text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_48px_rgba(168,85,247,0.6)] sm:text-base"
          >
            <span>{copy.closing.cta}</span>
            <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={onOpenProgress}
            className="inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-slate-950/70 px-6 py-4 font-display text-sm font-semibold text-purple-200 transition hover:border-cyan-400 hover:text-white"
          >
            <Compass className="h-4 w-4 text-cyan-300" />
            <span>{copy.closing.resetTour}</span>
          </button>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-xs leading-relaxed text-slate-400">
          {copy.closing.footerNote}
        </div>
      </div>
    </footer>
  );
};

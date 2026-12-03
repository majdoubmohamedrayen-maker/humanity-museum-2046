import React from 'react';
import { CheckCircle2, FlaskConical, History, Sparkles, X } from 'lucide-react';
import type { ExhibitItem, Language } from '../types/museum';
import { UI_COPY, t } from '../data/translations';

interface ExhibitModalProps {
  exhibit: ExhibitItem | null;
  roomImage: string;
  lang: Language;
  onClose: () => void;
}

export const ExhibitModal: React.FC<ExhibitModalProps> = ({
  exhibit,
  roomImage,
  lang,
  onClose,
}) => {
  if (!exhibit) return null;
  const copy = UI_COPY[lang];
  const isFuture = exhibit.era === 'future';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className={`glass-panel holo-scanline relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8 ${
          isFuture ? 'neon-border-purple border-purple-400/45' : 'neon-border-cyan border-cyan-400/45'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border border-white/15 bg-slate-900/80 p-2 text-slate-300 transition hover:border-cyan-400 hover:text-white"
          aria-label={copy.rooms.closeModal}
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mb-4 flex flex-wrap items-center gap-2.5 pr-10">
          <span className="rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-xs font-bold text-cyan-200">
            {exhibit.year}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[11px] font-semibold ${
              isFuture
                ? 'border border-purple-400/45 bg-purple-500/20 text-purple-200'
                : 'border border-cyan-400/45 bg-cyan-500/20 text-cyan-200'
            }`}
          >
            {isFuture ? (
              <FlaskConical className="h-3.5 w-3.5" />
            ) : (
              <History className="h-3.5 w-3.5" />
            )}
            {isFuture ? copy.timeline.futureTag : copy.timeline.historicalTag}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[11px] text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {copy.rooms.inspectedBtn}
          </span>
        </div>

        <div className="relative mb-6 overflow-hidden rounded-2xl border border-white/10">
          <img
            src={roomImage}
            alt={t(exhibit.title, lang)}
            className="h-52 w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 font-display text-xl font-bold text-white sm:text-2xl">
            {t(exhibit.title, lang)}
          </div>
        </div>

        <p className="text-base font-medium text-cyan-200">
          {t(exhibit.tagline, lang)}
        </p>

        <p className="mt-4 leading-relaxed text-slate-300">
          {t(exhibit.description, lang)}
        </p>

        <div className="mt-6 rounded-2xl border border-purple-400/30 bg-purple-950/30 p-4">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-purple-300">
            <Sparkles className="h-4 w-4" />
            <span>{copy.rooms.breakthroughLabel}</span>
          </div>
          <p className="mt-1.5 text-sm text-slate-200">
            {t(exhibit.breakthrough, lang)}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {exhibit.specs.map((spec, index) => (
            <div
              key={index}
              className="rounded-xl border border-white/10 bg-slate-950/65 p-3"
            >
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
                {t(spec.label, lang)}
              </div>
              <div className="mt-1 font-display text-sm font-semibold text-white">
                {spec.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import {
  Bot,
  Building2,
  CheckCircle2,
  Eye,
  FlaskConical,
  Layers,
  Sparkles,
  TrainFront,
  X,
} from 'lucide-react';
import type { FutureConcept, Language } from '../types/museum';
import { FUTURE_CONCEPTS } from '../data/futureGalleryData';
import { UI_COPY, t } from '../data/translations';

interface FutureGalleryProps {
  lang: Language;
  exploredIds: Set<string>;
  onInspectConcept: (id: string) => void;
  /** Deep link (#exhibit=<id>, used by the Nova AI guide): opens this concept. */
  requestedConcept?: { id: string } | null;
}

type DomainFilter = 'all' | FutureConcept['domain'];

const DOMAIN_ICONS: Record<FutureConcept['domain'], React.FC<{ className?: string }>> = {
  holography: Layers,
  transport: TrainFront,
  cities: Building2,
  robotics: Bot,
};

export const FutureGallery: React.FC<FutureGalleryProps> = ({
  lang,
  exploredIds,
  onInspectConcept,
  requestedConcept,
}) => {
  const [domainFilter, setDomainFilter] = useState<DomainFilter>('all');
  const [selectedConcept, setSelectedConcept] = useState<FutureConcept | null>(null);

  useEffect(() => {
    if (!requestedConcept) return;
    const found = FUTURE_CONCEPTS.find((c) => c.id === requestedConcept.id);
    if (found) {
      setDomainFilter('all');
      setSelectedConcept(found);
      onInspectConcept(found.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedConcept]);
  const copy = UI_COPY[lang];

  const filtered =
    domainFilter === 'all'
      ? FUTURE_CONCEPTS
      : FUTURE_CONCEPTS.filter((c) => c.domain === domainFilter);

  const handleInspect = (concept: FutureConcept) => {
    setSelectedConcept(concept);
    onInspectConcept(concept.id);
  };

  return (
    <section
      id="future-gallery"
      className="relative border-b border-purple-500/20 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-purple-400/40 bg-purple-950/45 px-4 py-1 font-mono text-xs tracking-widest text-purple-200">
            <FlaskConical className="h-3.5 w-3.5 text-cyan-300" />
            <span>{copy.gallery.eyebrow}</span>
          </div>
          <h2 className="bg-gradient-to-r from-cyan-200 via-white to-purple-300 bg-clip-text font-display text-3xl font-bold tracking-tight text-transparent sm:text-5xl">
            {copy.gallery.title}
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            {copy.gallery.subtitle}
          </p>
        </div>

        {/* Panoramic 2046 City Showcase + Curatorial Fiction Notice */}
        <div className="glass-panel mt-12 overflow-hidden rounded-3xl border border-purple-500/35 neon-border-purple">
          <div className="relative h-64 sm:h-80 lg:h-96">
            <img
              src="/images/future-2046.jpg"
              alt="A Glimpse Into 2046 Futuristic City"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-[#030712]/35 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl rounded-2xl border border-purple-400/40 bg-[#050919]/85 p-4 backdrop-blur-md">
                <div className="flex items-center gap-2 font-mono text-[11px] font-bold tracking-wider text-purple-300">
                  <Sparkles className="h-4 w-4 text-cyan-300" />
                  <span>{copy.timeline.futureTag}</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {copy.gallery.disclaimer}
                </p>
              </div>
            </div>
          </div>

          {/* Domain Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 border-t border-white/10 bg-[#040817]/90 px-6 py-4">
            {(
              ['all', 'holography', 'transport', 'cities', 'robotics'] as DomainFilter[]
            ).map((dom) => (
              <button
                key={dom}
                type="button"
                onClick={() => setDomainFilter(dom)}
                className={`rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-all ${
                  domainFilter === dom
                    ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-slate-950 shadow-[0_0_16px_rgba(168,85,247,0.45)]'
                    : 'border border-white/10 bg-slate-900/70 text-slate-300 hover:border-purple-400/50 hover:text-white'
                }`}
              >
                {copy.gallery.domains[dom]}
              </button>
            ))}
          </div>
        </div>

        {/* Concept Cards Grid */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {filtered.map((concept) => {
            const Icon = DOMAIN_ICONS[concept.domain];
            const inspected = exploredIds.has(concept.id);

            return (
              <div
                key={concept.id}
                onClick={() => handleInspect(concept)}
                className="glass-panel holo-scanline group cursor-pointer rounded-3xl border border-purple-500/30 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-400/60 hover:shadow-[0_0_35px_rgba(168,85,247,0.28)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-purple-400/40 bg-gradient-to-br from-purple-600/30 to-cyan-500/20 text-cyan-300">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-purple-300">
                          YEAR {concept.year}
                        </span>
                        <span className="rounded-full border border-purple-400/40 bg-purple-500/20 px-2 py-0.5 font-mono text-[10px] text-purple-200">
                          FICTIONAL CONCEPT
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-xl font-bold text-white group-hover:text-cyan-200">
                        {t(concept.title, lang)}
                      </h3>
                    </div>
                  </div>
                </div>

                <p className="mt-3 font-medium text-cyan-300">
                  {t(concept.subtitle, lang)}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {t(concept.description, lang)}
                </p>

                {/* Impact Progress Bar */}
                <div className="mt-5 rounded-2xl border border-white/10 bg-slate-950/60 p-3.5">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="text-slate-400">{copy.gallery.readiness}</span>
                    <span className="font-bold text-cyan-300">{concept.impactScore}/100</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500"
                      style={{ width: `${concept.impactScore}%` }}
                    />
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="rounded-lg border border-cyan-500/30 bg-cyan-950/35 px-2.5 py-1 font-mono text-[11px] text-cyan-200">
                    {t(concept.specBadge, lang)}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${
                      inspected ? 'text-emerald-300' : 'text-purple-300 group-hover:text-cyan-300'
                    }`}
                  >
                    {inspected ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                    {inspected ? copy.rooms.inspectedBtn : copy.gallery.inspectConcept}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Blueprint Modal */}
      {selectedConcept && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={() => setSelectedConcept(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="glass-panel holo-scanline relative w-full max-w-xl rounded-3xl border border-purple-400/50 p-6 neon-border-purple sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedConcept(null)}
              className="absolute right-4 top-4 rounded-full border border-white/15 bg-slate-900/80 p-2 text-slate-300 hover:border-cyan-400 hover:text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="rounded-lg border border-purple-400/40 bg-purple-500/20 px-3 py-1 font-mono text-xs font-bold text-purple-200">
                {selectedConcept.year}
              </span>
              <span className="rounded-full border border-purple-400/45 bg-purple-500/20 px-3 py-1 font-mono text-[11px] font-semibold text-purple-200">
                {copy.timeline.futureTag}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-white">
              {t(selectedConcept.title, lang)}
            </h3>
            <p className="mt-1 font-medium text-cyan-300">
              {t(selectedConcept.subtitle, lang)}
            </p>
            <p className="mt-4 leading-relaxed text-slate-300">
              {t(selectedConcept.description, lang)}
            </p>

            <div className="mt-6 rounded-2xl border border-cyan-400/30 bg-cyan-950/30 p-4">
              <div className="font-mono text-xs font-semibold tracking-wider text-cyan-300">
                {copy.gallery.howItWorks}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                {t(selectedConcept.howItWorks, lang)}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

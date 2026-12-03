import React from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FlaskConical,
  History,
  MapPin,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type { Language, TimelineMilestone } from '../types/museum';
import { TIMELINE_MILESTONES } from '../data/timelineData';
import { UI_COPY, t } from '../data/translations';

interface InteractiveTimelineProps {
  lang: Language;
  selectedId: string;
  onSelectMilestone: (id: string) => void;
  exploredIds: Set<string>;
  onMarkExplored: (id: string) => void;
}

export const InteractiveTimeline: React.FC<InteractiveTimelineProps> = ({
  lang,
  selectedId,
  onSelectMilestone,
  exploredIds,
  onMarkExplored,
}) => {
  const copy = UI_COPY[lang];
  const historical = TIMELINE_MILESTONES.filter((m) => m.era === 'historical');
  const future = TIMELINE_MILESTONES.filter((m) => m.era === 'future');

  const currentIndex = TIMELINE_MILESTONES.findIndex((m) => m.id === selectedId);
  const activeMilestone: TimelineMilestone =
    TIMELINE_MILESTONES[currentIndex >= 0 ? currentIndex : 0];

  const handleSelect = (id: string) => {
    onSelectMilestone(id);
    onMarkExplored(id);
  };

  const handleStep = (delta: number) => {
    const nextIdx =
      (currentIndex + delta + TIMELINE_MILESTONES.length) % TIMELINE_MILESTONES.length;
    handleSelect(TIMELINE_MILESTONES[nextIdx].id);
  };

  const isFuture = activeMilestone.era === 'future';

  return (
    <section
      id="timeline"
      className="relative border-b border-cyan-500/15 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-950/40 px-3.5 py-1 font-mono text-xs tracking-widest text-cyan-300">
            <Clock className="h-3.5 w-3.5" />
            <span>{copy.timeline.eyebrow}</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {copy.timeline.title}
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            {copy.timeline.subtitle}
          </p>
        </div>

        {/* Two Era Banner Cards */}
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <button
            type="button"
            onClick={() => handleSelect(historical[0].id)}
            className={`group rounded-2xl border p-5 text-left transition-all ${
              !isFuture
                ? 'border-cyan-400/60 bg-cyan-950/35 neon-border-cyan'
                : 'border-cyan-500/20 bg-slate-950/50 hover:border-cyan-400/40'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-2xl font-bold text-cyan-300">
                {copy.timeline.periodHistoricalTitle}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-cyan-200">
                <History className="h-3 w-3" />
                {copy.timeline.periodHistoricalBadge}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-300">
              {copy.timeline.periodHistoricalDesc}
            </p>
          </button>

          <button
            type="button"
            onClick={() => handleSelect(future[0].id)}
            className={`group rounded-2xl border p-5 text-left transition-all ${
              isFuture
                ? 'border-purple-400/60 bg-purple-950/35 neon-border-purple'
                : 'border-purple-500/20 bg-slate-950/50 hover:border-purple-400/40'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-2xl font-bold text-purple-300">
                {copy.timeline.periodFutureTitle}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/40 bg-purple-500/15 px-3 py-1 font-mono text-[10px] font-semibold tracking-wider text-purple-200">
                <Sparkles className="h-3 w-3" />
                {copy.timeline.periodFutureBadge}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-300">
              {copy.timeline.periodFutureDesc}
            </p>
          </button>
        </div>

        {/* Interactive Year Rail */}
        <div className="mt-10 rounded-2xl border border-blue-500/25 bg-slate-950/65 p-4 backdrop-blur-md">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* 2006 - 2026 Historical Year Selector */}
            <div>
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
                <span>2006 — 2026 // {copy.timeline.historicalTag}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {historical.map((item) => {
                  const active = item.id === activeMilestone.id;
                  const visited = exploredIds.has(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className={`relative flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-sm font-semibold transition-all duration-200 ${
                        active
                          ? 'scale-105 border-cyan-300 bg-gradient-to-r from-cyan-500/30 to-blue-600/30 text-white shadow-[0_0_20px_rgba(34,211,238,0.4)]'
                          : visited
                          ? 'border-cyan-500/35 bg-cyan-950/35 text-cyan-200 hover:border-cyan-400'
                          : 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-cyan-500/50 hover:text-white'
                      }`}
                    >
                      <span>{item.year}</span>
                      {visited && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2027 - 2046 Future Year Selector */}
            <div className="border-t border-slate-800 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-purple-300">
                <span className="h-2 w-2 rounded-full bg-purple-400 shadow-[0_0_8px_#a855f7]" />
                <span>2027 — 2046 // {copy.timeline.futureTag}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {future.map((item) => {
                  const active = item.id === activeMilestone.id;
                  const visited = exploredIds.has(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      className={`relative flex items-center gap-1.5 rounded-xl border px-3.5 py-2 font-mono text-sm font-semibold transition-all duration-200 ${
                        active
                          ? 'scale-105 border-purple-300 bg-gradient-to-r from-purple-500/35 to-indigo-600/35 text-white shadow-[0_0_20px_rgba(168,85,247,0.45)]'
                          : visited
                          ? 'border-purple-500/35 bg-purple-950/35 text-purple-200 hover:border-purple-400'
                          : 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-purple-500/50 hover:text-white'
                      }`}
                    >
                      <span>{item.year}</span>
                      {visited && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Active Milestone Hologram Detail Card */}
        <div
          className={`glass-panel holo-scanline mt-8 rounded-3xl p-6 transition-all duration-300 sm:p-10 ${
            isFuture ? 'neon-border-purple border-purple-400/35' : 'neon-border-cyan border-cyan-400/35'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-2xl px-4 py-1.5 font-mono text-2xl font-bold sm:text-3xl ${
                  isFuture
                    ? 'bg-purple-500/20 text-purple-200 border border-purple-400/40'
                    : 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
                }`}
              >
                {activeMilestone.year}
              </span>

              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 font-mono text-xs font-semibold tracking-wider ${
                  isFuture
                    ? 'border border-purple-400/50 bg-purple-500/20 text-purple-200'
                    : 'border border-cyan-400/50 bg-cyan-500/20 text-cyan-200'
                }`}
              >
                {isFuture ? (
                  <FlaskConical className="h-3.5 w-3.5" />
                ) : (
                  <History className="h-3.5 w-3.5" />
                )}
                {isFuture ? copy.timeline.futureTag : copy.timeline.historicalTag}
              </span>

              <span className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 font-mono text-xs text-slate-300">
                {copy.rooms.categories[activeMilestone.category]}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                className="rounded-xl border border-slate-700 bg-slate-900/80 p-2.5 text-slate-300 transition hover:border-cyan-400/60 hover:text-white"
                aria-label="Previous milestone"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                className="rounded-xl border border-slate-700 bg-slate-900/80 p-2.5 text-slate-300 transition hover:border-cyan-400/60 hover:text-white"
                aria-label="Next milestone"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {t(activeMilestone.title, lang)}
              </h3>
              <p className="mt-3 text-base font-medium text-cyan-200/95 sm:text-lg">
                {t(activeMilestone.summary, lang)}
              </p>
              <p className="mt-4 leading-relaxed text-slate-300">
                {t(activeMilestone.details, lang)}
              </p>
            </div>

            <div className="space-y-4 lg:col-span-4">
              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-slate-400">
                  <TrendingUp className="h-3.5 w-3.5 text-cyan-400" />
                  <span>{copy.timeline.impactLabel}</span>
                </div>
                <div className="mt-1.5 font-display text-base font-semibold text-white">
                  {t(activeMilestone.impactMetric, lang)}
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-slate-950/60 p-4">
                <div className="flex items-center gap-2 font-mono text-[11px] tracking-widest text-slate-400">
                  <MapPin className="h-3.5 w-3.5 text-purple-400" />
                  <span>{copy.timeline.originLabel}</span>
                </div>
                <div className="mt-1.5 font-display text-base font-semibold text-slate-200">
                  {t(activeMilestone.origin, lang)}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onMarkExplored(activeMilestone.id)}
                className={`flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 font-mono text-xs font-semibold transition ${
                  exploredIds.has(activeMilestone.id)
                    ? 'border border-emerald-400/50 bg-emerald-500/20 text-emerald-200'
                    : 'border border-cyan-400/40 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>
                  {exploredIds.has(activeMilestone.id)
                    ? copy.timeline.inspected
                    : copy.timeline.markVisited}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

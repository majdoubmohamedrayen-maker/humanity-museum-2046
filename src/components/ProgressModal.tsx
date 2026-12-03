import React from 'react';
import { Award, CheckCircle2, Clock, Compass, Layers, Sparkles, X } from 'lucide-react';
import type { Language } from '../types/museum';
import { TIMELINE_MILESTONES } from '../data/timelineData';
import { MUSEUM_ROOMS } from '../data/roomsData';
import { FUTURE_CONCEPTS } from '../data/futureGalleryData';
import { UI_COPY } from '../data/translations';

interface ProgressModalProps {
  open: boolean;
  lang: Language;
  exploredIds: Set<string>;
  onClose: () => void;
  onJumpToSection: (sectionId: string) => void;
}

export const ProgressModal: React.FC<ProgressModalProps> = ({
  open,
  lang,
  exploredIds,
  onClose,
  onJumpToSection,
}) => {
  if (!open) return null;
  const copy = UI_COPY[lang];

  const totalTimeline = TIMELINE_MILESTONES.length;
  const doneTimeline = TIMELINE_MILESTONES.filter((m) => exploredIds.has(m.id)).length;

  const allExhibits = MUSEUM_ROOMS.flatMap((r) => r.exhibits);
  const totalExhibits = allExhibits.length;
  const doneExhibits = allExhibits.filter((e) => exploredIds.has(e.id)).length;

  const totalConcepts = FUTURE_CONCEPTS.length;
  const doneConcepts = FUTURE_CONCEPTS.filter((c) => exploredIds.has(c.id)).length;

  const total = totalTimeline + totalExhibits + totalConcepts;
  const done = doneTimeline + doneExhibits + doneConcepts;
  const percent = total > 0 ? Math.round((done / total) * 100) : 0;
  const unlocked = percent >= 40;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="glass-panel relative w-full max-w-lg rounded-3xl border border-cyan-400/45 p-6 neon-border-cyan sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full border border-white/15 bg-slate-900/80 p-2 text-slate-300 hover:border-cyan-400 hover:text-white"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan-400/40 bg-cyan-500/15">
            <Compass className="h-6 w-6 text-cyan-300" />
          </div>
          <div>
            <h3 className="font-display text-xl font-bold text-white">
              {copy.progressDrawer.title}
            </h3>
            <p className="font-mono text-xs text-cyan-300">
              {done} / {total} {copy.stats.exhibitsViewed}
            </p>
          </div>
        </div>

        {/* Overall Progress Bar */}
        <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/70 p-4">
          <div className="flex items-center justify-between font-mono text-xs">
            <span className="text-slate-300">{copy.progressDrawer.completion}</span>
            <span className="text-lg font-bold text-cyan-300">{percent}%</span>
          </div>
          <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-all duration-500"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Wing Breakdown */}
        <div className="mt-5 space-y-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onJumpToSection('timeline');
            }}
            className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3 text-left transition hover:border-cyan-400/50"
          >
            <span className="flex items-center gap-2.5 text-sm font-medium text-white">
              <Clock className="h-4 w-4 text-cyan-400" />
              {copy.progressDrawer.timelineCount}
            </span>
            <span className="font-mono text-xs font-bold text-cyan-300">
              {doneTimeline} / {totalTimeline}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onJumpToSection('rooms');
            }}
            className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3 text-left transition hover:border-cyan-400/50"
          >
            <span className="flex items-center gap-2.5 text-sm font-medium text-white">
              <Layers className="h-4 w-4 text-blue-400" />
              {copy.progressDrawer.exhibitsCount}
            </span>
            <span className="font-mono text-xs font-bold text-cyan-300">
              {doneExhibits} / {totalExhibits}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onJumpToSection('future-gallery');
            }}
            className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-slate-950/55 px-4 py-3 text-left transition hover:border-purple-400/50"
          >
            <span className="flex items-center gap-2.5 text-sm font-medium text-white">
              <Sparkles className="h-4 w-4 text-purple-400" />
              {copy.progressDrawer.conceptsCount}
            </span>
            <span className="font-mono text-xs font-bold text-purple-300">
              {doneConcepts} / {totalConcepts}
            </span>
          </button>
        </div>

        {/* Badge Status */}
        <div
          className={`mt-6 flex items-center gap-3 rounded-2xl border p-4 ${
            unlocked
              ? 'border-emerald-400/45 bg-emerald-950/30 text-emerald-200'
              : 'border-purple-400/30 bg-purple-950/25 text-slate-300'
          }`}
        >
          {unlocked ? (
            <CheckCircle2 className="h-6 w-6 shrink-0 text-emerald-400" />
          ) : (
            <Award className="h-6 w-6 shrink-0 text-purple-400" />
          )}
          <span className="text-xs leading-relaxed sm:text-sm">
            {unlocked
              ? copy.progressDrawer.badgeUnlocked
              : copy.progressDrawer.badgePending}
          </span>
        </div>
      </div>
    </div>
  );
};

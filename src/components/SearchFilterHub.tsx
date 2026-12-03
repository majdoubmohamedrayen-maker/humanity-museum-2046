import React, { useMemo } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Filter,
  RotateCcw,
  Search,
  Sparkles,
} from 'lucide-react';
import type {
  CategoryFilter,
  EraFilter,
  EraType,
  Language,
  RoomId,
} from '../types/museum';
import { TIMELINE_MILESTONES } from '../data/timelineData';
import { MUSEUM_ROOMS } from '../data/roomsData';
import { FUTURE_CONCEPTS } from '../data/futureGalleryData';
import { UI_COPY, t } from '../data/translations';

interface SearchResultItem {
  id: string;
  kind: 'timeline' | 'exhibit' | 'future';
  year: string;
  era: EraType;
  category: RoomId;
  title: string;
  summary: string;
  roomId?: RoomId;
}

interface SearchFilterHubProps {
  lang: Language;
  query: string;
  onQueryChange: (q: string) => void;
  category: CategoryFilter;
  onCategoryChange: (c: CategoryFilter) => void;
  era: EraFilter;
  onEraChange: (e: EraFilter) => void;
  exploredIds: Set<string>;
  onJumpToTimeline: (milestoneId: string) => void;
  onJumpToRoom: (roomId: RoomId, exhibitId: string) => void;
  onJumpToFutureGallery: (conceptId: string) => void;
}

const DOMAIN_TO_ROOM: Record<string, RoomId> = {
  holography: 'ai',
  transport: 'energy',
  cities: 'energy',
  robotics: 'robotics',
};

export const SearchFilterHub: React.FC<SearchFilterHubProps> = ({
  lang,
  query,
  onQueryChange,
  category,
  onCategoryChange,
  era,
  onEraChange,
  exploredIds,
  onJumpToTimeline,
  onJumpToRoom,
  onJumpToFutureGallery,
}) => {
  const copy = UI_COPY[lang];

  const allItems = useMemo<SearchResultItem[]>(() => {
    const timelineItems: SearchResultItem[] = TIMELINE_MILESTONES.map((m) => ({
      id: m.id,
      kind: 'timeline',
      year: String(m.year),
      era: m.era,
      category: m.category,
      title: t(m.title, lang),
      summary: t(m.summary, lang),
    }));

    const roomItems: SearchResultItem[] = MUSEUM_ROOMS.flatMap((room) =>
      room.exhibits.map((ex) => ({
        id: ex.id,
        kind: 'exhibit' as const,
        year: ex.year,
        era: ex.era,
        category: room.id,
        title: t(ex.title, lang),
        summary: t(ex.tagline, lang),
        roomId: room.id,
      }))
    );

    const futureItems: SearchResultItem[] = FUTURE_CONCEPTS.map((c) => ({
      id: c.id,
      kind: 'future',
      year: c.year,
      era: 'future',
      category: DOMAIN_TO_ROOM[c.domain] ?? 'ai',
      title: t(c.title, lang),
      summary: t(c.subtitle, lang),
    }));

    return [...timelineItems, ...roomItems, ...futureItems];
  }, [lang]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (era !== 'all' && item.era !== era) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.year.toLowerCase().includes(q) ||
        copy.rooms.categories[item.category].toLowerCase().includes(q)
      );
    });
  }, [allItems, category, era, query, copy]);

  const hasActiveFilter = query.trim() !== '' || category !== 'all' || era !== 'all';
  const displayedItems = hasActiveFilter ? filteredItems : filteredItems.slice(0, 6);

  const handleOpenResult = (item: SearchResultItem) => {
    if (item.kind === 'timeline') {
      onJumpToTimeline(item.id);
    } else if (item.kind === 'exhibit' && item.roomId) {
      onJumpToRoom(item.roomId, item.id);
    } else {
      onJumpToFutureGallery(item.id);
    }
  };

  const categories: CategoryFilter[] = [
    'all',
    'ai',
    'robotics',
    'space',
    'medicine',
    'energy',
  ];

  return (
    <section
      id="explore-hub"
      className="relative border-b border-cyan-500/15 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="glass-panel rounded-3xl border border-cyan-500/30 p-6 sm:p-8">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-cyan-300">
                <Search className="h-3.5 w-3.5" />
                <span>{copy.searchHub.title}</span>
              </div>
              <p className="mt-2 text-sm text-slate-300 sm:text-base">
                {copy.searchHub.subtitle}
              </p>
            </div>
            <div className="font-mono text-xs text-cyan-300">
              <span className="font-bold text-white">{filteredItems.length}</span>{' '}
              {copy.searchHub.resultsCount}
            </div>
          </div>

          {/* Search Input + Era Toggle */}
          <div className="mt-6 grid gap-4 lg:grid-cols-12">
            <div className="relative lg:col-span-7">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-cyan-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => onQueryChange(e.target.value)}
                placeholder={copy.searchHub.placeholder}
                aria-label={copy.searchHub.title}
                className="w-full rounded-2xl border border-cyan-500/35 bg-slate-950/80 py-3.5 pl-12 pr-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-cyan-400 focus:shadow-[0_0_22px_rgba(34,211,238,0.22)]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 lg:col-span-5 lg:justify-end">
              {(
                [
                  { id: 'all', label: copy.searchHub.allEras },
                  { id: 'historical', label: copy.searchHub.historicalOnly },
                  { id: 'future', label: copy.searchHub.futureOnly },
                ] as { id: EraFilter; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onEraChange(item.id)}
                  className={`rounded-xl border px-3 py-2 font-mono text-xs font-semibold transition ${
                    era === item.id
                      ? item.id === 'future'
                        ? 'border-purple-400 bg-purple-500/25 text-purple-100'
                        : 'border-cyan-400 bg-cyan-500/25 text-cyan-100'
                      : 'border-white/10 bg-slate-900/70 text-slate-300 hover:border-cyan-400/40'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 inline-flex items-center gap-1 font-mono text-xs text-slate-400">
                <Filter className="h-3.5 w-3.5 text-cyan-400" />
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onCategoryChange(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                    category === cat
                      ? 'bg-gradient-to-r from-cyan-400 to-blue-500 font-semibold text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.35)]'
                      : 'border border-white/10 bg-slate-900/75 text-slate-300 hover:border-cyan-400/40 hover:text-white'
                  }`}
                >
                  {cat === 'all'
                    ? copy.searchHub.allCategories
                    : copy.rooms.categories[cat]}
                </button>
              ))}
            </div>

            {hasActiveFilter && (
              <button
                type="button"
                onClick={() => {
                  onQueryChange('');
                  onCategoryChange('all');
                  onEraChange('all');
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-700 px-3 py-1.5 font-mono text-xs text-slate-300 hover:border-cyan-400 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                {copy.searchHub.clearFilters}
              </button>
            )}
          </div>

          {/* Results Grid */}
          {displayedItems.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-700 bg-slate-950/50 p-8 text-center text-sm text-slate-400">
              {copy.searchHub.noResults}
            </div>
          ) : (
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {displayedItems.map((item) => {
                const isFuture = item.era === 'future';
                const visited = exploredIds.has(item.id);
                return (
                  <button
                    key={`${item.kind}-${item.id}`}
                    type="button"
                    onClick={() => handleOpenResult(item)}
                    className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all hover:-translate-y-0.5 ${
                      isFuture
                        ? 'border-purple-500/25 bg-purple-950/20 hover:border-purple-400/60'
                        : 'border-cyan-500/25 bg-slate-950/60 hover:border-cyan-400/60'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-bold text-cyan-300">
                          {item.year} • {copy.rooms.categories[item.category]}
                        </span>
                        {visited ? (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-300" />
                        )}
                      </div>
                      <div className="mt-2 font-display text-sm font-bold text-white group-hover:text-cyan-200">
                        {item.title}
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-400">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-3 flex items-center gap-1.5 font-mono text-[10px] tracking-wider">
                      <Sparkles
                        className={`h-3 w-3 ${
                          isFuture ? 'text-purple-400' : 'text-cyan-400'
                        }`}
                      />
                      <span className={isFuture ? 'text-purple-300' : 'text-cyan-300'}>
                        {isFuture ? '2027–2046 FICTION' : '2006–2026 HISTORY'}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

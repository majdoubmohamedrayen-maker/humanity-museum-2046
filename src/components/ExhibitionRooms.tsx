import React, { useEffect, useState } from 'react';
import {
  Bot,
  CheckCircle2,
  Cpu,
  Eye,
  HeartPulse,
  Leaf,
  Rocket,
  Sparkles,
} from 'lucide-react';
import type { ExhibitItem, Language, RoomId } from '../types/museum';
import { MUSEUM_ROOMS } from '../data/roomsData';
import { UI_COPY, t } from '../data/translations';
import { ExhibitModal } from './ExhibitModal';

interface ExhibitionRoomsProps {
  lang: Language;
  activeRoomId: RoomId;
  onSelectRoom: (id: RoomId) => void;
  exploredIds: Set<string>;
  onInspectExhibit: (exhibitId: string) => void;
  /** Deep link (#exhibit=<id>, used by the Nova AI guide): opens this exhibit's modal. */
  requestedExhibit?: { id: string } | null;
}

const ROOM_ICONS: Record<RoomId, React.FC<{ className?: string }>> = {
  ai: Cpu,
  robotics: Bot,
  space: Rocket,
  medicine: HeartPulse,
  energy: Leaf,
};

export const ExhibitionRooms: React.FC<ExhibitionRoomsProps> = ({
  lang,
  activeRoomId,
  onSelectRoom,
  exploredIds,
  onInspectExhibit,
  requestedExhibit,
}) => {
  const [modalExhibit, setModalExhibit] = useState<ExhibitItem | null>(null);

  useEffect(() => {
    if (!requestedExhibit) return;
    const found = MUSEUM_ROOMS.flatMap((room) => room.exhibits).find((e) => e.id === requestedExhibit.id);
    if (found) {
      setModalExhibit(found);
      onInspectExhibit(found.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestedExhibit]);
  const copy = UI_COPY[lang];

  const activeRoom =
    MUSEUM_ROOMS.find((room) => room.id === activeRoomId) ?? MUSEUM_ROOMS[0];

  const handleOpenExhibit = (exhibit: ExhibitItem) => {
    setModalExhibit(exhibit);
    onInspectExhibit(exhibit.id);
  };

  return (
    <section id="rooms" className="relative border-b border-cyan-500/15 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-400/35 bg-blue-950/40 px-3.5 py-1 font-mono text-xs tracking-widest text-cyan-300">
            <Sparkles className="h-3.5 w-3.5 text-purple-400" />
            <span>{copy.rooms.eyebrow}</span>
          </div>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {copy.rooms.title}
          </h2>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            {copy.rooms.subtitle}
          </p>
        </div>

        {/* 5-Room Virtual Navigation Selector */}
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {MUSEUM_ROOMS.map((room) => {
            const Icon = ROOM_ICONS[room.id];
            const isActive = room.id === activeRoom.id;
            const roomInspectedCount = room.exhibits.filter((e) =>
              exploredIds.has(e.id)
            ).length;

            return (
              <button
                key={room.id}
                type="button"
                onClick={() => onSelectRoom(room.id)}
                className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition-all duration-300 ${
                  isActive
                    ? 'border-cyan-400/70 bg-gradient-to-br from-cyan-950/60 via-blue-950/60 to-purple-950/60 neon-border-cyan -translate-y-1'
                    : 'border-white/10 bg-slate-950/65 hover:border-cyan-400/40 hover:bg-slate-900/80'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold tracking-widest text-cyan-400">
                    {copy.rooms.roomLabel} {room.number}
                  </span>
                  <Icon
                    className={`h-5 w-5 transition-transform duration-300 group-hover:scale-110 ${
                      isActive ? 'text-cyan-300' : 'text-slate-400 group-hover:text-cyan-300'
                    }`}
                  />
                </div>
                <div className="mt-3 font-display text-sm font-bold tracking-wide text-white">
                  {t(room.title, lang)}
                </div>
                <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-slate-400">
                  <span>
                    {roomInspectedCount}/{room.exhibits.length}
                  </span>
                  {roomInspectedCount === room.exhibits.length && (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Room Hero Stage */}
        <div className="glass-panel mt-8 overflow-hidden rounded-3xl border border-cyan-500/30">
          <div className="grid lg:grid-cols-12">
            {/* Room Artwork */}
            <div className="relative min-h-[280px] overflow-hidden lg:col-span-6 lg:min-h-[380px]">
              <img
                src={activeRoom.image}
                alt={t(activeRoom.title, lang)}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#030712]/25 to-[#030712] hidden lg:block" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />
              <div className="absolute left-5 top-5 rounded-full border border-cyan-400/40 bg-[#030712]/80 px-3.5 py-1 font-mono text-xs font-bold text-cyan-300 backdrop-blur-md">
                {copy.rooms.roomLabel} {activeRoom.number}
              </div>
            </div>

            {/* Room Details */}
            <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6">
              <h3 className="font-display text-2xl font-bold text-white sm:text-4xl">
                {t(activeRoom.title, lang)}
              </h3>
              <p className="mt-2 font-display text-base font-medium text-cyan-300 sm:text-lg">
                {t(activeRoom.subtitle, lang)}
              </p>
              <p className="mt-4 leading-relaxed text-slate-300">
                {t(activeRoom.description, lang)}
              </p>

              <div className="mt-6 rounded-2xl border border-purple-500/30 bg-purple-950/25 p-4">
                <div className="font-mono text-[11px] font-semibold tracking-widest text-purple-300">
                  {copy.rooms.curatorLabel}
                </div>
                <p className="mt-1.5 text-sm italic text-slate-200">
                  “{t(activeRoom.curatorNote, lang)}”
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Exhibit Cards Inside Room */}
          <div className="border-t border-white/10 bg-[#020612]/70 p-6 sm:p-8">
            <div className="mb-5 flex items-center justify-between">
              <span className="font-mono text-xs font-semibold tracking-widest text-cyan-300">
                {activeRoom.exhibits.length} {copy.rooms.exhibitsCount.toUpperCase()}
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {activeRoom.exhibits.map((exhibit) => {
                const isFuture = exhibit.era === 'future';
                const inspected = exploredIds.has(exhibit.id);
                return (
                  <article
                    key={exhibit.id}
                    onClick={() => handleOpenExhibit(exhibit)}
                    className={`group cursor-pointer rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1.5 ${
                      isFuture
                        ? 'border-purple-500/30 bg-gradient-to-b from-purple-950/30 to-slate-950/85 hover:border-purple-400/70 hover:shadow-[0_0_30px_rgba(168,85,247,0.22)]'
                        : 'border-cyan-500/30 bg-gradient-to-b from-cyan-950/25 to-slate-950/85 hover:border-cyan-400/70 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg border border-white/10 bg-slate-900/90 px-2.5 py-1 font-mono text-xs font-semibold text-cyan-200">
                        {exhibit.year}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                          isFuture
                            ? 'bg-purple-500/20 text-purple-200 border border-purple-400/35'
                            : 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/35'
                        }`}
                      >
                        {isFuture ? '2046 CONCEPT' : 'HISTORICAL'}
                      </span>
                    </div>

                    <h4 className="mt-4 font-display text-lg font-bold text-white group-hover:text-cyan-200">
                      {t(exhibit.title, lang)}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {t(exhibit.tagline, lang)}
                    </p>

                    <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${
                          inspected ? 'text-emerald-300' : 'text-cyan-300'
                        }`}
                      >
                        {inspected ? (
                          <CheckCircle2 className="h-4 w-4" />
                        ) : (
                          <Eye className="h-4 w-4" />
                        )}
                        {inspected ? copy.rooms.inspectedBtn : copy.rooms.inspectBtn}
                      </span>
                      <span className="font-mono text-xs text-slate-400 transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Hologram Inspection Modal */}
      <ExhibitModal
        exhibit={modalExhibit}
        roomImage={activeRoom.image}
        lang={lang}
        onClose={() => setModalExhibit(null)}
      />
    </section>
  );
};

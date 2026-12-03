import React from 'react';
import { ArrowRight, Clock, Compass, Radio, Sparkles } from 'lucide-react';
import type { Language } from '../types/museum';
import { UI_COPY } from '../data/translations';

interface HeroSectionProps {
  lang: Language;
  onEnterMuseum: () => void;
  onJumpToTimeline: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  onEnterMuseum,
  onJumpToTimeline,
}) => {
  const copy = UI_COPY[lang];

  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] items-center overflow-hidden border-b border-cyan-500/20 py-16 sm:py-24"
    >
      {/* Animated Museum Atrium Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-museum.jpg"
          alt="The Humanity Museum 2046 Futuristic Atrium"
          className="h-full w-full scale-105 object-cover object-center opacity-45 transition-transform duration-[18s] ease-out hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/85 via-[#040c24]/70 to-[#020510]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/95 via-[#03091f]/75 to-transparent" />
        {/* Animated Neon Orbs */}
        <div className="animate-pulse-glow absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="animate-pulse-glow absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-purple-600/25 blur-[130px]" />
        {/* Perspective Grid Overlay */}
        <div className="grid-floor absolute inset-x-0 bottom-0 h-56 opacity-45 [mask-image:linear-gradient(to_top,black,transparent)]" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {/* Return Transmission Tag */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-cyan-400/35 bg-cyan-950/50 px-4 py-1.5 backdrop-blur-md">
            <Radio className="h-4 w-4 animate-pulse text-cyan-300" />
            <span className="font-mono text-xs font-semibold tracking-widest text-cyan-200">
              {copy.hero.missionTag}
            </span>
          </div>

          {/* Main Hero Title */}
          <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_30px_rgba(34,211,238,0.28)]">
              {copy.hero.title}
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-4 font-display text-xl font-medium text-cyan-300 sm:text-2xl lg:text-3xl">
            {copy.hero.subtitle}
          </p>

          {/* Introduction */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {copy.hero.intro}
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onEnterMuseum}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 px-8 py-4 font-display text-sm font-bold tracking-wider text-slate-950 shadow-[0_0_35px_rgba(34,211,238,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_0_48px_rgba(168,85,247,0.65)] sm:text-base"
            >
              <span>{copy.hero.ctaPrimary}</span>
              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onJumpToTimeline}
              className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/35 bg-slate-950/60 px-6 py-4 font-display text-sm font-semibold tracking-wide text-cyan-200 backdrop-blur-md transition-all hover:border-purple-400/60 hover:bg-blue-950/60 hover:text-white"
            >
              <Clock className="h-4 w-4 text-cyan-400" />
              <span>{copy.hero.ctaSecondary}</span>
            </button>
          </div>
        </div>

        {/* Right Floating Holographic Museum Capsule */}
        <div className="lg:col-span-4">
          <div className="glass-panel holo-scanline animate-float-slow rounded-3xl p-6 neon-border-cyan">
            <div className="flex items-center justify-between border-b border-cyan-500/20 pb-4">
              <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
                <Sparkles className="h-4 w-4 text-purple-400" />
                <span>CHRONO-CAPSULE // 2046</span>
              </div>
              <span className="rounded-full bg-emerald-500/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                ACTIVE
              </span>
            </div>

            <div className="relative my-5 overflow-hidden rounded-2xl border border-cyan-400/25">
              <img
                src="/images/hero-museum.jpg"
                alt="Museum Atrium Hologram"
                className="h-44 w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                <span className="font-mono text-cyan-300">2006 ──●── 2026 ──●── 2046</span>
                <Compass className="h-4 w-4 text-purple-300" />
              </div>
            </div>

            <div className="space-y-3">
              <div className="rounded-xl border border-blue-500/25 bg-blue-950/35 p-3.5">
                <div className="font-mono text-[10px] tracking-widest text-slate-400">
                  {copy.hero.cardArchiveLabel}
                </div>
                <div className="mt-1 font-display text-lg font-bold text-white">
                  {copy.hero.cardArchiveValue}
                </div>
              </div>

              <div className="rounded-xl border border-purple-500/25 bg-purple-950/30 p-3.5">
                <div className="font-mono text-[10px] tracking-widest text-slate-400">
                  {copy.hero.cardRoomsLabel}
                </div>
                <div className="mt-1 font-display text-lg font-bold text-cyan-300">
                  {copy.hero.cardRoomsValue}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

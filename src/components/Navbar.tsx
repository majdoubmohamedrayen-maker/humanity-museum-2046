import React, { useState } from 'react';
import {
  Compass,
  Globe,
  Menu,
  Orbit,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import type { Language } from '../types/museum';
import { UI_COPY } from '../data/translations';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  visitorCount: number;
  progressPercent: number;
  exploredCount: number;
  totalExplorable: number;
  onOpenProgress: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  activeSection,
  onNavigate,
  visitorCount,
  progressPercent,
  exploredCount,
  totalExplorable,
  onOpenProgress,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const copy = UI_COPY[lang];

  const navItems = [
    { id: 'hero', label: copy.nav.home },
    { id: 'explore-hub', label: copy.nav.explore },
    { id: 'timeline', label: copy.nav.timeline },
    { id: 'rooms', label: copy.nav.rooms },
    { id: 'future-gallery', label: copy.nav.gallery },
  ];

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-cyan-500/20 bg-[#030816]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => handleLinkClick('hero')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 via-blue-600/20 to-purple-600/30 shadow-[0_0_20px_rgba(34,211,238,0.28)] transition-transform duration-300 group-hover:scale-105">
            <Orbit className="h-5 w-5 text-cyan-300 transition-transform duration-700 group-hover:rotate-90" />
            <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
          </div>
          <div>
            <div className="font-display text-sm font-bold tracking-wider text-white sm:text-base">
              {copy.brand}
            </div>
            <div className="font-mono text-[10px] tracking-widest text-cyan-400/90">
              {copy.editionBadge}
            </div>
          </div>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Museum Navigation">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`rounded-lg px-3 py-2 text-xs font-medium tracking-wide transition-all duration-200 ${
                  isActive
                    ? 'bg-cyan-500/15 text-cyan-300 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.4)]'
                    : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: Visitors, Progress, Lang */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live Visitor Counter */}
          <div
            className="hidden items-center gap-2 rounded-full border border-blue-500/30 bg-blue-950/40 px-3 py-1.5 text-xs md:flex"
            title={copy.stats.visitors}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <Users className="h-3.5 w-3.5 text-cyan-300" />
            <span className="font-mono font-semibold text-white">
              {visitorCount.toLocaleString()}
            </span>
          </div>

          {/* Exploration Progress Button */}
          <button
            type="button"
            onClick={onOpenProgress}
            className="group flex items-center gap-2 rounded-full border border-purple-500/40 bg-purple-950/35 px-3 py-1.5 text-xs transition-all hover:border-cyan-400/60 hover:bg-purple-900/45"
            title={`${exploredCount}/${totalExplorable} ${copy.stats.exhibitsViewed}`}
          >
            <Compass className="h-3.5 w-3.5 text-purple-300 transition-transform group-hover:rotate-45 group-hover:text-cyan-300" />
            <span className="hidden font-mono text-[11px] text-slate-300 sm:inline">
              {copy.stats.progress}:
            </span>
            <span className="font-mono font-bold text-cyan-300">{progressPercent}%</span>
          </button>

          {/* Language Switcher EN / FR */}
          <div
            className="flex items-center rounded-full border border-cyan-500/30 bg-slate-900/80 p-0.5"
            role="group"
            aria-label="Language selector"
          >
            <Globe className="ml-2 mr-1 hidden h-3.5 w-3.5 text-cyan-400 sm:block" />
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${
                lang === 'en'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 shadow-[0_0_12px_rgba(34,211,238,0.5)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('fr')}
              className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${
                lang === 'fr'
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-slate-950 shadow-[0_0_12px_rgba(168,85,247,0.5)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              FR
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-cyan-500/30 bg-slate-900/70 p-2 text-cyan-300 lg:hidden"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Progress Hairline Bar */}
      <div className="h-[2px] w-full bg-slate-900">
        <div
          className="h-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 transition-all duration-500"
          style={{ width: `${Math.max(4, progressPercent)}%` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-cyan-500/20 bg-[#030816]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <div className="flex flex-col gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-left text-sm font-medium ${
                    isActive
                      ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-400/30'
                      : 'text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <span>{item.label}</span>
                  <Sparkles className="h-3.5 w-3.5 text-purple-400" />
                </button>
              );
            })}
            <div className="mt-2 flex items-center justify-between rounded-xl border border-blue-500/20 bg-blue-950/30 px-4 py-2 text-xs text-slate-300">
              <span className="flex items-center gap-2">
                <Users className="h-4 w-4 text-cyan-400" />
                {copy.stats.visitors}
              </span>
              <span className="font-mono font-bold text-cyan-300">
                {visitorCount.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

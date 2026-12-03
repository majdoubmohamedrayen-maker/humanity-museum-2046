import { useEffect, useMemo, useState } from 'react';
import type {
  CategoryFilter,
  EraFilter,
  Language,
  RoomId,
} from './types/museum';
import { TIMELINE_MILESTONES } from './data/timelineData';
import { MUSEUM_ROOMS } from './data/roomsData';
import { FUTURE_CONCEPTS } from './data/futureGalleryData';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SearchFilterHub } from './components/SearchFilterHub';
import { InteractiveTimeline } from './components/InteractiveTimeline';
import { ExhibitionRooms } from './components/ExhibitionRooms';
import { FutureGallery } from './components/FutureGallery';
import { ClosingSection } from './components/ClosingSection';
import { ProgressModal } from './components/ProgressModal';

const STORAGE_EXPLORED_KEY = 'hm2046_explored_ids';
const STORAGE_LANG_KEY = 'hm2046_lang';
const STORAGE_VISITORS_KEY = 'hm2046_visitors';

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    const saved = window.localStorage.getItem(STORAGE_LANG_KEY);
    return saved === 'fr' ? 'fr' : 'en';
  });

  const [exploredIds, setExploredIds] = useState<Set<string>>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_EXPLORED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch {
      // Ignore storage errors
    }
    return new Set(['tl-2026']);
  });

  const [visitorCount, setVisitorCount] = useState<number>(() => {
    const raw = window.localStorage.getItem(STORAGE_VISITORS_KEY);
    const base = raw ? parseInt(raw, 10) : 2046;
    return Number.isFinite(base) ? base + 1 : 2047;
  });

  const [activeSection, setActiveSection] = useState<string>('hero');
  const [selectedTimelineId, setSelectedTimelineId] = useState<string>('tl-2026');
  const [activeRoomId, setActiveRoomId] = useState<RoomId>('ai');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [eraFilter, setEraFilter] = useState<EraFilter>('all');
  const [progressOpen, setProgressOpen] = useState<boolean>(false);
  const [requestedExhibit, setRequestedExhibit] = useState<{ id: string } | null>(null);
  const [requestedConcept, setRequestedConcept] = useState<{ id: string } | null>(null);

  const totalExplorable = useMemo(() => {
    const exhibitsCount = MUSEUM_ROOMS.reduce(
      (sum, room) => sum + room.exhibits.length,
      0
    );
    return TIMELINE_MILESTONES.length + exhibitsCount + FUTURE_CONCEPTS.length;
  }, []);

  const progressPercent = useMemo(() => {
    if (totalExplorable === 0) return 0;
    return Math.min(100, Math.round((exploredIds.size / totalExplorable) * 100));
  }, [exploredIds, totalExplorable]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_LANG_KEY, lang);
  }, [lang]);

  useEffect(() => {
    window.localStorage.setItem(
      STORAGE_EXPLORED_KEY,
      JSON.stringify(Array.from(exploredIds))
    );
  }, [exploredIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_VISITORS_KEY, String(visitorCount));
  }, [visitorCount]);

  // Subtle live visitor presence simulation
  useEffect(() => {
    const timer = window.setInterval(() => {
      setVisitorCount((prev) => prev + (Math.random() > 0.45 ? 1 : 0));
    }, 9000);
    return () => window.clearInterval(timer);
  }, []);

  // Track active section on scroll
  useEffect(() => {
    const ids = ['hero', 'explore-hub', 'timeline', 'rooms', 'future-gallery'];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const markExplored = (id: string) => {
    setExploredIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Deep links "#exhibit=<id>": the Nova AI guide (MCP server) sends visitors straight to an exhibit.
  useEffect(() => {
    const openFromHash = () => {
      const id = new URLSearchParams(window.location.hash.slice(1)).get('exhibit');
      if (!id) return;
      const room = MUSEUM_ROOMS.find((r) => r.exhibits.some((e) => e.id === id));
      if (room) {
        setActiveRoomId(room.id);
        setRequestedExhibit({ id });
        setTimeout(() => scrollToSection('rooms'), 50);
      } else if (TIMELINE_MILESTONES.some((m) => m.id === id)) {
        setSelectedTimelineId(id);
        markExplored(id);
        setTimeout(() => scrollToSection('timeline'), 50);
      } else if (FUTURE_CONCEPTS.some((c) => c.id === id)) {
        setRequestedConcept({ id });
        setTimeout(() => scrollToSection('future-gallery'), 50);
      }
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  return (
    <div className="relative min-h-screen text-slate-100">
      <StarfieldCanvas />

      <div className="relative z-10">
        <Navbar
          lang={lang}
          onToggleLang={setLang}
          activeSection={activeSection}
          onNavigate={scrollToSection}
          visitorCount={visitorCount}
          progressPercent={progressPercent}
          exploredCount={exploredIds.size}
          totalExplorable={totalExplorable}
          onOpenProgress={() => setProgressOpen(true)}
        />

        <main>
          <HeroSection
            lang={lang}
            onEnterMuseum={() => scrollToSection('explore-hub')}
            onJumpToTimeline={() => scrollToSection('timeline')}
          />

          <SearchFilterHub
            lang={lang}
            query={searchQuery}
            onQueryChange={setSearchQuery}
            category={categoryFilter}
            onCategoryChange={setCategoryFilter}
            era={eraFilter}
            onEraChange={setEraFilter}
            exploredIds={exploredIds}
            onJumpToTimeline={(milestoneId) => {
              setSelectedTimelineId(milestoneId);
              markExplored(milestoneId);
              scrollToSection('timeline');
            }}
            onJumpToRoom={(roomId, exhibitId) => {
              setActiveRoomId(roomId);
              markExplored(exhibitId);
              scrollToSection('rooms');
            }}
            onJumpToFutureGallery={(conceptId) => {
              markExplored(conceptId);
              scrollToSection('future-gallery');
            }}
          />

          <InteractiveTimeline
            lang={lang}
            selectedId={selectedTimelineId}
            onSelectMilestone={setSelectedTimelineId}
            exploredIds={exploredIds}
            onMarkExplored={markExplored}
          />

          <ExhibitionRooms
            lang={lang}
            activeRoomId={activeRoomId}
            onSelectRoom={setActiveRoomId}
            exploredIds={exploredIds}
            onInspectExhibit={markExplored}
            requestedExhibit={requestedExhibit}
          />

          <FutureGallery
            lang={lang}
            exploredIds={exploredIds}
            onInspectConcept={markExplored}
            requestedConcept={requestedConcept}
          />
        </main>

        <ClosingSection
          lang={lang}
          onExploreFuture={() => scrollToSection('rooms')}
          onOpenProgress={() => setProgressOpen(true)}
        />
      </div>

      <ProgressModal
        open={progressOpen}
        lang={lang}
        exploredIds={exploredIds}
        onClose={() => setProgressOpen(false)}
        onJumpToSection={scrollToSection}
      />
    </div>
  );
}

export default App;

export type Language = 'en' | 'fr';

export interface LocalizedText {
  en: string;
  fr: string;
}

export type EraType = 'historical' | 'future';

export type RoomId = 'ai' | 'robotics' | 'space' | 'medicine' | 'energy';

export type CategoryFilter = 'all' | RoomId;

export type EraFilter = 'all' | EraType;

export interface TimelineMilestone {
  id: string;
  year: number;
  era: EraType;
  category: RoomId;
  title: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText;
  impactMetric: LocalizedText;
  origin: LocalizedText;
}

export interface ExhibitSpec {
  label: LocalizedText;
  value: string;
}

export interface ExhibitItem {
  id: string;
  roomId: RoomId;
  year: string;
  era: EraType;
  title: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  breakthrough: LocalizedText;
  specs: ExhibitSpec[];
}

export interface MuseumRoom {
  id: RoomId;
  number: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  curatorNote: LocalizedText;
  image: string;
  accent: 'cyan' | 'blue' | 'purple' | 'teal' | 'violet';
  exhibits: ExhibitItem[];
}

export interface FutureConcept {
  id: string;
  year: string;
  domain: 'holography' | 'transport' | 'cities' | 'robotics';
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  howItWorks: LocalizedText;
  specBadge: LocalizedText;
  impactScore: number;
}

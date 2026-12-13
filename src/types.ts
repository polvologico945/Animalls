export type Language = 'pt-BR' | 'en' | 'es';

export type GenderOption = 'female' | 'male' | 'non_binary' | 'prefer_not_to_say';

export type BiomeId =
  | 'amazon_forest'
  | 'ocean_marine'
  | 'savanna_desert'
  | 'mountains_polar';

export type QuickFilterId = 'all' | 'favorites' | BiomeId;

export type ConservationCode =
  | 'LC'
  | 'NT'
  | 'VU'
  | 'EN'
  | 'CR'
  | 'EX'
  | 'DD'
  | 'DOM'
  | 'MYTH';

export type FaunaCategory =
  | 'mammal'
  | 'bird'
  | 'marine'
  | 'reptile'
  | 'amphibian'
  | 'insect'
  | 'fish'
  | 'invertebrate'
  | 'prehistoric'
  | 'mythical';

export interface UserProfile {
  name: string;
  age: number;
  country: string;
  gender: GenderOption;
  language: Language;
  completedAt: string;
}

export interface LocalizedText {
  'pt-BR': string;
  en: string;
  es: string;
}

export interface Animal {
  id: string;
  names: LocalizedText;
  scientificName: string;
  taxonomy: {
    animalClass: LocalizedText;
    order: string;
    family: string;
  };
  biome: BiomeId;
  category: FaunaCategory;
  regions: LocalizedText;
  habitat: LocalizedText;
  diet: LocalizedText;
  lifespan: LocalizedText;
  size: LocalizedText;
  conservationStatus: ConservationCode;
  description: LocalizedText;
  curiosities: {
    'pt-BR': [string, string, string];
    en: [string, string, string];
    es: [string, string, string];
  };
  wikiSlugs: LocalizedText;
  galleryCaptions: {
    'pt-BR': [string, string, string];
    en: [string, string, string];
    es: [string, string, string];
  };
}

export interface WikiMediaResult {
  summaryExtract?: string;
  thumbnailUrl?: string;
  photos: Array<{
    url: string;
    caption?: string;
  }>;
  wikiUrl: string;
}

export type AppScreen = 'splash' | 'onboarding' | 'main';

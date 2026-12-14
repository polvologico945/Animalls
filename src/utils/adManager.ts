import type { LocalizedText } from '../types';

export type InterstitialTriggerReason =
  | 'animals_viewed'
  | 'browse_time'
  | 'loss_2048'
  | 'loss_memory';

export type RewardedAdGrantType = 'memory_extra_chances' | 'game2048_extra_move';

export interface AdRuleState {
  animalsViewedSinceAd: number;
  memoryLossesSinceAd: number;
  lastAdTimestamp: number;
  /** Timestamp of the last full-screen ad shown (used to enforce minimum cooldown). */
  lastInterstitialShownAt: number | null;
  totalAdsShown: number;
  totalRewardedAdsCompleted: number;
}

export interface AdTriggerResult {
  nextState: AdRuleState;
  shouldShowAd: boolean;
  reason?: InterstitialTriggerReason;
  suppressedByCooldown?: boolean;
}

export const AD_RULES = {
  ANIMALS_VIEWED_THRESHOLD: 5,
  BROWSE_INTERVAL_MS: 4 * 60 * 1000, // 4 minutes
  /** Minimum breathing room (75 seconds) between any two full-screen ads. */
  INTERSTITIAL_COOLDOWN_MS: 75 * 1000,
  LOSS_2048_THRESHOLD: 1,
  MEMORY_LOSS_THRESHOLD: 2,
  INTERSTITIAL_COUNTDOWN_SECONDS: 5,
  REWARDED_COUNTDOWN_SECONDS: 5,
  MINI_BANNER_ROTATION_MS: 14_000,
  MEMORY_REWARD_EXTRA_CHANCES: 2,
} as const;

/**
 * Google AdMob + Google Play Families Policy configuration ready for Capacitor / Android release.
 * Enforces G-rated (General Audiences / Livre) non-personalized ads for all-ages compliance.
 * Replace Google's official test unit IDs with production AdMob IDs before Play Store submission.
 */
export const ADMOB_UNIT_IDS = {
  androidInterstitialTest: 'ca-app-pub-3940256099942544/1033173712',
  androidBannerTest: 'ca-app-pub-3940256099942544/6300978111',
  androidRewardedTest: 'ca-app-pub-3940256099942544/5224354917',
} as const;

export interface GooglePlayFamiliesAdConfig {
  maxAdContentRating: 'G';
  tagForChildDirectedTreatment: true;
  tagForUnderAgeOfConsent: true;
  nonPersonalizedAdsOnly: true;
  sameAppKeyEnabled: false;
  familiesPolicyCompliant: true;
  declaredAudience: 'all_ages_including_children';
}

export const GOOGLE_PLAY_FAMILIES_AD_CONFIG: GooglePlayFamiliesAdConfig = {
  maxAdContentRating: 'G',
  tagForChildDirectedTreatment: true,
  tagForUnderAgeOfConsent: true,
  nonPersonalizedAdsOnly: true,
  sameAppKeyEnabled: false,
  familiesPolicyCompliant: true,
  declaredAudience: 'all_ages_including_children',
};

/**
 * Returns the exact request configuration object to pass to Google Mobile Ads /
 * `@capacitor-community/admob` `AdMob.setApplicationMuted` / `requestConfiguration`
 * so the app stays compliant with Google Play Families Policy regardless of user age.
 */
export function buildAdMobFamiliesRequestConfig(userAge?: number): GooglePlayFamiliesAdConfig & {
  detectedMinorProfile: boolean;
} {
  return {
    ...GOOGLE_PLAY_FAMILIES_AD_CONFIG,
    detectedMinorProfile: typeof userAge === 'number' ? userAge < 13 : true,
  };
}

export interface AdCreative {
  id: string;
  advertiser: string;
  contentRating: 'G';
  category: LocalizedText;
  headline: LocalizedText;
  body: LocalizedText;
  cta: LocalizedText;
  accentFrom: string;
  accentTo: string;
  badgeCode: string;
}

export const DEMO_INTERSTITIAL_ADS: AdCreative[] = [
  {
    id: 'ad-bio-atlas',
    advertiser: 'Planeta Vivo Kids',
    contentRating: 'G',
    category: {
      'pt-BR': 'Livros e Ciência',
      en: 'Books & Science',
      es: 'Libros y Ciencia',
    },
    headline: {
      'pt-BR': 'Coleção Atlas Ilustrado da Amazônia',
      en: 'Illustrated Amazon Wildlife Atlas',
      es: 'Atlas Ilustrado de la Amazonía',
    },
    body: {
      'pt-BR':
        'Descubra mapas de rios, trilhas educativas e atividades impressas para pequenos exploradores da natureza.',
      en: 'Explore river maps, interactive trails, and printed wildlife activities for young nature explorers.',
      es: 'Descubre mapas de ríos, rutas educativas y actividades impresas para pequeños exploradores.',
    },
    cta: {
      'pt-BR': 'Conhecer coleção',
      en: 'Explore collection',
      es: 'Ver colección',
    },
    accentFrom: '#047857',
    accentTo: '#0E7490',
    badgeCode: 'PV',
  },
  {
    id: 'ad-oceano-azul',
    advertiser: 'Aquário Mar Azul',
    contentRating: 'G',
    category: {
      'pt-BR': 'Passeios em Família',
      en: 'Family Outings',
      es: 'Paseos en Familia',
    },
    headline: {
      'pt-BR': 'Mergulhe no túnel dos recifes e tartarugas',
      en: 'Walk through the coral reef & sea turtle tunnel',
      es: 'Recorre el túnel de arrecifes y tortugas marinas',
    },
    body: {
      'pt-BR':
        'Visitas guiadas com biólogos marinhos e oficinas infantis todos os fins de semana.',
      en: 'Guided marine biologist tours and hands-on kids workshops every weekend.',
      es: 'Visitas guiadas con biólogos marinos y talleres infantiles cada fin de semana.',
    },
    cta: {
      'pt-BR': 'Ver programação',
      en: 'See schedule',
      es: 'Ver programación',
    },
    accentFrom: '#0369A1',
    accentTo: '#0F766E',
    badgeCode: 'MA',
  },
  {
    id: 'ad-eco-mochila',
    advertiser: 'Trilha Verde Eco',
    contentRating: 'G',
    category: {
      'pt-BR': 'Aventura Sustentável',
      en: 'Eco Adventure',
      es: 'Aventura Sostenible',
    },
    headline: {
      'pt-BR': 'Binóculos educativos e cadernos de campo',
      en: 'Educational binoculars & field notebooks',
      es: 'Binoculares educativos y cuadernos de campo',
    },
    body: {
      'pt-BR':
        'Equipamentos leves feitos com material reciclado para observar pássaros no parque com toda a família.',
      en: 'Lightweight gear made from recycled materials for backyard and park birdwatching.',
      es: 'Equipos ligeros de material reciclado para observar aves en el parque en familia.',
    },
    cta: {
      'pt-BR': 'Explorar kits',
      en: 'Browse kits',
      es: 'Ver kits',
    },
    accentFrom: '#15803D',
    accentTo: '#115E59',
    badgeCode: 'TV',
  },
  {
    id: 'ad-doc-natureza',
    advertiser: 'Cine Fauna+',
    contentRating: 'G',
    category: {
      'pt-BR': 'Documentários',
      en: 'Documentaries',
      es: 'Documentales',
    },
    headline: {
      'pt-BR': 'Expedição Florestas & Oceanos em 4K',
      en: 'Rainforests & Oceans Expedition in 4K',
      es: 'Expedición Selvas y Océanos en 4K',
    },
    body: {
      'pt-BR':
        'Séries seguras para todas as idades sobre migrações marinhas, aves raras e vida selvagem.',
      en: 'All-ages wildlife series covering ocean migrations, rare birds, and rainforest canopies.',
      es: 'Series para todas las edades sobre migraciones marinas, aves raras y vida silvestre.',
    },
    cta: {
      'pt-BR': 'Assistir trailer',
      en: 'Watch preview',
      es: 'Ver avance',
    },
    accentFrom: '#0F766E',
    accentTo: '#0284C7',
    badgeCode: 'CF',
  },
];

export const MINI_BANNER_ADS: AdCreative[] = [
  {
    id: 'mini-parque',
    advertiser: 'BioParque Brasil',
    contentRating: 'G',
    category: { 'pt-BR': 'Passeio', en: 'Outing', es: 'Paseo' },
    headline: {
      'pt-BR': 'Conheça o santuário das araras neste fim de semana',
      en: 'Visit the macaw sanctuary this weekend',
      es: 'Visita el santuario de guacamayos este fin de semana',
    },
    body: {
      'pt-BR': 'Ingressos família com guia ambiental',
      en: 'Family tickets with wildlife guide',
      es: 'Entradas familiares con guía ambiental',
    },
    cta: { 'pt-BR': 'Ver mais', en: 'Learn more', es: 'Ver más' },
    accentFrom: '#047857',
    accentTo: '#0D9488',
    badgeCode: 'BP',
  },
  {
    id: 'mini-livraria',
    advertiser: 'Editora Semente',
    contentRating: 'G',
    category: { 'pt-BR': 'Leitura', en: 'Reading', es: 'Lectura' },
    headline: {
      'pt-BR': 'Livros interativos sobre oceanos e corais',
      en: 'Interactive books about oceans & coral reefs',
      es: 'Libros interactivos sobre océanos y corales',
    },
    body: {
      'pt-BR': 'Para crianças e jovens curiosos',
      en: 'Made for curious young readers',
      es: 'Para jóvenes lectores curiosos',
    },
    cta: { 'pt-BR': 'Abrir', en: 'Open', es: 'Abrir' },
    accentFrom: '#0E7490',
    accentTo: '#0284C7',
    badgeCode: 'ES',
  },
  {
    id: 'mini-quebra-cabeca',
    advertiser: 'EcoBrink',
    contentRating: 'G',
    category: { 'pt-BR': 'Brinquedos', en: 'Toys', es: 'Juguetes' },
    headline: {
      'pt-BR': 'Quebra-cabeças de madeira reflorestada',
      en: 'Reforested wood wildlife puzzles',
      es: 'Rompecabezas de madera reforestada',
    },
    body: {
      'pt-BR': 'Fauna brasileira e marinha em peças grandes',
      en: 'Rainforest and marine wildlife pieces',
      es: 'Fauna amazónica y marina en piezas grandes',
    },
    cta: { 'pt-BR': 'Conferir', en: 'Check out', es: 'Ver' },
    accentFrom: '#15803D',
    accentTo: '#047857',
    badgeCode: 'EB',
  },
  {
    id: 'mini-ciencias',
    advertiser: 'Clube Jovem Biólogo',
    contentRating: 'G',
    category: { 'pt-BR': 'Educação', en: 'Education', es: 'Educación' },
    headline: {
      'pt-BR': 'Kit lupa + caderno de descobertas da natureza',
      en: 'Magnifier kit + nature discovery journal',
      es: 'Kit lupa + diario de descubrimientos naturales',
    },
    body: {
      'pt-BR': 'Aprender ciências brincando ao ar livre',
      en: 'Learn science through outdoor exploration',
      es: 'Aprender ciencias jugando al aire libre',
    },
    cta: { 'pt-BR': 'Descobrir', en: 'Discover', es: 'Descubrir' },
    accentFrom: '#0F766E',
    accentTo: '#0369A1',
    badgeCode: 'JB',
  },
];

export function createInitialAdState(nowMs = Date.now()): AdRuleState {
  return {
    animalsViewedSinceAd: 0,
    memoryLossesSinceAd: 0,
    lastAdTimestamp: nowMs,
    lastInterstitialShownAt: null,
    totalAdsShown: 0,
    totalRewardedAdsCompleted: 0,
  };
}

export function isInterstitialOnCooldown(
  state: AdRuleState,
  nowMs = Date.now()
): boolean {
  if (state.lastInterstitialShownAt === null) return false;
  return nowMs - state.lastInterstitialShownAt < AD_RULES.INTERSTITIAL_COOLDOWN_MS;
}

export function getRemainingCooldownMs(
  state: AdRuleState,
  nowMs = Date.now()
): number {
  if (state.lastInterstitialShownAt === null) return 0;
  return Math.max(
    0,
    AD_RULES.INTERSTITIAL_COOLDOWN_MS - (nowMs - state.lastInterstitialShownAt)
  );
}

export function recordAnimalViewed(
  state: AdRuleState,
  nowMs = Date.now()
): AdTriggerResult {
  const nextCount = state.animalsViewedSinceAd + 1;
  if (nextCount >= AD_RULES.ANIMALS_VIEWED_THRESHOLD) {
    if (isInterstitialOnCooldown(state, nowMs)) {
      return {
        nextState: {
          ...state,
          animalsViewedSinceAd: 0,
        },
        shouldShowAd: false,
        suppressedByCooldown: true,
      };
    }
    return {
      nextState: {
        ...state,
        animalsViewedSinceAd: 0,
        lastAdTimestamp: nowMs,
        lastInterstitialShownAt: nowMs,
        totalAdsShown: state.totalAdsShown + 1,
      },
      shouldShowAd: true,
      reason: 'animals_viewed',
    };
  }
  return {
    nextState: {
      ...state,
      animalsViewedSinceAd: nextCount,
    },
    shouldShowAd: false,
  };
}

export function recordMemoryLoss(
  state: AdRuleState,
  nowMs = Date.now()
): AdTriggerResult {
  const nextLosses = state.memoryLossesSinceAd + 1;
  if (nextLosses >= AD_RULES.MEMORY_LOSS_THRESHOLD) {
    if (isInterstitialOnCooldown(state, nowMs)) {
      return {
        nextState: {
          ...state,
          memoryLossesSinceAd: 0,
        },
        shouldShowAd: false,
        suppressedByCooldown: true,
      };
    }
    return {
      nextState: {
        ...state,
        memoryLossesSinceAd: 0,
        lastAdTimestamp: nowMs,
        lastInterstitialShownAt: nowMs,
        totalAdsShown: state.totalAdsShown + 1,
      },
      shouldShowAd: true,
      reason: 'loss_memory',
    };
  }
  return {
    nextState: {
      ...state,
      memoryLossesSinceAd: nextLosses,
    },
    shouldShowAd: false,
  };
}

export function record2048Loss(
  state: AdRuleState,
  nowMs = Date.now()
): AdTriggerResult {
  if (isInterstitialOnCooldown(state, nowMs)) {
    return {
      nextState: state,
      shouldShowAd: false,
      suppressedByCooldown: true,
    };
  }
  return {
    nextState: {
      ...state,
      lastAdTimestamp: nowMs,
      lastInterstitialShownAt: nowMs,
      totalAdsShown: state.totalAdsShown + 1,
    },
    shouldShowAd: true,
    reason: 'loss_2048',
  };
}

export function checkBrowseTimerAd(
  state: AdRuleState,
  nowMs = Date.now()
): AdTriggerResult {
  if (nowMs - state.lastAdTimestamp >= AD_RULES.BROWSE_INTERVAL_MS) {
    if (isInterstitialOnCooldown(state, nowMs)) {
      return {
        nextState: state,
        shouldShowAd: false,
        suppressedByCooldown: true,
      };
    }
    return {
      nextState: {
        ...state,
        lastAdTimestamp: nowMs,
        lastInterstitialShownAt: nowMs,
        totalAdsShown: state.totalAdsShown + 1,
      },
      shouldShowAd: true,
      reason: 'browse_time',
    };
  }
  return {
    nextState: state,
    shouldShowAd: false,
  };
}

/**
 * Completing an optional rewarded ad also refreshes the interstitial cooldown
 * so players who voluntarily watch a rewarded ad are never hit by a forced ad right after.
 */
export function recordRewardedAdCompleted(
  state: AdRuleState,
  nowMs = Date.now()
): AdRuleState {
  return {
    ...state,
    lastAdTimestamp: nowMs,
    lastInterstitialShownAt: nowMs,
    totalRewardedAdsCompleted: state.totalRewardedAdsCompleted + 1,
  };
}

export function pickNextAdCreative(
  ads: readonly AdCreative[],
  index: number
): AdCreative {
  return ads[((index % ads.length) + ads.length) % ads.length];
}

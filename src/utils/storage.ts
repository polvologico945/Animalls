import type { UserProfile } from '../types';

const PROFILE_KEY = 'animalls_user_profile_v1';
const FAVORITES_KEY = 'animalls_favorites_v1';

export function loadUserProfile(): UserProfile | null {
  try {
    const raw = window.localStorage.getItem(PROFILE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserProfile;
    if (!parsed || typeof parsed.name !== 'string' || !parsed.language) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function saveUserProfile(profile: UserProfile): void {
  try {
    window.localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage quota errors in private browsing modes
  }
}

export function loadFavoriteIds(): string[] {
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function saveFavoriteIds(ids: string[]): void {
  try {
    window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage quota errors
  }
}

export interface GameProgressStats {
  memoryMaxLevel: number;
  best2048Score: number;
  vivaBestSeeds: number;
}

const GAME_STATS_KEY = 'animalls_game_stats_v1';

export function loadGameStats(): GameProgressStats {
  try {
    const raw = window.localStorage.getItem(GAME_STATS_KEY);
    if (!raw) {
      return { memoryMaxLevel: 1, best2048Score: 0, vivaBestSeeds: 0 };
    }
    const parsed = JSON.parse(raw) as Partial<GameProgressStats>;
    return {
      memoryMaxLevel:
        typeof parsed.memoryMaxLevel === 'number' && parsed.memoryMaxLevel >= 1
          ? Math.floor(parsed.memoryMaxLevel)
          : 1,
      best2048Score:
        typeof parsed.best2048Score === 'number' && parsed.best2048Score >= 0
          ? Math.floor(parsed.best2048Score)
          : 0,
      vivaBestSeeds:
        typeof parsed.vivaBestSeeds === 'number' && parsed.vivaBestSeeds >= 0
          ? Math.floor(parsed.vivaBestSeeds)
          : 0,
    };
  } catch {
    return { memoryMaxLevel: 1, best2048Score: 0, vivaBestSeeds: 0 };
  }
}

export function saveGameStats(stats: GameProgressStats): void {
  try {
    window.localStorage.setItem(GAME_STATS_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors
  }
}


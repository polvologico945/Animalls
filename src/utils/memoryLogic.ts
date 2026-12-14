import type { Animal } from '../types';

export interface MemoryLevelConfig {
  level: number;
  pairs: number;
  cards: number;
  addedPairs: number;
  isCapped: boolean;
  maxMistakes: number;
}

export interface MemoryCard {
  uid: string;
  animalId: string;
  animal: Animal;
  isFlipped: boolean;
  isMatched: boolean;
}

/**
 * Requested progression:
 * Starts at 6 cards (3 pairs), then increases in pairs by: +2, +3, +4, +4, +8
 * and stays at the +8 tier (24 pairs / 48 cards) for all higher levels so the board
 * never becomes too large on mobile screens.
 */
export const MEMORY_START_PAIRS = 3; // 6 cards
export const MEMORY_PAIR_INCREMENTS = [0, 2, 3, 4, 4, 8] as const;

export function getMemoryLevelConfig(levelInput: number): MemoryLevelConfig {
  const level = Math.max(1, Math.floor(levelInput));
  const maxStepIndex = MEMORY_PAIR_INCREMENTS.length - 1; // index 5 -> level 6
  const clampedStepIndex = Math.min(level - 1, maxStepIndex);

  let pairs = MEMORY_START_PAIRS;
  for (let i = 1; i <= clampedStepIndex; i += 1) {
    pairs += MEMORY_PAIR_INCREMENTS[i];
  }

  const addedPairs =
    level <= MEMORY_PAIR_INCREMENTS.length
      ? MEMORY_PAIR_INCREMENTS[level - 1]
      : 0;
  const isCapped = level >= MEMORY_PAIR_INCREMENTS.length;

  // Fair mistake budget scaled to the board size so every level is winnable yet genuinely challenging
  const mistakeBudgets: Record<number, number> = {
    3: 5,
    5: 8,
    8: 12,
    12: 18,
    16: 24,
    24: 34,
  };

  return {
    level,
    pairs,
    cards: pairs * 2,
    addedPairs,
    isCapped,
    maxMistakes: mistakeBudgets[pairs] ?? Math.ceil(pairs * 1.4),
  };
}

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildMemoryDeck(
  animals: readonly Animal[],
  level: number,
  rng: () => number = Math.random
): { config: MemoryLevelConfig; deck: MemoryCard[] } {
  const config = getMemoryLevelConfig(level);
  const shuffledAnimals = shuffleArray(animals, rng);
  const selected = shuffledAnimals.slice(0, Math.min(config.pairs, shuffledAnimals.length));

  const pairsDeck: MemoryCard[] = [];
  selected.forEach((animal) => {
    pairsDeck.push(
      {
        uid: `${animal.id}-a`,
        animalId: animal.id,
        animal,
        isFlipped: false,
        isMatched: false,
      },
      {
        uid: `${animal.id}-b`,
        animalId: animal.id,
        animal,
        isFlipped: false,
        isMatched: false,
      }
    );
  });

  return {
    config,
    deck: shuffleArray(pairsDeck, rng),
  };
}

export function getNextLevelIncrementLabel(currentLevel: number): number | null {
  const nextIndex = currentLevel; // 0-based index for level + 1
  if (nextIndex >= MEMORY_PAIR_INCREMENTS.length) {
    return null; // Already capped at +8 tier (48 cards)
  }
  return MEMORY_PAIR_INCREMENTS[nextIndex];
}

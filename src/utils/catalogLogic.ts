import type { Animal, Language, QuickFilterId } from '../types';

export const ALPHABET: readonly string[] = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
];

/**
 * Strips diacritics and returns the uppercase Latin base initial (A-Z) of a string.
 * e.g. "Águia-real" -> "A", "Íbis-escarlate" -> "I", "Onça-pintada" -> "O".
 */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function getAnimalInitial(animal: Animal, language: Language): string {
  const normalized = normalizeText(animal.names[language]);
  const firstChar = normalized.charAt(0).toUpperCase();
  return ALPHABET.includes(firstChar) ? firstChar : '#';
}

export function encodeWikiSlug(rawSlug: string): string {
  let decoded = rawSlug;
  try {
    decoded = decodeURIComponent(rawSlug);
  } catch {
    decoded = rawSlug;
  }
  return encodeURIComponent(decoded);
}

export function getWikipediaUrl(animal: Animal, language: Language): string {
  const subdomain = language === 'pt-BR' ? 'pt' : language;
  const slug = animal.wikiSlugs[language];
  return `https://${subdomain}.wikipedia.org/wiki/${encodeWikiSlug(slug)}`;
}

export function countAnimalsByLetter(
  animals: Animal[],
  language: Language,
  activeFilter: QuickFilterId,
  favoriteIds: ReadonlySet<string>
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const letter of ALPHABET) {
    counts[letter] = 0;
  }

  for (const animal of animals) {
    if (!matchesQuickFilter(animal, activeFilter, favoriteIds)) {
      continue;
    }
    const letter = getAnimalInitial(animal, language);
    if (letter in counts) {
      counts[letter] += 1;
    }
  }

  return counts;
}

export function matchesQuickFilter(
  animal: Animal,
  activeFilter: QuickFilterId,
  favoriteIds: ReadonlySet<string>
): boolean {
  if (activeFilter === 'all') return true;
  if (activeFilter === 'favorites') return favoriteIds.has(animal.id);
  return animal.biome === activeFilter;
}

export interface FilterAnimalsOptions {
  animals: Animal[];
  language: Language;
  selectedLetter: string | null;
  searchQuery: string;
  activeFilter: QuickFilterId;
  favoriteIds: ReadonlySet<string>;
}

export function filterAnimals({
  animals,
  language,
  selectedLetter,
  searchQuery,
  activeFilter,
  favoriteIds,
}: FilterAnimalsOptions): Animal[] {
  const query = normalizeText(searchQuery);

  const filtered = animals.filter((animal) => {
    if (!matchesQuickFilter(animal, activeFilter, favoriteIds)) {
      return false;
    }

    // When a search query is typed, search across the entire active filter set
    // regardless of the currently selected letter so users immediately find any species.
    if (query.length > 0) {
      const searchable = [
        animal.names['pt-BR'],
        animal.names.en,
        animal.names.es,
        animal.scientificName,
        animal.regions[language],
        animal.habitat[language],
        animal.taxonomy.animalClass[language],
      ]
        .map(normalizeText)
        .join(' ');
      return searchable.includes(query);
    }

    if (selectedLetter) {
      return getAnimalInitial(animal, language) === selectedLetter;
    }

    return true;
  });

  return filtered.sort((a, b) =>
    a.names[language].localeCompare(b.names[language], language, {
      sensitivity: 'base',
    })
  );
}

export function validateProfileInput(input: {
  name: string;
  age: string;
  country: string;
}): { valid: boolean; errors: { name?: boolean; age?: boolean; country?: boolean } } {
  const errors: { name?: boolean; age?: boolean; country?: boolean } = {};
  if (input.name.trim().length < 2) {
    errors.name = true;
  }
  const numericAge = Number(input.age);
  if (!input.age.trim() || !Number.isInteger(numericAge) || numericAge < 1 || numericAge > 120) {
    errors.age = true;
  }
  if (input.country.trim().length < 2) {
    errors.country = true;
  }
  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

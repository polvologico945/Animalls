import type { Animal, Language, WikiMediaResult } from '../types';
import { encodeWikiSlug, getWikipediaUrl } from '../utils/catalogLogic';

const summaryCache = new Map<string, string | null>();
const detailCache = new Map<string, WikiMediaResult>();
const inFlightThumb = new Map<string, Promise<string | null>>();

// Gentle concurrency limiter so scrolling through 450+ animals never triggers Wikipedia 429s.
const MAX_CONCURRENT_THUMBS = 6;
let activeThumbRequests = 0;
const thumbQueue: Array<() => void> = [];

function acquireThumbSlot(): Promise<void> {
  if (activeThumbRequests < MAX_CONCURRENT_THUMBS) {
    activeThumbRequests += 1;
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    thumbQueue.push(() => {
      activeThumbRequests += 1;
      resolve();
    });
  });
}

function releaseThumbSlot(): void {
  activeThumbRequests = Math.max(0, activeThumbRequests - 1);
  const next = thumbQueue.shift();
  if (next) next();
}

function getSubdomain(language: Language): string {
  return language === 'pt-BR' ? 'pt' : language;
}

function isUsablePhotoUrl(url: string): boolean {
  const lower = url.toLowerCase();
  if (!lower.startsWith('http')) return false;
  if (
    lower.endsWith('.svg') ||
    lower.includes('.svg/') ||
    lower.includes('map') ||
    lower.includes('range') ||
    lower.includes('distribution') ||
    lower.includes('status_iucn') ||
    lower.includes('commons-logo') ||
    lower.includes('wikispecies') ||
    lower.includes('question_book') ||
    lower.includes('ambox') ||
    lower.includes('icon') ||
    lower.includes('flag_of') ||
    lower.includes('coat_of_arms') ||
    lower.includes('stamp') ||
    lower.includes('skeleton') ||
    lower.includes('skull') ||
    lower.includes('disambig')
  ) {
    return false;
  }
  return /\.(jpe?g|png|webp)(\?|$)/i.test(lower);
}

function normalizeUrl(raw: string): string {
  if (raw.startsWith('//')) return `https:${raw}`;
  return raw;
}

async function fetchSummaryThumbFromLang(subdomain: string, slug: string): Promise<string | null> {
  try {
    const res = await fetch(
      `https://${subdomain}.wikipedia.org/api/rest_v1/page/summary/${encodeWikiSlug(slug)}`,
      { headers: { Accept: 'application/json' } }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      thumbnail?: { source?: string };
      originalimage?: { source?: string };
    };
    const url = data.thumbnail?.source || data.originalimage?.source || null;
    return url && isUsablePhotoUrl(normalizeUrl(url)) ? normalizeUrl(url) : null;
  } catch {
    return null;
  }
}

/**
 * Fetches a small thumbnail photo from Wikipedia REST API for the animal list row.
 * Tries English Wikipedia first, falling back to Portuguese Wikipedia for native Brazilian fauna.
 */
export async function fetchAnimalThumbnail(animal: Animal): Promise<string | null> {
  if (summaryCache.has(animal.id)) {
    return summaryCache.get(animal.id) ?? null;
  }
  if (inFlightThumb.has(animal.id)) {
    return inFlightThumb.get(animal.id)!;
  }

  const promise = (async () => {
    await acquireThumbSlot();
    try {
      let valid = await fetchSummaryThumbFromLang('en', animal.wikiSlugs.en);
      if (!valid && animal.wikiSlugs['pt-BR']) {
        valid = await fetchSummaryThumbFromLang('pt', animal.wikiSlugs['pt-BR']);
      }
      summaryCache.set(animal.id, valid);
      return valid;
    } catch {
      summaryCache.set(animal.id, null);
      return null;
    } finally {
      releaseThumbSlot();
      inFlightThumb.delete(animal.id);
    }
  })();

  inFlightThumb.set(animal.id, promise);
  return promise;
}

async function fetchMediaItemsFromLang(
  subdomain: string,
  slug: string
): Promise<Array<{ url: string; caption?: string }>> {
  try {
    const res = await fetch(
      `https://${subdomain}.wikipedia.org/api/rest_v1/page/media-list/${encodeWikiSlug(slug)}`,
      { headers: { Accept: 'application/json' } }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as {
      items?: Array<{
        type?: string;
        title?: string;
        caption?: { text?: string };
        srcset?: Array<{ src?: string; scale?: string }>;
      }>;
    };
    const found: Array<{ url: string; caption?: string }> = [];
    for (const item of data.items ?? []) {
      if (item.type !== 'image') continue;
      const bestSrc =
        item.srcset?.find((s) => s.scale === '2x')?.src || item.srcset?.[0]?.src;
      const titleStr = item.title ?? '';
      if (bestSrc && !/map|range|status|logo|icon|skull|skeleton|stamp|disambig/i.test(titleStr)) {
        found.push({ url: bestSrc, caption: item.caption?.text?.trim() });
      }
    }
    return found;
  } catch {
    return [];
  }
}

/**
 * Fetches the localized Wikipedia summary extract AND 2–3 real wildlife photographs
 * via Wikipedia's official public REST APIs. Falls back cleanly offline.
 */
export async function fetchAnimalWikipediaDetails(
  animal: Animal,
  language: Language
): Promise<WikiMediaResult> {
  const cacheKey = `${animal.id}:${language}`;
  const cached = detailCache.get(cacheKey);
  if (cached) return cached;

  const wikiUrl = getWikipediaUrl(animal, language);
  const subdomain = getSubdomain(language);
  const localizedSlug = encodeWikiSlug(animal.wikiSlugs[language]);

  let summaryExtract: string | undefined;
  let thumbnailUrl: string | undefined;
  const photos: Array<{ url: string; caption?: string }> = [];
  const seenUrls = new Set<string>();

  const pushPhoto = (rawUrl: string | undefined, caption?: string) => {
    if (!rawUrl || photos.length >= 3) return;
    const url = normalizeUrl(rawUrl);
    if (!isUsablePhotoUrl(url)) return;
    const dedupeKey = url.split('/').pop()?.replace(/^\d+px-/, '') ?? url;
    if (seenUrls.has(dedupeKey)) return;
    seenUrls.add(dedupeKey);
    photos.push({ url, caption });
  };

  try {
    const [summaryRes, enMedia] = await Promise.all([
      fetch(`https://${subdomain}.wikipedia.org/api/rest_v1/page/summary/${localizedSlug}`, {
        headers: { Accept: 'application/json' },
      }).catch(() => null),
      fetchMediaItemsFromLang('en', animal.wikiSlugs.en),
    ]);

    if (summaryRes && summaryRes.ok) {
      const summaryData = (await summaryRes.json()) as {
        extract?: string;
        thumbnail?: { source?: string };
        originalimage?: { source?: string };
      };
      if (summaryData.extract && summaryData.extract.trim().length > 40) {
        summaryExtract = summaryData.extract.trim();
      }
      const primaryImg = summaryData.thumbnail?.source || summaryData.originalimage?.source;
      if (primaryImg) {
        thumbnailUrl = normalizeUrl(primaryImg);
        pushPhoto(
          summaryData.originalimage?.source || primaryImg,
          animal.galleryCaptions[language][0]
        );
      }
    }

    for (const item of enMedia) {
      if (photos.length >= 3) break;
      pushPhoto(item.url, item.caption || animal.galleryCaptions[language][photos.length]);
    }

    // If English Wikipedia yielded fewer than 2 photos (common for regional Brazilian species),
    // enrich from Portuguese Wikipedia's media-list as well.
    if (photos.length < 2 && animal.wikiSlugs['pt-BR']) {
      const ptMedia = await fetchMediaItemsFromLang('pt', animal.wikiSlugs['pt-BR']);
      for (const item of ptMedia) {
        if (photos.length >= 3) break;
        pushPhoto(item.url, item.caption || animal.galleryCaptions[language][photos.length]);
      }
    }
  } catch {
    // Graceful offline fallback handled by UI gallery plates
  }

  const result: WikiMediaResult = {
    summaryExtract,
    thumbnailUrl,
    photos,
    wikiUrl,
  };
  detailCache.set(cacheKey, result);
  return result;
}

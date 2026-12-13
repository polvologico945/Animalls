import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Heart,
  MapPin,
  Sparkles,
  Utensils,
  Clock,
  Ruler,
  ShieldCheck,
} from 'lucide-react';
import type { Animal, Language, WikiMediaResult } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { getWikipediaUrl } from '../utils/catalogLogic';
import { fetchAnimalWikipediaDetails } from '../services/wikipedia';
import { BIOME_SECONDARY_IMAGES } from '../utils/mediaAssets';

interface AnimalDetailViewProps {
  animal: Animal;
  language: Language;
  isFavorite: boolean;
  onToggleFavorite: (animalId: string) => void;
  onClose: () => void;
}

interface GallerySlide {
  url: string;
  caption: string;
  isFallback: boolean;
}

export const AnimalDetailView: React.FC<AnimalDetailViewProps> = ({
  animal,
  language,
  isFavorite,
  onToggleFavorite,
  onClose,
}) => {
  const t = TRANSLATIONS[language];
  const [wikiData, setWikiData] = useState<WikiMediaResult | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    setActivePhotoIndex(0);
    setFailedUrls({});
    setWikiData(null);

    fetchAnimalWikipediaDetails(animal, language).then((data) => {
      if (active) {
        setWikiData(data);
      }
    });

    return () => {
      active = false;
    };
  }, [animal, language]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const slides: GallerySlide[] = useMemo(() => {
    const captions = animal.galleryCaptions[language];
    const fallbackImages = BIOME_SECONDARY_IMAGES[animal.biome];
    const livePhotos = (wikiData?.photos ?? []).filter((p) => !failedUrls[p.url]);

    const result: GallerySlide[] = [];
    for (let i = 0; i < 3; i++) {
      if (livePhotos[i]) {
        result.push({
          url: livePhotos[i].url,
          caption: captions[i] || livePhotos[i].caption || animal.names[language],
          isFallback: false,
        });
      } else {
        result.push({
          url: fallbackImages[i],
          caption: captions[i],
          isFallback: true,
        });
      }
    }
    return result;
  }, [animal, language, wikiData, failedUrls]);

  const safeIndex = Math.min(activePhotoIndex, slides.length - 1);
  const activeSlide = slides[safeIndex];
  const wikipediaUrl = wikiData?.wikiUrl ?? getWikipediaUrl(animal, language);

  const handlePrev = () => {
    setActivePhotoIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActivePhotoIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const markFailed = (url: string) => {
    setFailedUrls((prev) => ({ ...prev, [url]: true }));
  };

  const showLiveExtract =
    wikiData?.summaryExtract &&
    wikiData.summaryExtract.length > 60 &&
    wikiData.summaryExtract !== animal.description[language];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="animal-detail-title"
      className="fixed inset-0 z-50 flex flex-col bg-[#F4FBF9] sm:bg-black/45 sm:p-4 sm:backdrop-blur-xs md:p-6"
    >
      <div className="mx-auto flex h-full w-full max-w-4xl flex-col overflow-hidden bg-[#F4FBF9] sm:rounded-3xl sm:border sm:border-[#047857]/15 sm:shadow-2xl">
        {/* Sticky Detail Top Bar with Back + Favorite CTA */}
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[#047857]/10 bg-white/95 px-4 backdrop-blur-md sm:px-6">
          <button
            type="button"
            onClick={onClose}
            aria-label={t.detail.closeDetail}
            className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl px-2.5 py-2 text-sm font-semibold text-[#0B2A26] transition-colors hover:bg-[#E7F5F2] focus-visible:outline-2 focus-visible:outline-[#047857]"
          >
            <ArrowLeft className="h-5 w-5" aria-hidden="true" />
            <span className="hidden sm:inline">{t.main.backToList}</span>
          </button>

          <p className="truncate font-display text-base font-bold text-[#0B2A26]">
            {animal.names[language]}
          </p>

          <button
            type="button"
            onClick={() => onToggleFavorite(animal.id)}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `${t.detail.favoriteRemove}: ${animal.names[language]}`
                : `${t.detail.favoriteAdd}: ${animal.names[language]}`
            }
            className={`inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#047857] ${
              isFavorite
                ? 'bg-[#047857] text-white hover:bg-[#064E3B]'
                : 'border border-[#047857]/25 bg-white text-[#064E3B] hover:bg-[#ECFDF5]'
            }`}
          >
            <Heart
              className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
            <span>{isFavorite ? t.detail.favoriteRemove : t.detail.favoriteAdd}</span>
          </button>
        </header>

        {/* Scrollable Encyclopedia Body */}
        <article className="flex-1 overflow-y-auto px-4 pb-10 pt-5 sm:px-8 sm:pt-7">
          {/* Title & Scientific Classification Header (Zero-Pill Metadata) */}
          <div className="mb-6">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#0E7490]">
              <span>{t.biomes[animal.biome]}</span>
              <span aria-hidden="true">·</span>
              <span>{animal.taxonomy.animalClass[language]}</span>
              <span aria-hidden="true">·</span>
              <span>{t.conservation[animal.conservationStatus]}</span>
            </div>

            <h1
              id="animal-detail-title"
              className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0B2A26] sm:text-4xl"
            >
              {animal.names[language]}
            </h1>
            <p className="mt-1 text-base italic text-[#456863]">
              {t.detail.scientificName}: <span className="font-medium text-[#064E3B]">{animal.scientificName}</span>
            </p>
          </div>

          {/* 3-Photo Species Gallery */}
          <section aria-label={t.detail.galleryTitle} className="mb-8">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#042F25] sm:aspect-[16/9]">
              <img
                src={activeSlide.url}
                alt={`${animal.names[language]} — ${activeSlide.caption}`}
                referrerPolicy="no-referrer"
                onError={() => {
                  if (!activeSlide.isFallback) markFailed(activeSlide.url);
                }}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 pb-4 pt-12">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-white">{activeSlide.caption}</p>
                    {activeSlide.isFallback && (
                      <p className="mt-0.5 text-xs text-white/80">
                        {animal.scientificName} · {t.biomes[animal.biome]}
                      </p>
                    )}
                  </div>
                  <span className="whitespace-nowrap text-xs font-semibold tabular-nums text-white/90">
                    {t.detail.photoLabel(safeIndex + 1, slides.length)}
                  </span>
                </div>
              </div>

              {/* Prev / Next Gallery Controls */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Foto anterior / Previous photo"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs transition-colors hover:bg-black/65"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Próxima foto / Next photo"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-xs transition-colors hover:bg-black/65"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* 3 Photo Thumbnails Row */}
            <div className="mt-3 grid grid-cols-3 gap-2.5 sm:gap-3">
              {slides.map((slide, idx) => {
                const isSelected = idx === safeIndex;
                return (
                  <button
                    key={`${animal.id}-slide-${idx}`}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-label={t.detail.photoLabel(idx + 1, slides.length)}
                    aria-pressed={isSelected}
                    className={`group relative aspect-[16/10] overflow-hidden rounded-xl transition-all ${
                      isSelected
                        ? 'ring-2 ring-[#047857] ring-offset-2 ring-offset-[#F4FBF9]'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={slide.url}
                      alt={slide.caption}
                      referrerPolicy="no-referrer"
                      onError={() => {
                        if (!slide.isFallback) markFailed(slide.url);
                      }}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </section>

          {/* Complete Description */}
          <section className="mb-8 space-y-4">
            <h2 className="font-display text-xl font-bold text-[#0B2A26]">
              {t.detail.aboutTitle}
            </h2>
            <p className="text-base leading-relaxed text-[#1A3D38]">
              {animal.description[language]}
            </p>
            {showLiveExtract && (
              <div className="rounded-2xl border border-[#0E7490]/15 bg-white p-4 sm:p-5">
                <p className="text-xs font-semibold text-[#0E7490]">{t.detail.wikiLiveNote}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2C4E49]">
                  {wikiData.summaryExtract}
                </p>
              </div>
            )}
          </section>

          {/* Natural Habitat & Ecological Profile */}
          <section className="mb-8 border-t border-[#047857]/10 pt-7">
            <h2 className="font-display text-xl font-bold text-[#0B2A26]">
              {t.detail.habitatTitle}
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[#1A3D38]">
              {animal.habitat[language]}
            </p>

            <dl className="mt-5 grid grid-cols-1 gap-4 rounded-2xl border border-[#047857]/10 bg-white p-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-[#456863]">{t.detail.regionsLabel}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#0B2A26]">
                    {animal.regions[language]}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Utensils className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-[#456863]">{t.detail.dietLabel}</dt>
                  <dd className="mt-0.5 text-sm font-medium text-[#0B2A26]">
                    {animal.diet[language]}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-[#456863]">{t.detail.lifespanLabel}</dt>
                  <dd className="mt-0.5 text-sm font-medium tabular-nums text-[#0B2A26]">
                    {animal.lifespan[language]}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Ruler className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold text-[#456863]">{t.detail.sizeLabel}</dt>
                  <dd className="mt-0.5 text-sm font-medium tabular-nums text-[#0B2A26]">
                    {animal.size[language]}
                  </dd>
                </div>
              </div>
            </dl>
          </section>

          {/* Scientific Taxonomy & Conservation */}
          <section className="mb-8 border-t border-[#047857]/10 pt-7">
            <h2 className="font-display text-xl font-bold text-[#0B2A26]">
              {t.detail.taxonomyTitle}
            </h2>
            <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <dt className="text-xs font-medium text-[#456863]">{t.detail.classLabel}</dt>
                <dd className="mt-1 text-sm font-semibold text-[#0B2A26]">
                  {animal.taxonomy.animalClass[language]}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#456863]">{t.detail.orderLabel}</dt>
                <dd className="mt-1 text-sm font-semibold text-[#0B2A26]">
                  {animal.taxonomy.order}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#456863]">{t.detail.familyLabel}</dt>
                <dd className="mt-1 text-sm font-semibold text-[#0B2A26]">
                  {animal.taxonomy.family}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1 text-xs font-medium text-[#456863]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                  <span>{t.detail.conservationLabel}</span>
                </dt>
                <dd className="mt-1 text-sm font-semibold text-[#064E3B]">
                  {t.conservation[animal.conservationStatus]}
                </dd>
              </div>
            </dl>
          </section>

          {/* Fun Curiosities */}
          <section className="mb-8 border-t border-[#047857]/10 pt-7">
            <h2 className="flex items-center gap-2 font-display text-xl font-bold text-[#0B2A26]">
              <Sparkles className="h-5 w-5 text-[#047857]" aria-hidden="true" />
              <span>{t.detail.curiositiesTitle}</span>
            </h2>
            <ol className="mt-4 space-y-3">
              {animal.curiosities[language].map((fact, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#047857]/10 bg-white p-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#ECFDF5] font-display text-sm font-bold tabular-nums text-[#047857]">
                    {idx + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-[#1A3D38] sm:text-base">{fact}</p>
                </li>
              ))}
            </ol>
          </section>

          {/* Mandatory Wikipedia Reference on the Last Line */}
          <footer className="border-t border-[#047857]/15 pt-5 text-xs text-[#456863] sm:text-sm">
            <p className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-[#0B2A26]">
                {t.detail.wikipediaReferencePrefix} —
              </span>
              <a
                href={wikipediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 break-all font-medium text-[#0E7490] underline decoration-[#0E7490]/40 underline-offset-2 hover:text-[#0C4A6E]"
              >
                <span>{wikipediaUrl}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </p>
          </footer>
        </article>
      </div>
    </div>
  );
};

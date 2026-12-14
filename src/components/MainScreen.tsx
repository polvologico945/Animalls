import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronRight,
  Gamepad2,
  Heart,
  Info,
  Search,
  UserCircle2,
  WifiOff,
  X,
} from 'lucide-react';
import type { Animal, Language, QuickFilterId, UserProfile } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import {
  ALPHABET,
  countAnimalsByLetter,
  filterAnimals,
} from '../utils/catalogLogic';
import {
  buildAdMobFamiliesRequestConfig,
  checkBrowseTimerAd,
  createInitialAdState,
  DEMO_INTERSTITIAL_ADS,
  pickNextAdCreative,
  record2048Loss,
  recordAnimalViewed,
  recordMemoryLoss,
  recordRewardedAdCompleted,
  type AdRuleState,
  type InterstitialTriggerReason,
  type RewardedAdGrantType,
} from '../utils/adManager';
import { MASCOT_MONKEY_IMAGE } from '../utils/mediaAssets';
import { useOnlineStatus } from '../hooks/usePWAInstall';
import { AnimalThumbnail } from './AnimalThumbnail';
import { AnimalDetailView } from './AnimalDetailView';
import { AboutModal } from './AboutModal';
import { PWAInstallButton } from './PWAInstallButton';
import { GamesHub } from './games/GamesHub';
import { InterstitialAdModal } from './ads/InterstitialAdModal';
import { RewardedAdModal } from './ads/RewardedAdModal';

interface MainScreenProps {
  animals: Animal[];
  language: Language;
  profile: UserProfile | null;
  favoriteIds: Set<string>;
  onToggleFavorite: (animalId: string) => void;
  onEditProfile: () => void;
}

const FILTER_OPTIONS: QuickFilterId[] = [
  'all',
  'favorites',
  'amazon_forest',
  'ocean_marine',
  'savanna_desert',
  'mountains_polar',
];

export const MainScreen: React.FC<MainScreenProps> = ({
  animals,
  language,
  profile,
  favoriteIds,
  onToggleFavorite,
  onEditProfile,
}) => {
  const t = TRANSLATIONS[language];
  const isOnline = useOnlineStatus();

  const PAGE_SIZE = 48;
  const [activeTab, setActiveTab] = useState<'catalog' | 'games'>('catalog');
  const [selectedLetter, setSelectedLetter] = useState<string | null>('A');
  const [activeFilter, setActiveFilter] = useState<QuickFilterId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleLimit, setVisibleLimit] = useState(PAGE_SIZE);
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | null>(null);
  const [showAbout, setShowAbout] = useState(false);

  // Interstitial & Rewarded Ad Manager state (with 75s cooldown + Google Play Families G-rating)
  const adStateRef = useRef<AdRuleState>(createInitialAdState());
  const familiesAdConfig = useMemo(
    () => buildAdMobFamiliesRequestConfig(profile?.age),
    [profile?.age]
  );
  const [activeInterstitial, setActiveInterstitial] = useState<{
    reason: InterstitialTriggerReason;
    creativeIndex: number;
  } | null>(null);
  const [activeRewardedAd, setActiveRewardedAd] = useState<{
    rewardType: RewardedAdGrantType;
    creativeIndex: number;
    onGranted: () => void;
  } | null>(null);

  const openInterstitial = useCallback((reason: InterstitialTriggerReason, adCount: number) => {
    setActiveInterstitial({
      reason,
      creativeIndex: adCount,
    });
  }, []);

  const handleCloseInterstitial = useCallback(() => {
    const now = Date.now();
    adStateRef.current = {
      ...adStateRef.current,
      lastAdTimestamp: now,
      lastInterstitialShownAt: now,
    };
    setActiveInterstitial(null);
  }, []);

  const handleRequestRewardedAd = useCallback(
    (rewardType: RewardedAdGrantType, onGranted: () => void) => {
      const nextIndex =
        adStateRef.current.totalAdsShown + adStateRef.current.totalRewardedAdsCompleted + 1;
      setActiveRewardedAd({
        rewardType,
        creativeIndex: nextIndex,
        onGranted,
      });
    },
    []
  );

  const handleClaimRewardedAd = useCallback(() => {
    if (!activeRewardedAd) return;
    const grant = activeRewardedAd.onGranted;
    adStateRef.current = recordRewardedAdCompleted(adStateRef.current, Date.now());
    setActiveRewardedAd(null);
    grant();
  }, [activeRewardedAd]);

  // Trigger interstitial after 4 minutes of browsing (respecting 75s cooldown)
  useEffect(() => {
    const interval = window.setInterval(() => {
      if (document.visibilityState === 'hidden') return;
      if (activeInterstitial || activeRewardedAd) return;
      const check = checkBrowseTimerAd(adStateRef.current, Date.now());
      adStateRef.current = check.nextState;
      if (check.shouldShowAd && check.reason) {
        openInterstitial(check.reason, check.nextState.totalAdsShown);
      }
    }, 15_000);
    return () => window.clearInterval(interval);
  }, [activeInterstitial, activeRewardedAd, openInterstitial]);

  const handleSelectAnimal = useCallback(
    (animal: Animal) => {
      setSelectedAnimal(animal);
      const res = recordAnimalViewed(adStateRef.current, Date.now());
      adStateRef.current = res.nextState;
      if (res.shouldShowAd && res.reason) {
        openInterstitial(res.reason, res.nextState.totalAdsShown);
      }
    },
    [openInterstitial]
  );

  const handleMemoryLoss = useCallback(() => {
    const res = recordMemoryLoss(adStateRef.current, Date.now());
    adStateRef.current = res.nextState;
    if (res.shouldShowAd && res.reason) {
      openInterstitial(res.reason, res.nextState.totalAdsShown);
    }
  }, [openInterstitial]);

  const handle2048Loss = useCallback(() => {
    const res = record2048Loss(adStateRef.current, Date.now());
    adStateRef.current = res.nextState;
    if (res.shouldShowAd && res.reason) {
      openInterstitial(res.reason, res.nextState.totalAdsShown);
    }
  }, [openInterstitial]);

  useEffect(() => {
    setVisibleLimit(PAGE_SIZE);
  }, [selectedLetter, activeFilter, searchQuery, language]);

  const letterCounts = useMemo(
    () => countAnimalsByLetter(animals, language, activeFilter, favoriteIds),
    [animals, language, activeFilter, favoriteIds]
  );

  const visibleAnimals = useMemo(
    () =>
      filterAnimals({
        animals,
        language,
        selectedLetter,
        searchQuery,
        activeFilter,
        favoriteIds,
      }),
    [animals, language, selectedLetter, searchQuery, activeFilter, favoriteIds]
  );

  const displayedAnimals = useMemo(
    () => visibleAnimals.slice(0, visibleLimit),
    [visibleAnimals, visibleLimit]
  );

  const remainingAnimals = Math.max(0, visibleAnimals.length - displayedAnimals.length);

  const isSearching = searchQuery.trim().length > 0;

  const handleSelectFilter = (filterId: QuickFilterId) => {
    setActiveFilter(filterId);
    // When switching to Favorites or a Biome filter, show all matching animals immediately
    // unless the user specifically taps a letter next.
    if (filterId !== 'all') {
      setSelectedLetter(null);
    } else if (!selectedLetter) {
      setSelectedLetter('A');
    }
  };

  const handleLetterClick = (letter: string) => {
    setSearchQuery('');
    setSelectedLetter(letter);
  };

  const sectionHeading = isSearching
    ? t.main.searchResultsHeading(searchQuery.trim())
    : activeFilter === 'favorites' && !selectedLetter
      ? t.main.favoritesHeading
      : selectedLetter
        ? t.main.letterHeading(selectedLetter)
        : t.filters[activeFilter];

  return (
    <div className="min-h-dvh bg-[#F4FBF9] text-[#0B2A26]">
      {/* Compact Sticky Top App Bar (56px height — well within 15% mobile sticky cap) */}
      <header className="sticky top-0 z-30 border-b border-[#047857]/12 bg-white/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-1.5 px-2.5 sm:gap-6 sm:px-6 lg:px-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('catalog')}
            className="flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl py-1 focus-visible:outline-2 focus-visible:outline-[#047857] sm:gap-2"
          >
            <img
              src={MASCOT_MONKEY_IMAGE}
              alt="Animalls"
              referrerPolicy="no-referrer"
              className="h-7 w-7 rounded-lg object-cover ring-1 ring-[#047857]/20 sm:h-8 sm:w-8"
            />
            <span className="font-display text-base font-bold tracking-tight text-[#064E3B] sm:text-xl">
              {t.appName}
            </span>
          </button>

          {/* Zone 2: Primary Navigation (Catalog | Games) */}
          <nav
            aria-label="Navegação principal"
            className="flex items-center gap-0.5 rounded-xl bg-[#ECFDF5] p-1 sm:gap-1"
          >
            <button
              type="button"
              onClick={() => setActiveTab('catalog')}
              aria-current={activeTab === 'catalog' ? 'page' : undefined}
              data-testid="nav-catalog-tab"
              className={`inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${
                activeTab === 'catalog'
                  ? 'bg-[#047857] text-white shadow-xs'
                  : 'text-[#2C4E49] hover:text-[#064E3B]'
              }`}
            >
              <BookOpen className="hidden h-4 w-4 sm:block" aria-hidden="true" />
              <span>{t.nav.catalog}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('games')}
              aria-current={activeTab === 'games' ? 'page' : undefined}
              data-testid="nav-games-tab"
              className={`inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors sm:px-3.5 sm:text-sm ${
                activeTab === 'games'
                  ? 'bg-[#047857] text-white shadow-xs'
                  : 'text-[#2C4E49] hover:text-[#064E3B]'
              }`}
            >
              <Gamepad2 className="hidden h-4 w-4 sm:block" aria-hidden="true" />
              <span>{t.nav.games}</span>
            </button>
          </nav>

          {/* Zone 3: Secondary Actions (About + Profile) */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <div className="hidden lg:block">
              <PWAInstallButton t={t} />
            </div>

            <button
              type="button"
              onClick={() => setShowAbout(true)}
              aria-label={t.main.openAbout}
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl px-1.5 py-2 text-sm font-medium text-[#2C4E49] transition-colors hover:bg-[#E7F5F2] hover:text-[#064E3B] sm:min-h-[40px] sm:min-w-[40px] sm:px-3"
            >
              <Info className="h-4 w-4 text-[#0E7490]" aria-hidden="true" />
              <span className="hidden md:inline">{t.main.openAbout}</span>
            </button>

            <button
              type="button"
              onClick={onEditProfile}
              aria-label={t.main.openProfile}
              className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl bg-[#ECFDF5] px-2 py-2 text-sm font-semibold text-[#064E3B] transition-colors hover:bg-[#D1FAE5] sm:min-h-[40px] sm:min-w-[40px] sm:px-3"
            >
              <UserCircle2 className="h-4 w-4 text-[#047857]" aria-hidden="true" />
              <span className="hidden max-w-[100px] truncate sm:inline">
                {profile?.name || t.main.openProfile}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main
        className={`mx-auto max-w-7xl px-4 pt-5 sm:px-6 lg:px-8 lg:pt-7 ${
          activeTab === 'catalog' ? 'pb-28' : 'pb-12'
        }`}
      >
        {/* Offline Banner (only shown if offline) */}
        {!isOnline && (
          <div
            role="status"
            className="mb-4 flex items-center gap-2.5 rounded-2xl border border-[#0E7490]/25 bg-[#ECFEFF] px-4 py-3 text-sm font-medium text-[#0C4A6E]"
          >
            <WifiOff className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.main.offlineBanner}</span>
          </div>
        )}

        {activeTab === 'games' ? (
          <GamesHub
            animals={animals}
            language={language}
            onMemoryLoss={handleMemoryLoss}
            on2048Loss={handle2048Loss}
            onRequestRewardedAd={handleRequestRewardedAd}
          />
        ) : (
          <>
        {/* Friendly Greeting + Quick Filters Bar */}
        <section className="mb-6">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight text-[#0B2A26] sm:text-3xl">
                {profile ? t.main.greeting(profile.name) : t.main.greetingDefault}
              </h1>
              <p className="mt-1 text-sm text-[#456863]">{t.main.exploreSubtitle}</p>
            </div>
            <p className="text-xs font-medium tabular-nums text-[#0E7490]">
              {t.main.animalsCount(animals.length)}
            </p>
          </div>

          {/* Quick Filter Buttons (including Favorites) */}
          <div
            role="toolbar"
            aria-label="Filtros rápidos / Quick filters"
            className="no-scrollbar mt-4 flex items-center gap-2 overflow-x-auto pb-1"
          >
            {FILTER_OPTIONS.map((filterId) => {
              const isActive = activeFilter === filterId;
              const isFav = filterId === 'favorites';
              return (
                <button
                  key={filterId}
                  type="button"
                  onClick={() => handleSelectFilter(filterId)}
                  aria-pressed={isActive}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#047857] ${
                    isActive
                      ? 'bg-[#047857] text-white shadow-xs'
                      : 'border border-[#CBE3DF] bg-white text-[#2C4E49] hover:border-[#0E7490]/40 hover:bg-[#ECFDF5]'
                  }`}
                >
                  {isFav && (
                    <Heart
                      className={`h-4 w-4 ${isActive ? 'fill-current' : 'text-[#047857]'}`}
                      aria-hidden="true"
                    />
                  )}
                  <span>{t.filters[filterId]}</span>
                  {isFav && (
                    <span
                      className={`ml-0.5 text-xs tabular-nums ${
                        isActive ? 'text-[#D1FAE5]' : 'text-[#456863]'
                      }`}
                    >
                      ({favoriteIds.size})
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </section>

        {/* A–Z Alphabet Explorer */}
        <section
          aria-labelledby="alphabet-heading"
          className="mb-5 rounded-3xl border border-[#047857]/12 bg-white p-3.5 shadow-xs sm:mb-7 sm:p-5"
        >
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2
                id="alphabet-heading"
                className="font-display text-base font-bold text-[#0B2A26] sm:text-lg"
              >
                {t.main.alphabetHeading}
              </h2>
              <p className="text-xs text-[#456863]">{t.main.alphabetHint}</p>
            </div>

            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedLetter(null);
              }}
              aria-pressed={selectedLetter === null && !isSearching}
              className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedLetter === null && !isSearching
                  ? 'bg-[#0E7490] text-white'
                  : 'bg-[#E7F5F2] text-[#064E3B] hover:bg-[#D1FAE5]'
              }`}
            >
              {t.main.allLetters}
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1.5 sm:grid-cols-9 md:grid-cols-13">
            {ALPHABET.map((letter) => {
              const count = letterCounts[letter] ?? 0;
              const isSelected = selectedLetter === letter && !isSearching;
              const hasAnimals = count > 0;
              return (
                <button
                  key={letter}
                  type="button"
                  onClick={() => handleLetterClick(letter)}
                  aria-pressed={isSelected}
                  aria-label={`${letter} (${count})`}
                  className={`relative flex min-h-[44px] flex-col items-center justify-center rounded-xl font-display text-sm font-bold transition-all focus-visible:outline-2 focus-visible:outline-[#047857] ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#047857] to-[#0E7490] text-white shadow-sm'
                      : hasAnimals
                        ? 'bg-[#F4FBF9] text-[#0B2A26] hover:bg-[#D1FAE5] hover:text-[#064E3B]'
                        : 'bg-[#F8FAFA] text-[#8DA8A3] hover:bg-[#ECFEFF] hover:text-[#0E7490]'
                  }`}
                >
                  <span>{letter}</span>
                  <span
                    className={`text-[10px] font-medium tabular-nums leading-none ${
                      isSelected
                        ? 'text-[#CCFBF1]'
                        : hasAnimals
                          ? 'text-[#0E7490]'
                          : 'text-[#A6BEBA]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Animal List Section */}
        <section aria-labelledby="animal-list-heading">
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <h2
              id="animal-list-heading"
              className="font-display text-xl font-bold text-[#0B2A26] sm:text-2xl"
            >
              {sectionHeading}
            </h2>
            <span className="text-xs font-semibold tabular-nums text-[#456863]">
              {visibleAnimals.length}
            </span>
          </div>

          {visibleAnimals.length > 0 ? (
            <>
              <ul
                data-testid="animal-list"
                className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3"
              >
                {displayedAnimals.map((animal) => {
                  const isFav = favoriteIds.has(animal.id);
                  return (
                    <li key={animal.id}>
                      <button
                        type="button"
                        onClick={() => handleSelectAnimal(animal)}
                        className="group flex min-h-[76px] w-full items-center gap-3.5 rounded-2xl border border-[#047857]/12 bg-white p-3 text-left transition-all duration-150 hover:border-[#047857]/35 hover:shadow-sm active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-[#047857]"
                      >
                        <AnimalThumbnail animal={animal} language={language} size="sm" />

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="truncate font-display text-base font-bold text-[#0B2A26] group-hover:text-[#047857]">
                              {animal.names[language]}
                            </span>
                            {isFav && (
                              <Heart
                                className="h-3.5 w-3.5 shrink-0 fill-[#047857] text-[#047857]"
                                aria-label={t.detail.favoriteRemove}
                              />
                            )}
                          </div>

                          {/* Clean unboxed metadata (zero static pills) */}
                          <p className="mt-0.5 truncate text-xs text-[#456863]">
                            <span className="italic">{animal.scientificName}</span>
                            <span aria-hidden="true"> · </span>
                            <span>{t.biomes[animal.biome]}</span>
                          </p>
                        </div>

                        <ChevronRight
                          className="h-5 w-5 shrink-0 text-[#789691] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-[#047857]"
                          aria-hidden="true"
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>

              {remainingAnimals > 0 && (
                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleLimit((prev) => prev + PAGE_SIZE)}
                    className="min-h-[44px] rounded-xl border border-[#047857]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#064E3B] shadow-xs transition-colors hover:bg-[#ECFDF5] focus-visible:outline-2 focus-visible:outline-[#047857]"
                  >
                    {t.main.showMore(remainingAnimals)}
                  </button>
                </div>
              )}
            </>
          ) : (
            /* Friendly Monkey Mascot Empty State (Letter with no animals, Empty Favorites, or Empty Filter) */
            <div
              data-testid="empty-state"
              className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-[#047857]/12 bg-white px-6 py-10 text-center"
            >
              <div className="h-28 w-28 overflow-hidden rounded-3xl bg-[#F4FBF9] p-1.5 ring-2 ring-[#047857]/15">
                <img
                  src={MASCOT_MONKEY_IMAGE}
                  alt="Mascote macaquinho Animalls"
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded-2xl object-cover"
                />
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-[#0B2A26]">
                {activeFilter === 'favorites' && !isSearching && favoriteIds.size === 0
                  ? t.main.noFavoritesTitle
                  : selectedLetter && !isSearching
                    ? t.main.noAnimalsForLetterTitle(selectedLetter)
                    : t.main.noAnimalsForFilterTitle}
              </h3>

              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#456863]">
                {activeFilter === 'favorites' && !isSearching && favoriteIds.size === 0
                  ? t.main.noFavoritesBody
                  : selectedLetter && !isSearching
                    ? t.main.noAnimalsForLetterBody(selectedLetter)
                    : t.main.noAnimalsForFilterBody}
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setActiveFilter('all');
                    setSelectedLetter(null);
                  }}
                  className="min-h-[44px] whitespace-nowrap rounded-xl bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#064E3B]"
                >
                  {t.main.browseAllAction}
                </button>
                {(activeFilter !== 'all' || isSearching) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setActiveFilter('all');
                      setSelectedLetter('A');
                    }}
                    className="min-h-[44px] whitespace-nowrap rounded-xl border border-[#CBE3DF] bg-white px-4 py-2.5 text-sm font-semibold text-[#064E3B] hover:bg-[#ECFDF5]"
                  >
                    {t.main.resetFiltersAction}
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
          </>
        )}

        {/* Quiet Footer referencing Developer Carla Evelyn (no official contact) */}
        <footer className="mt-12 border-t border-[#047857]/10 pt-6 text-center text-xs text-[#456863]">
          <p>
            <span>Animalls · {t.splash.madeByPrefix} </span>
            <button
              type="button"
              onClick={() => setShowAbout(true)}
              className="font-semibold text-[#064E3B] underline decoration-[#047857]/35 underline-offset-2 hover:text-[#047857]"
            >
              Carla Evelyn
            </button>
          </p>
        </footer>
      </main>

      {/* Floating Search Bar in ergonomic bottom thumb zone (Catalog tab only) */}
      {activeTab === 'catalog' && (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 bg-gradient-to-t from-[#F4FBF9] via-[#F4FBF9]/92 to-transparent px-4 pb-3 pt-4 sm:pb-5">
          <div className="pointer-events-auto mx-auto flex max-w-2xl items-center gap-2 rounded-2xl border border-[#047857]/20 bg-white/95 px-3.5 py-1 shadow-lg shadow-[#064E3B]/10 backdrop-blur-md">
            <Search className="h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
            <label htmlFor="floating-animal-search" className="sr-only">
              {t.main.searchPlaceholder}
            </label>
            <input
              id="floating-animal-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.main.searchPlaceholder}
              className="min-h-[44px] w-full bg-transparent text-sm text-[#0B2A26] placeholder:text-[#6B8B86] focus:outline-none sm:text-base"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.main.clearSearch}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#456863] hover:bg-[#E7F5F2]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Full Animal Description Modal / Sheet */}
      {selectedAnimal && (
        <AnimalDetailView
          animal={selectedAnimal}
          language={language}
          isFavorite={favoriteIds.has(selectedAnimal.id)}
          onToggleFavorite={onToggleFavorite}
          onClose={() => setSelectedAnimal(null)}
        />
      )}

      {/* About & Developer Attribution Modal */}
      {showAbout && (
        <AboutModal
          language={language}
          profile={profile}
          onEditProfile={onEditProfile}
          onClose={() => setShowAbout(false)}
        />
      )}

      {/* Interstitial Ad Modal (G-rated, 75s cooldown, Play Store Families Policy) */}
      {activeInterstitial && (
        <InterstitialAdModal
          creative={pickNextAdCreative(
            DEMO_INTERSTITIAL_ADS,
            activeInterstitial.creativeIndex
          )}
          reason={activeInterstitial.reason}
          language={language}
          onClose={handleCloseInterstitial}
        />
      )}

      {/* Optional Rewarded Ad Modal (+2 Memory chances / 1 extra 2048 move) */}
      {activeRewardedAd && (
        <RewardedAdModal
          creative={pickNextAdCreative(
            DEMO_INTERSTITIAL_ADS,
            activeRewardedAd.creativeIndex
          )}
          rewardType={activeRewardedAd.rewardType}
          language={language}
          onClaimReward={handleClaimRewardedAd}
          onCancel={() => setActiveRewardedAd(null)}
        />
      )}

      {/* Hidden data attribute exposing verified Google Play Families AdMob config for diagnostics */}
      <span
        className="sr-only"
        data-admob-rating={familiesAdConfig.maxAdContentRating}
        data-families-compliant={String(familiesAdConfig.familiesPolicyCompliant)}
      />
    </div>
  );
};

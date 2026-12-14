import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gift, RotateCcw, Trophy, Volume2, VolumeX } from 'lucide-react';
import type { Animal, Language } from '../../types';
import { TRANSLATIONS } from '../../i18n/translations';
import {
  buildMemoryDeck,
  getMemoryLevelConfig,
  getNextLevelIncrementLabel,
  type MemoryCard,
} from '../../utils/memoryLogic';
import { AD_RULES } from '../../utils/adManager';
import { MASCOT_MONKEY_IMAGE } from '../../utils/mediaAssets';
import { AnimalThumbnail } from '../AnimalThumbnail';
import { playGameTone, playVictoryChord } from '../../utils/soundFx';

interface MemoryGameProps {
  animals: Animal[];
  language: Language;
  maxUnlockedLevel: number;
  onLevelUnlocked: (level: number) => void;
  onGameLost: () => void;
  onRequestRewardedChances: (onGranted: () => void) => void;
  onBack: () => void;
}

type MemoryPhase = 'PLAYING' | 'WON' | 'LOST';

export const MemoryGame: React.FC<MemoryGameProps> = ({
  animals,
  language,
  maxUnlockedLevel,
  onLevelUnlocked,
  onGameLost,
  onRequestRewardedChances,
  onBack,
}) => {
  const t = TRANSLATIONS[language];
  const [level, setLevel] = useState(1);
  const [deck, setDeck] = useState<MemoryCard[]>(() => buildMemoryDeck(animals, 1).deck);
  const [flippedUids, setFlippedUids] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [bonusChances, setBonusChances] = useState(0);
  const [phase, setPhase] = useState<MemoryPhase>('PLAYING');
  const [isChecking, setIsChecking] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const timeoutRef = useRef<number | null>(null);

  const config = useMemo(() => getMemoryLevelConfig(level), [level]);
  const totalAllowedMistakes = config.maxMistakes + bonusChances;
  const matchedPairs = useMemo(
    () => deck.filter((c) => c.isMatched).length / 2,
    [deck]
  );
  const remainingMistakes = Math.max(0, totalAllowedMistakes - mistakes);
  const nextIncrement = getNextLevelIncrementLabel(level);

  const clearPendingTimeout = useCallback(() => {
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, []);

  useEffect(() => clearPendingTimeout, [clearPendingTimeout]);

  const startLevel = useCallback(
    (targetLevel: number) => {
      clearPendingTimeout();
      const built = buildMemoryDeck(animals, targetLevel);
      setLevel(targetLevel);
      setDeck(built.deck);
      setFlippedUids([]);
      setMoves(0);
      setMistakes(0);
      setBonusChances(0);
      setPhase('PLAYING');
      setIsChecking(false);
    },
    [animals, clearPendingTimeout]
  );

  const handleWatchRewardedForChances = () => {
    onRequestRewardedChances(() => {
      setBonusChances((prev) => prev + AD_RULES.MEMORY_REWARD_EXTRA_CHANCES);
      setPhase('PLAYING');
      if (soundEnabled) playVictoryChord();
    });
  };

  const handleCardClick = (uid: string) => {
    if (phase !== 'PLAYING' || isChecking) return;
    const target = deck.find((c) => c.uid === uid);
    if (!target || target.isFlipped || target.isMatched) return;

    if (soundEnabled) playGameTone(440, 0.06, 'sine', 0.045);

    const updatedDeck = deck.map((c) =>
      c.uid === uid ? { ...c, isFlipped: true } : c
    );
    const nextFlipped = [...flippedUids, uid];
    setDeck(updatedDeck);
    setFlippedUids(nextFlipped);

    if (nextFlipped.length < 2) return;

    setMoves((m) => m + 1);
    setIsChecking(true);

    const [firstUid, secondUid] = nextFlipped;
    const firstCard = updatedDeck.find((c) => c.uid === firstUid);
    const secondCard = updatedDeck.find((c) => c.uid === secondUid);

    if (firstCard && secondCard && firstCard.animalId === secondCard.animalId) {
      if (soundEnabled) playGameTone(660, 0.11, 'triangle', 0.06);
      timeoutRef.current = window.setTimeout(() => {
        const matchedDeck = updatedDeck.map((c) =>
          c.uid === firstUid || c.uid === secondUid
            ? { ...c, isMatched: true, isFlipped: true }
            : c
        );
        setDeck(matchedDeck);
        setFlippedUids([]);
        setIsChecking(false);

        const allMatched = matchedDeck.every((c) => c.isMatched);
        if (allMatched) {
          setPhase('WON');
          onLevelUnlocked(level + 1);
          if (soundEnabled) playVictoryChord();
        }
      }, 260);
    } else {
      const nextMistakes = mistakes + 1;
      setMistakes(nextMistakes);
      if (soundEnabled) playGameTone(230, 0.12, 'sawtooth', 0.035);

      timeoutRef.current = window.setTimeout(() => {
        setDeck((prev) =>
          prev.map((c) =>
            c.uid === firstUid || c.uid === secondUid
              ? { ...c, isFlipped: false }
              : c
          )
        );
        setFlippedUids([]);
        setIsChecking(false);

        if (nextMistakes >= totalAllowedMistakes) {
          setPhase('LOST');
          onGameLost();
        }
      }, 720);
    }
  };

  // Responsive grid columns cleanly matching 6, 10, 16, 24, 32, and 48 cards
  const gridClass =
    config.cards <= 6
      ? 'grid-cols-3 max-w-lg'
      : config.cards <= 10
        ? 'grid-cols-2 xs:grid-cols-5 sm:grid-cols-5 max-w-2xl'
        : config.cards <= 16
          ? 'grid-cols-4 max-w-2xl'
          : config.cards <= 24
            ? 'grid-cols-4 sm:grid-cols-6 max-w-4xl'
            : config.cards <= 32
              ? 'grid-cols-4 sm:grid-cols-8 max-w-5xl'
              : 'grid-cols-4 sm:grid-cols-6 md:grid-cols-8 max-w-5xl';

  const isCompactBoard = config.cards >= 24;

  return (
    <section className="mx-auto max-w-5xl" data-testid="memory-game-page">
      {/* Top Action & HUD Bar */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#CBE3DF] bg-white px-4 py-2 text-sm font-semibold text-[#064E3B] transition-colors hover:bg-[#ECFDF5]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.games.backToHub}</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {phase === 'PLAYING' && (
            <button
              type="button"
              onClick={handleWatchRewardedForChances}
              data-testid="memory-reward-btn"
              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#0E7490]/30 bg-[#ECFEFF] px-3.5 py-2 text-xs font-bold text-[#0C4A6E] transition-colors hover:bg-[#CFFAFE] sm:text-sm"
            >
              <Gift className="h-4 w-4 text-[#0E7490]" aria-hidden="true" />
              <span>{t.games.memory.rewardExtraChancesBtn}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setSoundEnabled((prev) => !prev)}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? t.games.muteSound : t.games.enableSound}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#CBE3DF] bg-white text-[#064E3B] transition-colors hover:bg-[#ECFDF5]"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => startLevel(level)}
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#047857] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#064E3B]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t.games.restart}</span>
          </button>
        </div>
      </div>

      {/* Header & Level Progression Strip */}
      <div className="mb-5 rounded-3xl border border-[#047857]/12 bg-white p-5 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#0E7490]">
              {t.games.memory.subtitle}
            </p>
            <h1 className="mt-0.5 font-display text-2xl font-bold text-[#0B2A26] sm:text-3xl">
              {t.games.memory.title}
            </h1>
          </div>

          {/* Unboxed clean HUD metrics with tabular numerals */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-[#2C4E49] tabular-nums">
            <div>
              <span className="text-xs text-[#456863]">{t.games.memory.levelLabel}</span>
              <p className="font-display text-lg font-bold text-[#064E3B]">
                {level}
                {config.isCapped ? ` · ${t.games.memory.maxTierNote}` : ''}
              </p>
            </div>
            <span className="h-8 w-px bg-[#047857]/15" aria-hidden="true" />
            <div>
              <span className="text-xs text-[#456863]">{t.games.memory.pairsFound}</span>
              <p className="font-display text-lg font-bold text-[#0B2A26]">
                {matchedPairs}/{config.pairs}
              </p>
            </div>
            <span className="h-8 w-px bg-[#047857]/15" aria-hidden="true" />
            <div>
              <span className="text-xs text-[#456863]">{t.games.memory.chancesLeft}</span>
              <p
                data-testid="memory-chances-value"
                className={`font-display text-lg font-bold ${
                  remainingMistakes <= 2 ? 'text-[#B91C1C]' : 'text-[#0E7490]'
                }`}
              >
                {remainingMistakes}
              </p>
            </div>
            <span className="h-8 w-px bg-[#047857]/15" aria-hidden="true" />
            <div>
              <span className="text-xs text-[#456863]">{t.games.memory.movesLabel}</span>
              <p className="font-display text-lg font-bold text-[#0B2A26]">{moves}</p>
            </div>
          </div>
        </div>

        {/* Progression Selector (6 -> +2 -> +3 -> +4 -> +4 -> +8 max 48) */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-[#047857]/10 pt-3.5">
          {[1, 2, 3, 4, 5, 6].map((stageNum) => {
            const stageCfg = getMemoryLevelConfig(stageNum);
            const isCurrent = Math.min(level, 6) === stageNum;
            const unlocked = stageNum <= Math.max(maxUnlockedLevel, level);
            const label =
              stageNum === 1
                ? `${stageCfg.cards}`
                : stageNum === 6
                  ? `+8 (${stageCfg.cards} max)`
                  : `+${stageCfg.addedPairs} (${stageCfg.cards})`;
            return (
              <button
                key={stageNum}
                type="button"
                onClick={() => startLevel(stageNum)}
                className={`min-h-[36px] whitespace-nowrap rounded-lg px-3 py-1 text-xs font-semibold tabular-nums transition-colors ${
                  isCurrent
                    ? 'bg-[#047857] text-white'
                    : unlocked
                      ? 'bg-[#ECFDF5] text-[#064E3B] hover:bg-[#D1FAE5]'
                      : 'bg-[#F4FBF9] text-[#456863] hover:bg-[#E7F5F2]'
                }`}
              >
                {t.games.memory.stageShort(stageNum)}: {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Round Won / Lost Banner */}
      {phase !== 'PLAYING' && (
        <div
          role="status"
          data-testid={phase === 'WON' ? 'memory-win-banner' : 'memory-loss-banner'}
          className={`mb-5 flex flex-col items-center justify-between gap-4 rounded-3xl border p-5 text-center sm:flex-row sm:text-left ${
            phase === 'WON'
              ? 'border-[#047857]/25 bg-[#ECFDF5]'
              : 'border-[#DC2626]/20 bg-[#FEF2F2]'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${
                phase === 'WON'
                  ? 'bg-[#047857] text-white'
                  : 'bg-[#DC2626] text-white'
              }`}
            >
              <Trophy className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B2A26]">
                {phase === 'WON'
                  ? t.games.memory.winTitle(level)
                  : t.games.memory.lossTitle}
              </h2>
              <p className="text-sm text-[#456863]">
                {phase === 'WON'
                  ? nextIncrement
                    ? t.games.memory.winNextBody(nextIncrement, getMemoryLevelConfig(level + 1).cards)
                    : t.games.memory.winMaxBody(config.cards)
                  : t.games.memory.lossBody}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {phase === 'WON' ? (
              <button
                type="button"
                onClick={() => startLevel(level + 1)}
                className="min-h-[44px] whitespace-nowrap rounded-xl bg-[#047857] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#064E3B]"
              >
                {nextIncrement
                  ? t.games.memory.nextLevelButton(nextIncrement)
                  : t.games.memory.playMaxAgainButton}
              </button>
            ) : (
              <>
                <button
                  type="button"
                  onClick={handleWatchRewardedForChances}
                  data-testid="memory-revive-btn"
                  className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0E7490] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0369A1]"
                >
                  <Gift className="h-4 w-4" aria-hidden="true" />
                  <span>{t.games.memory.rewardReviveBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => startLevel(level)}
                  className="min-h-[44px] whitespace-nowrap rounded-xl bg-[#047857] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#064E3B]"
                >
                  {t.games.tryAgain}
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Memory Cards Board */}
      <div className={`mx-auto grid gap-2 sm:gap-3 ${gridClass}`} data-testid="memory-grid">
        {deck.map((card, index) => {
          const revealed = card.isFlipped || card.isMatched;
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleCardClick(card.uid)}
              disabled={revealed || phase !== 'PLAYING'}
              aria-label={
                revealed
                  ? card.animal.names[language]
                  : t.games.memory.hiddenCardLabel(index + 1)
              }
              aria-pressed={revealed}
              className={`group relative flex aspect-[4/5] flex-col items-center justify-center overflow-hidden rounded-2xl border p-1.5 text-center transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#047857] ${
                card.isMatched
                  ? 'border-[#047857] bg-[#ECFDF5] ring-2 ring-[#047857]/25'
                  : revealed
                    ? 'border-[#0E7490]/45 bg-white shadow-sm'
                    : 'border-[#047857]/20 bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#0E7490] text-white shadow-xs hover:scale-[1.02] active:scale-[0.98]'
              }`}
            >
              {revealed ? (
                <div className="flex h-full w-full flex-col items-center justify-center gap-1">
                  <div
                    className={`overflow-hidden rounded-xl ${
                      isCompactBoard ? 'scale-90' : ''
                    }`}
                  >
                    <AnimalThumbnail
                      animal={card.animal}
                      language={language}
                      size="sm"
                    />
                  </div>
                  <span
                    className={`w-full truncate px-0.5 font-display font-bold leading-tight text-[#0B2A26] ${
                      isCompactBoard ? 'text-[10px]' : 'text-xs'
                    }`}
                  >
                    {card.animal.names[language]}
                  </span>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-1">
                  <img
                    src={MASCOT_MONKEY_IMAGE}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className={`rounded-xl object-cover opacity-90 ring-1 ring-white/30 ${
                      isCompactBoard ? 'h-8 w-8' : 'h-11 w-11'
                    }`}
                  />
                  {!isCompactBoard && (
                    <span className="font-display text-[11px] font-bold tracking-wide text-white/90">
                      Animalls
                    </span>
                  )}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

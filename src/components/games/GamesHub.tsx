import React, { useState } from 'react';
import { Grid2x2, LayoutGrid, Leaf, Play } from 'lucide-react';
import type { Animal, Language } from '../../types';
import { TRANSLATIONS } from '../../i18n/translations';
import type { RewardedAdGrantType } from '../../utils/adManager';
import { loadGameStats, saveGameStats, type GameProgressStats } from '../../utils/storage';
import { MemoryGame } from './MemoryGame';
import { Game2048 } from './Game2048';
import { VivaGame } from './VivaGame';

export type ActiveGameId = 'hub' | 'memory' | '2048' | 'viva';

interface GamesHubProps {
  animals: Animal[];
  language: Language;
  onMemoryLoss: () => void;
  on2048Loss: () => void;
  onRequestRewardedAd: (
    rewardType: RewardedAdGrantType,
    onGranted: () => void
  ) => void;
}

export const GamesHub: React.FC<GamesHubProps> = ({
  animals,
  language,
  onMemoryLoss,
  on2048Loss,
  onRequestRewardedAd,
}) => {
  const t = TRANSLATIONS[language];
  const [activeGame, setActiveGame] = useState<ActiveGameId>('hub');
  const [stats, setStats] = useState<GameProgressStats>(() => loadGameStats());

  const updateStats = (patch: Partial<GameProgressStats>) => {
    setStats((prev) => {
      const next = { ...prev, ...patch };
      saveGameStats(next);
      return next;
    });
  };

  const gameTabs: Array<{ id: ActiveGameId; label: string }> = [
    { id: 'hub', label: t.games.tabs.hub },
    { id: 'memory', label: t.games.tabs.memory },
    { id: '2048', label: t.games.tabs.game2048 },
    { id: 'viva', label: t.games.tabs.viva },
  ];

  return (
    <div data-testid="games-section">
      {/* Compact Game Sub-Navigation Bar */}
      <div
        role="tablist"
        aria-label={t.games.sectionTitle}
        className="no-scrollbar mb-6 flex items-center gap-2 overflow-x-auto pb-1"
      >
        {gameTabs.map((tab) => {
          const isActive = activeGame === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveGame(tab.id)}
              className={`min-h-[42px] whitespace-nowrap shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#047857] ${
                isActive
                  ? 'bg-[#047857] text-white shadow-xs'
                  : 'border border-[#CBE3DF] bg-white text-[#2C4E49] hover:border-[#0E7490]/40 hover:bg-[#ECFDF5]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* HUB OVERVIEW */}
      {activeGame === 'hub' && (
        <section>
          <div className="mb-6">
            <h1 className="font-display text-2xl font-bold tracking-tight text-[#0B2A26] sm:text-3xl">
              {t.games.sectionTitle}
            </h1>
            <p className="mt-1 text-sm text-[#456863]">{t.games.sectionSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* Card 1: Jogo da Memória */}
            <article className="flex flex-col justify-between rounded-3xl border border-[#047857]/14 bg-white p-6 shadow-xs transition-all hover:border-[#047857]/35 hover:shadow-sm">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#047857] to-[#0E7490] text-white">
                  <LayoutGrid className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold text-[#0E7490]">
                  {t.games.memory.cardMeta(stats.memoryMaxLevel)}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#0B2A26]">
                  {t.games.memory.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#456863]">
                  {t.games.memory.cardDescription}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveGame('memory')}
                data-testid="open-memory-game"
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#047857] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#064E3B]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>{t.games.playNow}</span>
              </button>
            </article>

            {/* Card 2: 2048 */}
            <article className="flex flex-col justify-between rounded-3xl border border-[#047857]/14 bg-white p-6 shadow-xs transition-all hover:border-[#047857]/35 hover:shadow-sm">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0E7490] to-[#0369A1] text-white">
                  <Grid2x2 className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold tabular-nums text-[#0E7490]">
                  {t.games.game2048.cardMeta(stats.best2048Score)}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#0B2A26]">
                  2048
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#456863]">
                  {t.games.game2048.cardDescription}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveGame('2048')}
                data-testid="open-2048-game"
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0E7490] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0369A1]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>{t.games.playNow}</span>
              </button>
            </article>

            {/* Card 3: Viva o Amanhã */}
            <article className="flex flex-col justify-between rounded-3xl border border-[#047857]/14 bg-white p-6 shadow-xs transition-all hover:border-[#047857]/35 hover:shadow-sm">
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#163E35] to-[#4E996E] text-white">
                  <Leaf className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold tabular-nums text-[#0E7490]">
                  {t.games.viva.cardMeta(stats.vivaBestSeeds)}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-[#0B2A26]">
                  {t.games.viva.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#456863]">
                  {t.games.viva.cardDescription}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveGame('viva')}
                data-testid="open-viva-game"
                className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#163E35] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#047857]"
              >
                <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                <span>{t.games.playNow}</span>
              </button>
            </article>
          </div>
        </section>
      )}

      {/* DEDICATED MEMORY GAME PAGE */}
      {activeGame === 'memory' && (
        <MemoryGame
          animals={animals}
          language={language}
          maxUnlockedLevel={stats.memoryMaxLevel}
          onLevelUnlocked={(nextLevel) => {
            if (nextLevel > stats.memoryMaxLevel) {
              updateStats({ memoryMaxLevel: nextLevel });
            }
          }}
          onGameLost={onMemoryLoss}
          onRequestRewardedChances={(onGranted) =>
            onRequestRewardedAd('memory_extra_chances', onGranted)
          }
          onBack={() => setActiveGame('hub')}
        />
      )}

      {/* DEDICATED 2048 GAME PAGE (with always-on rotating MiniAdBanner) */}
      {activeGame === '2048' && (
        <Game2048
          language={language}
          bestScore={stats.best2048Score}
          onBestScoreChange={(score) => updateStats({ best2048Score: score })}
          onGameLost={on2048Loss}
          onRequestRewardedExtraMove={(onGranted) =>
            onRequestRewardedAd('game2048_extra_move', onGranted)
          }
          onBack={() => setActiveGame('hub')}
        />
      )}

      {/* DEDICATED VIVA O AMANHÃ PAGE */}
      {activeGame === 'viva' && (
        <VivaGame
          language={language}
          bestSeeds={stats.vivaBestSeeds}
          onBestSeedsChange={(seeds) => updateStats({ vivaBestSeeds: seeds })}
          onBack={() => setActiveGame('hub')}
        />
      )}
    </div>
  );
};

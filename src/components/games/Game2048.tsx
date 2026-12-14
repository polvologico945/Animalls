import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Gift,
  RotateCcw,
  Undo2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Language } from '../../types';
import { TRANSLATIONS } from '../../i18n/translations';
import {
  cloneBoard,
  createInitialBoard,
  getHighestTile,
  hasValidMoves,
  moveBoard,
  spawnRandomTile,
  type Board2048,
  type Direction2048,
} from '../../utils/game2048Logic';
import { MiniAdBanner } from '../ads/MiniAdBanner';
import { playGameTone, playVictoryChord } from '../../utils/soundFx';

interface Game2048Props {
  language: Language;
  bestScore: number;
  onBestScoreChange: (score: number) => void;
  onGameLost: () => void;
  onRequestRewardedExtraMove: (onGranted: () => void) => void;
  onBack: () => void;
}

const TILE_STYLES: Record<number, { bg: string; text: string; label: string }> = {
  0: { bg: 'bg-[#DCEEEB]/65', text: 'text-transparent', label: '' },
  2: { bg: 'bg-[#ECFDF5] border border-[#A7F3D0]', text: 'text-[#064E3B]', label: 'Formiga' },
  4: { bg: 'bg-[#D1FAE5] border border-[#6EE7B7]', text: 'text-[#064E3B]', label: 'Sapo' },
  8: { bg: 'bg-[#A7F3D0]', text: 'text-[#064E3B]', label: 'Tucano' },
  16: { bg: 'bg-[#5EEAD4]', text: 'text-[#064E3B]', label: 'Arara' },
  32: { bg: 'bg-[#2DD4BF]', text: 'text-[#042F2E]', label: 'Lontra' },
  64: { bg: 'bg-[#14B8A6]', text: 'text-white', label: 'Tartaruga' },
  128: { bg: 'bg-[#0D9488]', text: 'text-white', label: 'Golfinho' },
  256: { bg: 'bg-[#0E7490]', text: 'text-white', label: 'Onça' },
  512: { bg: 'bg-[#0369A1]', text: 'text-white', label: 'Baleia' },
  1024: { bg: 'bg-[#047857]', text: 'text-white', label: 'Elefante' },
  2048: { bg: 'bg-gradient-to-br from-[#064E3B] to-[#0E7490]', text: 'text-white', label: 'Amazônia' },
};

function getTileStyle(value: number) {
  return (
    TILE_STYLES[value] ?? {
      bg: 'bg-[#064E3B]',
      text: 'text-white',
      label: 'Lenda',
    }
  );
}

export const Game2048: React.FC<Game2048Props> = ({
  language,
  bestScore,
  onBestScoreChange,
  onGameLost,
  onRequestRewardedExtraMove,
  onBack,
}) => {
  const t = TRANSLATIONS[language];
  const [board, setBoard] = useState<Board2048>(() => createInitialBoard());
  const [previousState, setPreviousState] = useState<{
    board: Board2048;
    score: number;
  } | null>(null);
  const [score, setScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [hasWon2048, setHasWon2048] = useState(false);
  const [keepPlayingAfterWin, setKeepPlayingAfterWin] = useState(false);
  const [rewardFeedback, setRewardFeedback] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const resetGame = useCallback(() => {
    setBoard(createInitialBoard());
    setPreviousState(null);
    setScore(0);
    setIsGameOver(false);
    setHasWon2048(false);
    setKeepPlayingAfterWin(false);
    setRewardFeedback(null);
  }, []);

  const performMove = useCallback(
    (direction: Direction2048) => {
      if (isGameOver) return;
      const result = moveBoard(board, direction);
      if (!result.moved) return;

      setPreviousState({ board: cloneBoard(board), score });

      const spawned = spawnRandomTile(result.board);
      const nextBoard = spawned.board;
      const nextScore = score + result.gained;

      setBoard(nextBoard);
      setScore(nextScore);

      if (nextScore > bestScore) {
        onBestScoreChange(nextScore);
      }

      if (soundEnabled) {
        playGameTone(result.gained > 0 ? 580 : 390, 0.06, 'sine', 0.04);
      }

      if (!hasWon2048 && getHighestTile(nextBoard) >= 2048) {
        setHasWon2048(true);
        if (soundEnabled) playVictoryChord();
      }

      if (!hasValidMoves(nextBoard)) {
        setIsGameOver(true);
        if (soundEnabled) playGameTone(210, 0.2, 'sawtooth', 0.045);
        onGameLost();
      }
    },
    [
      bestScore,
      board,
      hasWon2048,
      isGameOver,
      onBestScoreChange,
      onGameLost,
      score,
      soundEnabled,
    ]
  );

  const handleUndo = () => {
    if (!previousState || isGameOver) return;
    setBoard(previousState.board);
    setScore(previousState.score);
    setPreviousState(null);
    setRewardFeedback(null);
  };

  const handleWatchRewardedExtraMove = () => {
    onRequestRewardedExtraMove(() => {
      if (previousState) {
        setBoard(previousState.board);
        setScore(previousState.score);
        setPreviousState(null);
        setIsGameOver(false);
      } else {
        // Clear the smallest non-zero tile so the player always gains at least 1 valid move
        const next = cloneBoard(board);
        let minVal = Infinity;
        let target: { r: number; c: number } | null = null;
        for (let r = 0; r < next.length; r += 1) {
          for (let c = 0; c < next[r].length; c += 1) {
            if (next[r][c] > 0 && next[r][c] < minVal) {
              minVal = next[r][c];
              target = { r, c };
            }
          }
        }
        if (target) {
          next[target.r][target.c] = 0;
        }
        setBoard(next);
        setIsGameOver(false);
      }
      setRewardFeedback(t.games.game2048.rewardGrantedNotice);
      if (soundEnabled) playVictoryChord();
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      const keyMap: Record<string, Direction2048> = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right',
        w: 'up',
        W: 'up',
        s: 'down',
        S: 'down',
        a: 'left',
        A: 'left',
        d: 'right',
        D: 'right',
      };
      const dir = keyMap[e.key];
      if (dir) {
        e.preventDefault();
        performMove(dir);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [performMove]);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) {
      performMove(dx > 0 ? 'right' : 'left');
    } else {
      performMove(dy > 0 ? 'down' : 'up');
    }
  };

  return (
    <section className="mx-auto max-w-xl" data-testid="game-2048-page">
      {/* Top Bar */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#CBE3DF] bg-white px-4 py-2 text-sm font-semibold text-[#064E3B] transition-colors hover:bg-[#ECFDF5]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t.games.backToHub}</span>
        </button>

        <div className="flex items-center gap-2">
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
            onClick={handleUndo}
            disabled={!previousState || isGameOver}
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#CBE3DF] bg-white px-3.5 py-2 text-sm font-semibold text-[#064E3B] transition-colors hover:bg-[#ECFDF5] disabled:cursor-not-allowed disabled:opacity-45"
          >
            <Undo2 className="h-4 w-4" aria-hidden="true" />
            <span>{t.games.game2048.undo}</span>
          </button>

          <button
            type="button"
            onClick={resetGame}
            className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#047857] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#064E3B]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t.games.restart}</span>
          </button>
        </div>
      </div>

      {/* Persistent Rotating Mini Ad Banner — always running while 2048 is open */}
      <div className="mb-4">
        <MiniAdBanner language={language} />
      </div>

      {/* Title & Scoreboard */}
      <div className="mb-3 flex items-end justify-between gap-4 rounded-2xl border border-[#047857]/12 bg-white px-4 py-3 shadow-xs">
        <div>
          <p className="text-xs font-semibold text-[#0E7490]">
            {t.games.game2048.subtitle}
          </p>
          <h1 className="font-display text-2xl font-extrabold tracking-tight text-[#0B2A26]">
            2048
          </h1>
        </div>

        <div className="flex items-center gap-4 tabular-nums">
          <div className="text-right">
            <span className="text-xs font-medium text-[#456863]">
              {t.games.game2048.score}
            </span>
            <p
              data-testid="score-2048"
              className="font-display text-xl font-extrabold text-[#064E3B]"
            >
              {score}
            </p>
          </div>
          <span className="h-8 w-px bg-[#047857]/15" aria-hidden="true" />
          <div className="text-right">
            <span className="text-xs font-medium text-[#456863]">
              {t.games.game2048.best}
            </span>
            <p className="font-display text-xl font-extrabold text-[#0E7490]">
              {Math.max(bestScore, score)}
            </p>
          </div>
        </div>
      </div>

      {/* 4x4 Interactive Board */}
      <div className="relative mx-auto max-w-[400px]">
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          data-testid="board-2048"
          className="grid touch-none select-none grid-cols-4 gap-2 rounded-3xl border border-[#047857]/15 bg-[#C8E6E0] p-2.5 shadow-sm sm:gap-2.5 sm:p-3"
        >
          {board.flatMap((row, rIdx) =>
            row.map((value, cIdx) => {
              const style = getTileStyle(value);
              return (
                <div
                  key={`${rIdx}-${cIdx}`}
                  className={`flex aspect-square flex-col items-center justify-center rounded-2xl transition-transform duration-150 ${style.bg} ${style.text}`}
                >
                  {value > 0 && (
                    <>
                      <span
                        className={`font-display font-extrabold tabular-nums leading-none ${
                          value >= 1024
                            ? 'text-xl sm:text-2xl'
                            : value >= 128
                              ? 'text-2xl sm:text-3xl'
                              : 'text-3xl sm:text-4xl'
                        }`}
                      >
                        {value}
                      </span>
                      <span className="mt-1 text-[10px] font-semibold opacity-80">
                        {style.label}
                      </span>
                    </>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Victory Overlay (2048 reached) */}
        {hasWon2048 && !keepPlayingAfterWin && !isGameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-[#064E3B]/88 p-6 text-center text-white backdrop-blur-xs">
            <h2 className="font-display text-3xl font-extrabold">
              {t.games.game2048.winTitle}
            </h2>
            <p className="mt-2 max-w-xs text-sm text-[#D1FAE5]">
              {t.games.game2048.winBody}
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setKeepPlayingAfterWin(true)}
                className="min-h-[44px] rounded-xl bg-white px-5 py-2.5 text-sm font-bold text-[#064E3B] hover:bg-[#ECFDF5]"
              >
                {t.games.game2048.keepPlaying}
              </button>
              <button
                type="button"
                onClick={resetGame}
                className="min-h-[44px] rounded-xl border border-white/35 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                {t.games.restart}
              </button>
            </div>
          </div>
        )}

        {/* Game Over Overlay */}
        {isGameOver && (
          <div
            data-testid="game-2048-over"
            className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-[#041C18]/88 p-6 text-center text-white backdrop-blur-xs"
          >
            <h2 className="font-display text-3xl font-extrabold">
              {t.games.game2048.gameOverTitle}
            </h2>
            <p className="mt-2 text-sm text-[#CCFBF1] tabular-nums">
              {t.games.game2048.gameOverScore(score)}
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={handleWatchRewardedExtraMove}
                data-testid="game-2048-revive-btn"
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0EA5E9] px-5 py-2.5 text-sm font-bold text-[#042F2E] hover:bg-[#38BDF8]"
              >
                <Gift className="h-4 w-4" aria-hidden="true" />
                <span>{t.games.game2048.rewardExtraMoveBtn}</span>
              </button>
              <button
                type="button"
                onClick={resetGame}
                className="min-h-[44px] rounded-xl bg-[#10B981] px-6 py-2.5 text-sm font-bold text-[#042F2E] hover:bg-[#34D399]"
              >
                {t.games.tryAgain}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Rewarded extra move feedback or optional boost */}
      <div className="mt-3 flex flex-col items-center gap-2">
        {rewardFeedback && (
          <p
            role="status"
            data-testid="game-2048-reward-notice"
            className="text-xs font-semibold text-[#047857]"
          >
            {rewardFeedback}
          </p>
        )}

        <button
          type="button"
          onClick={handleWatchRewardedExtraMove}
          data-testid="game-2048-reward-btn"
          className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#0E7490]/30 bg-[#ECFEFF] px-4 py-1.5 text-xs font-bold text-[#0C4A6E] transition-colors hover:bg-[#CFFAFE]"
        >
          <Gift className="h-3.5 w-3.5 text-[#0E7490]" aria-hidden="true" />
          <span>{t.games.game2048.rewardExtraMoveBtn}</span>
        </button>

        <p className="text-center text-xs text-[#456863]">
          {t.games.game2048.controlsHint}
        </p>
        <div className="grid grid-cols-3 gap-2">
          <div />
          <button
            type="button"
            onClick={() => performMove('up')}
            aria-label={t.games.game2048.moveUp}
            className="flex h-11 w-14 items-center justify-center rounded-xl border border-[#CBE3DF] bg-white text-[#064E3B] hover:bg-[#ECFDF5] active:scale-95"
          >
            <ArrowUp className="h-5 w-5" />
          </button>
          <div />
          <button
            type="button"
            onClick={() => performMove('left')}
            aria-label={t.games.game2048.moveLeft}
            className="flex h-11 w-14 items-center justify-center rounded-xl border border-[#CBE3DF] bg-white text-[#064E3B] hover:bg-[#ECFDF5] active:scale-95"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => performMove('down')}
            aria-label={t.games.game2048.moveDown}
            className="flex h-11 w-14 items-center justify-center rounded-xl border border-[#CBE3DF] bg-white text-[#064E3B] hover:bg-[#ECFDF5] active:scale-95"
          >
            <ArrowDown className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => performMove('right')}
            aria-label={t.games.game2048.moveRight}
            className="flex h-11 w-14 items-center justify-center rounded-xl border border-[#CBE3DF] bg-white text-[#064E3B] hover:bg-[#ECFDF5] active:scale-95"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
};

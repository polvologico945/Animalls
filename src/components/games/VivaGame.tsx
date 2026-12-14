import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  RotateCcw,
  Share2,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { Language } from '../../types';
import { TRANSLATIONS } from '../../i18n/translations';
import {
  buildVivaShareText,
  evaluateVivaResult,
  VIVA_CHALLENGES,
  type VivaChoice,
} from '../../utils/vivaLogic';
import { playGameTone, playVictoryChord } from '../../utils/soundFx';

interface VivaGameProps {
  language: Language;
  bestSeeds: number;
  onBestSeedsChange: (seeds: number) => void;
  onBack: () => void;
}

type VivaScreen = 'intro' | 'play' | 'feedback' | 'result';

export const VivaGame: React.FC<VivaGameProps> = ({
  language,
  bestSeeds,
  onBestSeedsChange,
  onBack,
}) => {
  const t = TRANSLATIONS[language];
  const [screen, setScreen] = useState<VivaScreen>('intro');
  const [roundIdx, setRoundIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [impact, setImpact] = useState<[number, number, number]>([0, 0, 0]);
  const [lastChoice, setLastChoice] = useState<VivaChoice | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [shareNote, setShareNote] = useState<string | null>(null);

  const challenge = VIVA_CHALLENGES[roundIdx];
  const isLastRound = roundIdx === VIVA_CHALLENGES.length - 1;
  const result = evaluateVivaResult(score, impact);

  const handleStart = () => {
    setRoundIdx(0);
    setScore(0);
    setImpact([0, 0, 0]);
    setLastChoice(null);
    setShareNote(null);
    setScreen('play');
    if (soundEnabled) playGameTone(500, 0.1, 'sine', 0.055);
  };

  const handleChoose = (choice: VivaChoice) => {
    const nextImpact: [number, number, number] = [
      impact[0] + choice.impact[0],
      impact[1] + choice.impact[1],
      impact[2] + choice.impact[2],
    ];
    const gained = choice.impact[0] + choice.impact[1] + choice.impact[2];
    const nextScore = score + gained;

    setImpact(nextImpact);
    setScore(nextScore);
    setLastChoice(choice);

    if (soundEnabled) {
      playGameTone(choice.best ? 640 : 350, choice.best ? 0.13 : 0.09, 'sine', 0.06);
    }
    setScreen('feedback');
  };

  const handleContinue = () => {
    if (isLastRound) {
      if (score > bestSeeds) {
        onBestSeedsChange(score);
      }
      setScreen('result');
      if (soundEnabled) playVictoryChord();
      return;
    }
    setRoundIdx((prev) => prev + 1);
    setScreen('play');
  };

  const handleShare = async () => {
    const text = buildVivaShareText(score, language);
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Viva — O jogo do amanhã',
          text,
          url: window.location.href,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
      }
      setShareNote(t.games.viva.shareSuccess);
      if (soundEnabled) playGameTone(720, 0.12, 'triangle', 0.055);
    } catch {
      setShareNote(t.games.viva.shareFallback);
    }
  };

  // Visual tree growth level (0..4) reflecting completed missions
  const growthLevel =
    screen === 'result' ? 4 : Math.min(roundIdx + (screen === 'feedback' ? 1 : 0), 4);

  return (
    <section className="mx-auto max-w-2xl" data-testid="viva-game-page">
      {/* Top Bar */}
      <div className="mb-4 flex items-center justify-between gap-3">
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

          {screen !== 'intro' && (
            <button
              type="button"
              onClick={() => setScreen('intro')}
              className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#CBE3DF] bg-white px-3.5 py-2 text-sm font-semibold text-[#064E3B] hover:bg-[#ECFDF5]"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>{t.games.restart}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Viva Card — warm editorial sustainability palette harmonizing with Animalls */}
      <div className="overflow-hidden rounded-3xl border border-[#163E35]/15 bg-[#FCFDFB] shadow-sm">
        {/* Viva Brand Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[#163E35]/10 bg-[#163E35] px-5 py-3.5 text-white">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#4E996E] font-display text-base font-extrabold text-white">
              v
            </span>
            <span className="font-display text-lg font-bold tracking-tight">viva</span>
          </div>
          <p className="text-xs font-medium text-[#CBE7DA]">{t.games.viva.eyebrow}</p>
        </div>

        {/* INTRO SCREEN */}
        {screen === 'intro' && (
          <div className="grid grid-cols-1 items-center gap-6 p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <p className="text-xs font-semibold text-[#0E7490]">
                {t.games.viva.kicker}
              </p>
              <h1 className="mt-1.5 font-display text-3xl font-extrabold leading-tight text-[#163E35]">
                {t.games.viva.introTitle}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-[#3F5E57]">
                {t.games.viva.introBody}
              </p>

              <button
                type="button"
                onClick={handleStart}
                data-testid="viva-start-btn"
                className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#163E35] px-6 py-3 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#047857]"
              >
                <span>{t.games.viva.startButton}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <p className="mt-3 text-xs text-[#5E7C75]">{t.games.viva.tinyCopy}</p>
            </div>

            {/* Illustrated City & Tree SVG Scene */}
            <div
              aria-hidden="true"
              className="relative flex aspect-[4/3] items-end justify-center overflow-hidden rounded-3xl bg-gradient-to-b from-[#E0F5F2] via-[#ECFAF5] to-[#D1FAE5] p-4"
            >
              <svg viewBox="0 0 280 200" className="h-full w-full">
                <circle cx="222" cy="44" r="24" fill="#FBBF24" opacity="0.9" />
                <ellipse cx="78" cy="44" rx="28" ry="11" fill="#FFFFFF" opacity="0.88" />
                <ellipse cx="145" cy="34" rx="22" ry="9" fill="#FFFFFF" opacity="0.78" />
                <path d="M0 150 Q75 110 150 142 T280 136 L280 200 L0 200 Z" fill="#86CFA8" />
                <path d="M0 165 Q110 138 205 162 T280 156 L280 200 L0 200 Z" fill="#4E996E" />
                {/* Eco House */}
                <rect x="44" y="118" width="44" height="36" rx="4" fill="#FFFDF7" />
                <polygon points="38,120 66,95 94,120" fill="#E68154" />
                <rect x="60" y="135" width="12" height="19" rx="2" fill="#163E35" />
                {/* Big flourishing tree */}
                <rect x="172" y="114" width="12" height="44" rx="4" fill="#7C5338" />
                <circle cx="178" cy="96" r="28" fill="#163E35" />
                <circle cx="158" cy="106" r="18" fill="#2E7D5B" />
                <circle cx="198" cy="108" r="18" fill="#4E996E" />
                <circle cx="170" cy="86" r="5" fill="#FBBF24" />
                <circle cx="190" cy="100" r="4.5" fill="#F97316" />
              </svg>
            </div>
          </div>
        )}

        {/* PLAY SCREEN */}
        {screen === 'play' && (
          <div className="p-5 sm:p-7">
            {/* Progress Header */}
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#3F5E57] tabular-nums">
                <span>{t.games.viva.missionLabel(roundIdx + 1)}</span>
                <span>
                  {roundIdx + 1} / {VIVA_CHALLENGES.length}
                </span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#E3F1EC]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#047857] to-[#0E7490] transition-all duration-300"
                  style={{
                    width: `${((roundIdx + 1) / VIVA_CHALLENGES.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Dynamic Growing City Stage */}
            <div
              aria-hidden="true"
              className="mb-5 overflow-hidden rounded-2xl bg-gradient-to-b from-[#E0F5F2] to-[#D1FAE5] px-4 pt-3"
            >
              <svg viewBox="0 0 360 110" className="h-24 w-full">
                <circle cx="310" cy="24" r="14" fill="#FBBF24" />
                <rect x="30" y="56" width="26" height="42" rx="3" fill="#B5DCD0" />
                <rect x="64" y="42" width="32" height="56" rx="3" fill="#95CBB9" />
                <rect x="104" y="60" width="24" height="38" rx="3" fill="#B5DCD0" />
                <path d="M0 94 Q180 78 360 94 L360 110 L0 110 Z" fill="#4E996E" />
                {/* Tree grows taller & lusher with each mission */}
                <rect x="215" y={84 - growthLevel * 8} width="8" height={16 + growthLevel * 8} rx="3" fill="#7C5338" />
                <circle
                  cx="219"
                  cy={78 - growthLevel * 8}
                  r={10 + growthLevel * 5}
                  fill="#163E35"
                />
                {growthLevel >= 2 && (
                  <circle cx="204" cy={82 - growthLevel * 6} r={11} fill="#2E7D5B" />
                )}
                {growthLevel >= 3 && (
                  <circle cx="235" cy={82 - growthLevel * 6} r={11} fill="#4E996E" />
                )}
                {growthLevel >= 4 && (
                  <>
                    <circle cx="214" cy="44" r="3.5" fill="#FBBF24" />
                    <circle cx="228" cy="54" r="3.5" fill="#F97316" />
                  </>
                )}
              </svg>
            </div>

            {/* Mission Prompt */}
            <div className="mb-5">
              <div className="flex items-start gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#ECFDF5] text-xl text-[#047857]">
                  {challenge.icon}
                </span>
                <div>
                  <p className="text-xs font-bold tracking-wide text-[#0E7490]">
                    {challenge.category[language]}
                  </p>
                  <h2 className="mt-0.5 font-display text-xl font-bold text-[#0B2A26]">
                    {challenge.title[language]}
                  </h2>
                </div>
              </div>
              <p className="mt-3 text-sm text-[#3F5E57]">{challenge.text[language]}</p>
            </div>

            {/* Choices */}
            <div className="space-y-2.5" role="group" aria-label={t.games.viva.chooseAction}>
              {challenge.choices.map((choice, idx) => (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => handleChoose(choice)}
                  className="group flex min-h-[56px] w-full items-center gap-3 rounded-2xl border border-[#163E35]/15 bg-white px-4 py-3 text-left transition-all hover:border-[#047857] hover:bg-[#F4FBF9] active:scale-[0.99]"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl font-display text-xs font-extrabold text-white"
                    style={{ backgroundColor: choice.color }}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1 text-sm font-semibold text-[#0B2A26]">
                    {choice.label[language]}
                  </span>
                </button>
              ))}
            </div>

            {/* Live Impact Meters (unboxed clean metadata) */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#163E35]/10 pt-4 text-xs text-[#3F5E57] tabular-nums">
              <span className="font-semibold text-[#163E35]">
                {t.games.viva.yourCare}
              </span>
              <div className="flex items-center gap-4">
                <span>
                  <strong className="text-[#047857]">{impact[0]}</strong>{' '}
                  {t.games.viva.planet}
                </span>
                <span>
                  <strong className="text-[#E68154]">{impact[1]}</strong>{' '}
                  {t.games.viva.people}
                </span>
                <span>
                  <strong className="text-[#0E7490]">{impact[2]}</strong>{' '}
                  {t.games.viva.resources}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* FEEDBACK SCREEN */}
        {screen === 'feedback' && lastChoice && (
          <div className="flex flex-col items-center px-6 py-10 text-center">
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-3xl text-2xl font-bold ${
                lastChoice.best
                  ? 'bg-[#ECFDF5] text-[#047857] ring-2 ring-[#047857]/25'
                  : 'bg-[#FEF3C7] text-[#B45309] ring-2 ring-[#D97706]/25'
              }`}
            >
              {lastChoice.best ? '✦' : '⌁'}
            </div>

            <p className="mt-4 text-xs font-bold tracking-wide text-[#0E7490]">
              {lastChoice.best
                ? t.games.viva.bestKicker
                : t.games.viva.learnKicker}
            </p>
            <h2 className="mt-1 font-display text-2xl font-extrabold text-[#163E35]">
              {lastChoice.message[language]}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#3F5E57]">
              {lastChoice.detail[language]}
            </p>

            <button
              type="button"
              onClick={handleContinue}
              data-testid="viva-continue-btn"
              className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-2xl bg-[#163E35] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#047857]"
            >
              <span>
                {isLastRound
                  ? t.games.viva.seeMyCity
                  : t.games.viva.nextMission}
              </span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* RESULT SCREEN */}
        {screen === 'result' && (
          <div
            data-testid="viva-result-screen"
            className="flex flex-col items-center px-6 py-10 text-center"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#ECFDF5] text-[#047857] ring-2 ring-[#047857]/25">
              <Sparkles className="h-8 w-8" aria-hidden="true" />
            </div>

            <p className="mt-4 text-xs font-bold tracking-wide text-[#0E7490]">
              {t.games.viva.missionComplete}
            </p>
            <h2 className="mt-1 font-display text-3xl font-extrabold text-[#163E35]">
              {result.guardian[language]}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#3F5E57]">
              {result.description[language]}
            </p>

            <div className="mt-6 flex items-baseline gap-2 rounded-2xl border border-[#047857]/15 bg-[#F4FBF9] px-6 py-3.5 tabular-nums">
              <strong className="font-display text-3xl font-extrabold text-[#047857]">
                {result.score}
              </strong>
              <span className="text-sm font-medium text-[#3F5E57]">
                {t.games.viva.seedsOfTomorrow}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-4 text-xs text-[#3F5E57] tabular-nums">
              <span>
                <strong>{impact[0]}</strong> {t.games.viva.planet}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <strong>{impact[1]}</strong> {t.games.viva.people}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                <strong>{impact[2]}</strong> {t.games.viva.resources}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleShare}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#163E35] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#047857]"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>{t.games.viva.shareButton}</span>
              </button>

              <button
                type="button"
                onClick={handleStart}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#CBE3DF] bg-white px-5 py-2.5 text-sm font-semibold text-[#163E35] hover:bg-[#ECFDF5]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>{t.games.viva.playAgain}</span>
              </button>
            </div>

            {shareNote && (
              <p className="mt-3 text-xs font-medium text-[#047857]">{shareNote}</p>
            )}
          </div>
        )}

        {/* Quiet Viva Footer */}
        <div className="border-t border-[#163E35]/10 bg-[#F4FBF9] px-5 py-3 text-center text-xs text-[#456863]">
          <span>VIVA · {t.games.viva.footerTagline}</span>
        </div>
      </div>
    </section>
  );
};

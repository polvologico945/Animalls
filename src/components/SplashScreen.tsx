import React, { useEffect, useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import type { Language } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { MASCOT_MONKEY_IMAGE } from '../utils/mediaAssets';

interface SplashScreenProps {
  language: Language;
  hasProfile: boolean;
  onLanguageChange: (lang: Language) => void;
  onContinue: () => void;
}

const LANG_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'pt-BR', label: 'Português' },
  { code: 'en', label: 'English' },
  { code: 'es', label: 'Español' },
];

export const SplashScreen: React.FC<SplashScreenProps> = ({
  language,
  hasProfile,
  onLanguageChange,
  onContinue,
}) => {
  const t = TRANSLATIONS[language];
  const [progress, setProgress] = useState(18);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setProgress(64), 220);
    const t2 = window.setTimeout(() => {
      setProgress(100);
      setReady(true);
    }, 620);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <div className="relative flex min-h-dvh flex-col justify-between overflow-hidden bg-gradient-to-b from-[#064E3B] via-[#047857] to-[#0C4A6E] px-5 py-6 text-white sm:px-8">
      {/* Subtle organic rainforest-to-ocean atmospheric layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#10B981]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-96 w-96 rounded-full bg-[#0284C7]/25 blur-3xl"
      />

      {/* Top quick language switcher */}
      <header className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm font-semibold tracking-tight text-white/95">
          <Compass className="h-5 w-5 text-[#A7F3D0]" aria-hidden="true" />
          <span className="font-display text-lg">Animalls</span>
        </div>

        <nav aria-label="Idioma / Language" className="flex items-center gap-1 rounded-xl bg-white/12 p-1 backdrop-blur-xs">
          {LANG_OPTIONS.map((opt) => {
            const active = language === opt.code;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => onLanguageChange(opt.code)}
                className={`min-h-[36px] whitespace-nowrap shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-white text-[#064E3B]'
                    : 'text-white/90 hover:bg-white/10'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Center focal anchor: Monkey mascot + title + loading progress + primary CTA */}
      <main className="relative z-10 mx-auto my-auto flex w-full max-w-2xl flex-col items-center py-8 text-center">
        <div className="animate-float-slow relative mb-7">
          <div className="h-44 w-44 overflow-hidden rounded-[2rem] bg-[#F4FBF9] p-2 shadow-2xl ring-4 ring-white/25 sm:h-52 sm:w-52">
            <img
              src={MASCOT_MONKEY_IMAGE}
              alt="Mascote macaquinho explorador do Animalls"
              referrerPolicy="no-referrer"
              className="h-full w-full rounded-[1.5rem] object-cover"
            />
          </div>
        </div>

        <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
          {t.appName}
        </h1>
        <p className="mt-3 max-w-lg text-base leading-relaxed text-[#E0F2FE] sm:text-lg">
          {t.splash.subtitle}
        </p>

        {/* Loading bar */}
        <div className="mt-8 w-full max-w-xs">
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#6EE7B7] to-[#7DD3FC] transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-2.5 text-xs font-medium text-[#D1FAE5]">
            {ready ? t.splash.ready : t.splash.loading}
          </p>
        </div>

        <div className="mt-8 w-full max-w-xs">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-white px-6 py-3.5 text-base font-bold text-[#064E3B] shadow-lg transition-transform duration-150 hover:bg-[#ECFDF5] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>{hasProfile ? t.splash.continueButton : t.splash.startButton}</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </main>

      {/* Quiet footer with developer credit */}
      <footer className="relative z-10 mx-auto w-full max-w-5xl text-center text-xs text-white/75">
        <span>{t.splash.madeByPrefix} </span>
        <strong className="font-semibold text-white">Carla Evelyn</strong>
      </footer>
    </div>
  );
};

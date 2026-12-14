import React, { useEffect, useState } from 'react';
import { ExternalLink, ShieldCheck, X } from 'lucide-react';
import type { Language } from '../../types';
import {
  AD_RULES,
  type AdCreative,
  type InterstitialTriggerReason,
} from '../../utils/adManager';
import { TRANSLATIONS } from '../../i18n/translations';

interface InterstitialAdModalProps {
  creative: AdCreative;
  reason: InterstitialTriggerReason;
  language: Language;
  onClose: () => void;
}

export const InterstitialAdModal: React.FC<InterstitialAdModalProps> = ({
  creative,
  reason,
  language,
  onClose,
}) => {
  const t = TRANSLATIONS[language];
  const [secondsLeft, setSecondsLeft] = useState<number>(
    AD_RULES.INTERSTITIAL_COUNTDOWN_SECONDS
  );
  const [ctaClicked, setCtaClicked] = useState(false);

  const canClose = secondsLeft <= 0;

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && canClose) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [canClose, onClose]);

  const reasonText = t.ads.reasons[reason];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.ads.adLabel}
      data-testid="interstitial-ad-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041C18]/75 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl">
        {/* Top disclosure & countdown bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[#047857]/12 bg-[#F4FBF9] px-5 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2C4E49]">
            <span className="rounded bg-[#064E3B] px-1.5 py-0.5 text-[11px] font-bold tracking-wide text-white">
              {t.ads.adBadge}
            </span>
            <span className="truncate">{creative.advertiser}</span>
          </div>

          <button
            type="button"
            disabled={!canClose}
            onClick={onClose}
            aria-label={t.ads.closeAd}
            className={`inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
              canClose
                ? 'bg-[#047857] text-white hover:bg-[#064E3B]'
                : 'cursor-not-allowed bg-[#E2EFEA] text-[#456863] tabular-nums'
            }`}
          >
            {canClose ? (
              <>
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.ads.closeAd}</span>
              </>
            ) : (
              <span>{t.ads.closeIn(secondsLeft)}</span>
            )}
          </button>
        </div>

        {/* Sponsored creative body */}
        <div
          className="px-6 py-7 text-white"
          style={{
            background: `linear-gradient(135deg, ${creative.accentFrom} 0%, ${creative.accentTo} 100%)`,
          }}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/18 font-display text-lg font-extrabold tracking-tight text-white ring-1 ring-white/25">
              {creative.badgeCode}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-white/80">
                {creative.category[language]} · {creative.advertiser}
              </p>
              <h2 className="mt-0.5 font-display text-xl font-bold leading-snug text-white">
                {creative.headline[language]}
              </h2>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-white/92">
            {creative.body[language]}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCtaClicked(true)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-[#064E3B] shadow-sm transition-transform hover:bg-[#ECFDF5] active:scale-[0.98]"
            >
              <span>{creative.cta[language]}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {ctaClicked && (
            <p className="mt-3 text-center text-xs text-white/90">
              {t.ads.demoSlotNotice}
            </p>
          )}
        </div>

        {/* Google Play Families Policy G-rated footer note */}
        <div className="flex items-center justify-between gap-2 bg-white px-5 py-3 text-[11px] text-[#456863]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#047857]" aria-hidden="true" />
            <span>{t.ads.familiesRatingBadge}</span>
          </span>
          <span className="truncate text-right text-[#6B8B86]">{reasonText}</span>
        </div>
      </div>
    </div>
  );
};

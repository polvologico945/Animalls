import React, { useEffect, useState } from 'react';
import { Gift, ShieldCheck, X } from 'lucide-react';
import type { Language } from '../../types';
import {
  AD_RULES,
  type AdCreative,
  type RewardedAdGrantType,
} from '../../utils/adManager';
import { TRANSLATIONS } from '../../i18n/translations';

interface RewardedAdModalProps {
  creative: AdCreative;
  rewardType: RewardedAdGrantType;
  language: Language;
  onClaimReward: () => void;
  onCancel: () => void;
}

/**
 * Optional Rewarded Ad modal matching Google Play AdMob UX:
 * - Clearly states the reward before claiming (+2 chances in Memory, or 1 extra move / undo in 2048).
 * - Requires watching the short 5-second countdown before "Resgatar recompensa" activates.
 * - Allows canceling early without granting the reward.
 * - Enforces Google Play Families Policy (G / Livre, non-personalized).
 */
export const RewardedAdModal: React.FC<RewardedAdModalProps> = ({
  creative,
  rewardType,
  language,
  onClaimReward,
  onCancel,
}) => {
  const t = TRANSLATIONS[language];
  const totalSeconds = AD_RULES.REWARDED_COUNTDOWN_SECONDS;
  const [secondsLeft, setSecondsLeft] = useState<number>(totalSeconds);

  const rewardReady = secondsLeft <= 0;
  const progressPct = Math.min(100, ((totalSeconds - secondsLeft) / totalSeconds) * 100);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [secondsLeft]);

  const rewardTitle =
    rewardType === 'memory_extra_chances'
      ? t.ads.rewarded.memoryGrantLabel
      : t.ads.rewarded.game2048GrantLabel;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.ads.rewarded.dialogTitle}
      data-testid="rewarded-ad-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#041C18]/78 p-4 backdrop-blur-sm"
    >
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 border-b border-[#047857]/12 bg-[#F4FBF9] px-5 py-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#2C4E49]">
            <span className="rounded bg-[#047857] px-1.5 py-0.5 text-[11px] font-bold tracking-wide text-white">
              {t.ads.rewarded.badge}
            </span>
            <span className="truncate">{creative.advertiser}</span>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label={t.ads.rewarded.cancelEarly}
            className="inline-flex min-h-[36px] items-center gap-1 whitespace-nowrap shrink-0 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-[#456863] transition-colors hover:bg-[#E7F5F2] hover:text-[#0B2A26]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.ads.rewarded.cancelShort}</span>
          </button>
        </div>

        {/* Reward progress strip */}
        <div className="bg-[#ECFDF5] px-5 py-2.5">
          <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#064E3B] tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <Gift className="h-3.5 w-3.5 shrink-0 text-[#047857]" aria-hidden="true" />
              <span>{rewardTitle}</span>
            </span>
            <span>
              {rewardReady
                ? t.ads.rewarded.readyLabel
                : t.ads.rewarded.secondsRemaining(secondsLeft)}
            </span>
          </div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-[#D1FAE5]">
            <div
              className="h-full rounded-full bg-[#047857] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>

        {/* Sponsored body */}
        <div
          className="px-6 py-6 text-white"
          style={{
            background: `linear-gradient(135deg, ${creative.accentFrom} 0%, ${creative.accentTo} 100%)`,
          }}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/18 font-display text-lg font-extrabold text-white ring-1 ring-white/25">
              {creative.badgeCode}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-white/85">
                {creative.category[language]} · {creative.advertiser}
              </p>
              <h2 className="mt-0.5 font-display text-xl font-bold leading-snug text-white">
                {creative.headline[language]}
              </h2>
            </div>
          </div>

          <p className="mt-3.5 text-sm leading-relaxed text-white/92">
            {creative.body[language]}
          </p>

          <button
            type="button"
            disabled={!rewardReady}
            onClick={onClaimReward}
            data-testid="claim-reward-btn"
            className={`mt-6 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold transition-all ${
              rewardReady
                ? 'bg-white text-[#064E3B] shadow-sm hover:bg-[#ECFDF5] active:scale-[0.99]'
                : 'cursor-not-allowed bg-white/25 text-white/85 tabular-nums'
            }`}
          >
            <Gift className="h-4 w-4" aria-hidden="true" />
            <span>
              {rewardReady
                ? t.ads.rewarded.claimButton(rewardTitle)
                : t.ads.rewarded.waitingButton(secondsLeft)}
            </span>
          </button>
        </div>

        {/* Google Play Families G-rated footer */}
        <div className="flex items-center justify-between gap-2 bg-white px-5 py-3 text-[11px] text-[#456863]">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#047857]" aria-hidden="true" />
            <span>{t.ads.familiesRatingBadge}</span>
          </span>
          <span className="text-right text-[#6B8B86]">{t.ads.rewarded.optionalNote}</span>
        </div>
      </div>
    </div>
  );
};

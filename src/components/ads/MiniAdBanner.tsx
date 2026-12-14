import React, { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import type { Language } from '../../types';
import {
  AD_RULES,
  MINI_BANNER_ADS,
  pickNextAdCreative,
} from '../../utils/adManager';
import { TRANSLATIONS } from '../../i18n/translations';

interface MiniAdBannerProps {
  language: Language;
}

/**
 * Always-on rotating mini ad banner displayed inside 2048.
 * Continuously cycles advertisers while keeping a compact ~58px footprint so the game board remains unobstructed.
 */
export const MiniAdBanner: React.FC<MiniAdBannerProps> = ({ language }) => {
  const t = TRANSLATIONS[language];
  const [adIndex, setAdIndex] = useState(0);
  const [visitedId, setVisitedId] = useState<string | null>(null);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setAdIndex((prev) => (prev + 1) % MINI_BANNER_ADS.length);
      setVisitedId(null);
    }, AD_RULES.MINI_BANNER_ROTATION_MS);
    return () => window.clearInterval(interval);
  }, []);

  const creative = pickNextAdCreative(MINI_BANNER_ADS, adIndex);

  return (
    <aside
      aria-label={t.ads.miniBannerLabel}
      data-testid="mini-ad-banner"
      className="w-full overflow-hidden rounded-2xl border border-[#047857]/18 bg-white shadow-xs"
    >
      <div className="flex items-center gap-3 px-3.5 py-2.5">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display text-xs font-extrabold text-white"
          style={{
            background: `linear-gradient(135deg, ${creative.accentFrom} 0%, ${creative.accentTo} 100%)`,
          }}
        >
          {creative.badgeCode}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#456863]">
            <span className="rounded bg-[#064E3B] px-1.5 py-0.5 text-[10px] font-bold text-white">
              {t.ads.adBadge}
            </span>
            <span className="truncate font-semibold text-[#0B2A26]">
              {creative.advertiser}
            </span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{creative.category[language]}</span>
          </div>
          <p className="mt-0.5 truncate text-xs font-semibold text-[#0B2A26] sm:text-sm">
            {visitedId === creative.id
              ? t.ads.demoSlotNotice
              : creative.headline[language]}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setVisitedId(creative.id)}
          className="inline-flex min-h-[36px] shrink-0 items-center gap-1 whitespace-nowrap rounded-xl bg-[#ECFDF5] px-3 py-1.5 text-xs font-bold text-[#064E3B] transition-colors hover:bg-[#D1FAE5]"
        >
          <span>{creative.cta[language]}</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
};

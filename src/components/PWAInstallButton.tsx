import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import type { TranslationStrings } from '../i18n/translations';

interface PWAInstallButtonProps {
  t: TranslationStrings;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ t }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl bg-[#047857] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#064E3B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>{t.main.installApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap shrink-0 rounded-xl border border-[#0E7490]/30 bg-white px-4 py-2 text-sm font-semibold text-[#0C4A6E] transition-colors hover:bg-[#ECFEFF]"
        >
          <Share className="h-4 w-4" aria-hidden="true" />
          <span>{t.main.installIOS}</span>
        </button>

        {showIOSGuide && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.main.installIOS}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
          >
            <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-bold text-[#0B2A26]">{t.main.installIOS}</h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={t.about.closeButton}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#456863] hover:bg-[#E7F5F2]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#456863]">
                1. Toque no ícone <strong>Compartilhar / Share</strong> na barra do Safari.
                <br />
                2. Selecione <strong>Adicionar à Tela de Início / Add to Home Screen</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-5 min-h-[44px] w-full rounded-xl bg-[#047857] py-2.5 text-sm font-semibold text-white hover:bg-[#064E3B]"
              >
                {t.about.closeButton}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

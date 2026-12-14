import React, { useEffect } from 'react';
import { BookOpen, Edit3, ShieldCheck, User, X } from 'lucide-react';
import type { Language, UserProfile } from '../types';
import { TRANSLATIONS } from '../i18n/translations';
import { MASCOT_MONKEY_IMAGE } from '../utils/mediaAssets';
import { PWAInstallButton } from './PWAInstallButton';

interface AboutModalProps {
  language: Language;
  profile: UserProfile | null;
  onEditProfile: () => void;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({
  language,
  profile,
  onEditProfile,
  onClose,
}) => {
  const t = TRANSLATIONS[language];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
    >
      <div className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-6 shadow-2xl sm:rounded-3xl sm:p-8">
        <div className="flex items-center justify-between gap-4 border-b border-[#047857]/10 pb-4">
          <div className="flex items-center gap-3">
            <img
              src={MASCOT_MONKEY_IMAGE}
              alt="Animalls"
              referrerPolicy="no-referrer"
              className="h-11 w-11 rounded-xl object-cover ring-1 ring-[#047857]/15"
            />
            <h2 id="about-modal-title" className="font-display text-2xl font-bold text-[#0B2A26]">
              {t.about.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.about.closeButton}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-[#456863] hover:bg-[#E7F5F2]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {/* Mission */}
          <section>
            <h3 className="font-display text-base font-bold text-[#064E3B]">
              {t.about.missionHeading}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#2C4E49]">
              {t.about.missionBody}
            </p>
          </section>

          {/* Developer Credit (Carla Evelyn — no official contact) */}
          <section className="rounded-2xl border border-[#047857]/15 bg-[#F4FBF9] p-5">
            <p className="text-xs font-semibold text-[#0E7490]">{t.about.developerHeading}</p>
            <p className="mt-1 font-display text-xl font-bold text-[#0B2A26]">
              {t.about.developerName}
            </p>
            <p className="text-sm font-medium text-[#047857]">{t.about.developerRole}</p>
            <p className="mt-2 text-xs leading-relaxed text-[#456863]">
              {t.about.developerNote}
            </p>
          </section>

          {/* Sources */}
          <section className="flex items-start gap-3">
            <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#0E7490]" aria-hidden="true" />
            <div>
              <h3 className="font-display text-sm font-bold text-[#0B2A26]">
                {t.about.sourcesHeading}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#456863]">
                {t.about.sourcesBody}
              </p>
            </div>
          </section>

          {/* Google Play Families Policy */}
          <section className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#047857]" aria-hidden="true" />
            <div>
              <h3 className="font-display text-sm font-bold text-[#0B2A26]">
                {t.about.familiesPolicyHeading}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#456863]">
                {t.about.familiesPolicyBody}
              </p>
            </div>
          </section>

          {/* Explorer Profile Summary */}
          {profile && (
            <section className="border-t border-[#047857]/10 pt-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <User className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                  <h3 className="font-display text-sm font-bold text-[#0B2A26]">
                    {t.about.profileSectionHeading}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEditProfile();
                  }}
                  className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold text-[#047857] hover:bg-[#ECFDF5]"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.about.editProfileButton}</span>
                </button>
              </div>
              <p className="mt-2 text-xs text-[#456863]">
                {profile.name} · {profile.age} · {profile.country} ·{' '}
                {t.onboarding.genders[profile.gender]}
              </p>
            </section>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <PWAInstallButton t={t} />
            <button
              type="button"
              onClick={onClose}
              className="ml-auto min-h-[44px] rounded-xl bg-[#047857] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#064E3B]"
            >
              {t.about.closeButton}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

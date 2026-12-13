import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Globe } from 'lucide-react';
import type { GenderOption, Language, UserProfile } from '../types';
import { COUNTRIES_LIST, TRANSLATIONS } from '../i18n/translations';
import { validateProfileInput } from '../utils/catalogLogic';
import { MASCOT_MONKEY_IMAGE } from '../utils/mediaAssets';

interface OnboardingScreenProps {
  initialProfile: UserProfile | null;
  language: Language;
  isEditing?: boolean;
  onLanguageChange: (lang: Language) => void;
  onComplete: (profile: UserProfile) => void;
  onCancel?: () => void;
}

const LANGUAGES: Array<{ code: Language; label: string; native: string }> = [
  { code: 'pt-BR', label: 'Português Brasileiro', native: 'Brasil' },
  { code: 'en', label: 'English', native: 'International' },
  { code: 'es', label: 'Español', native: 'Hispanoamérica / España' },
];

const GENDERS: GenderOption[] = ['female', 'male', 'non_binary', 'prefer_not_to_say'];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  initialProfile,
  language,
  isEditing = false,
  onLanguageChange,
  onComplete,
  onCancel,
}) => {
  const t = TRANSLATIONS[language];
  const [name, setName] = useState(initialProfile?.name ?? '');
  const [age, setAge] = useState(initialProfile ? String(initialProfile.age) : '');
  const [country, setCountry] = useState(initialProfile?.country ?? 'Brasil');
  const [gender, setGender] = useState<GenderOption>(
    initialProfile?.gender ?? 'prefer_not_to_say'
  );
  const [errors, setErrors] = useState<{
    name?: boolean;
    age?: boolean;
    country?: boolean;
  }>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateProfileInput({ name, age, country });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    onComplete({
      name: name.trim(),
      age: Number(age),
      country: country.trim(),
      gender,
      language,
      completedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="min-h-dvh bg-[#F4FBF9] px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto grid w-full max-w-5xl items-stretch gap-8 lg:grid-cols-12">
        {/* Left welcome panel with monkey mascot */}
        <aside className="flex flex-col justify-between rounded-3xl bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#0E7490] p-6 text-white sm:p-8 lg:col-span-5">
          <div>
            {isEditing && onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="mb-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white/12 px-3.5 py-2 text-sm font-semibold text-white hover:bg-white/20"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>{t.main.backToList}</span>
              </button>
            )}

            <div className="flex items-center gap-4">
              <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl bg-[#F4FBF9] p-1 shadow-md">
                <img
                  src={MASCOT_MONKEY_IMAGE}
                  alt="Mascote Animalls"
                  referrerPolicy="no-referrer"
                  className="h-full w-full rounded-xl object-cover"
                />
              </div>
              <div>
                <span className="font-display text-2xl font-bold tracking-tight">Animalls</span>
                <p className="mt-0.5 text-sm text-[#D1FAE5]">{t.tagline}</p>
              </div>
            </div>

            <h1 className="mt-8 font-display text-3xl font-bold leading-tight sm:text-4xl">
              {t.onboarding.title}
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#E0F2FE] sm:text-base">
              {t.onboarding.subtitle}
            </p>
          </div>

          <div className="mt-8 border-t border-white/15 pt-5 text-xs text-[#CCFBF1]">
            <span>{t.splash.madeByPrefix} </span>
            <strong className="font-semibold text-white">Carla Evelyn</strong>
          </div>
        </aside>

        {/* Right interactive profile form */}
        <main className="rounded-3xl border border-[#047857]/12 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {/* Language selection */}
            <fieldset>
              <legend className="flex items-center gap-2 text-sm font-semibold text-[#0B2A26]">
                <Globe className="h-4 w-4 text-[#0E7490]" aria-hidden="true" />
                <span>{t.onboarding.languageLabel}</span>
              </legend>
              <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {LANGUAGES.map((lang) => {
                  const selected = language === lang.code;
                  return (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => onLanguageChange(lang.code)}
                      aria-pressed={selected}
                      className={`flex min-h-[52px] flex-col items-start justify-center rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        selected
                          ? 'border-[#047857] bg-[#ECFDF5] text-[#064E3B]'
                          : 'border-[#D5E9E5] bg-white text-[#456863] hover:border-[#0E7490]/40 hover:bg-[#F4FBF9]'
                      }`}
                    >
                      <span className="text-sm font-semibold">{lang.label}</span>
                      <span className="text-xs opacity-75">{lang.native}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Name & Age */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label
                  htmlFor="explorer-name"
                  className="block text-sm font-semibold text-[#0B2A26]"
                >
                  {t.onboarding.nameLabel}
                </label>
                <input
                  id="explorer-name"
                  name="name"
                  type="text"
                  autoComplete="given-name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: false }));
                  }}
                  placeholder={t.onboarding.namePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                  className={`mt-1.5 min-h-[48px] w-full rounded-xl border bg-[#F9FDFC] px-4 py-2.5 text-base text-[#0B2A26] placeholder:text-[#789691] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#047857] ${
                    errors.name ? 'border-rose-600' : 'border-[#CBE3DF]'
                  }`}
                />
                {errors.name && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                    {t.onboarding.validationName}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="explorer-age"
                  className="block text-sm font-semibold text-[#0B2A26]"
                >
                  {t.onboarding.ageLabel}
                </label>
                <input
                  id="explorer-age"
                  name="age"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={120}
                  value={age}
                  onChange={(e) => {
                    setAge(e.target.value);
                    if (errors.age) setErrors((prev) => ({ ...prev, age: false }));
                  }}
                  placeholder={t.onboarding.agePlaceholder}
                  aria-invalid={Boolean(errors.age)}
                  className={`mt-1.5 min-h-[48px] w-full rounded-xl border bg-[#F9FDFC] px-4 py-2.5 text-base tabular-nums text-[#0B2A26] placeholder:text-[#789691] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#047857] ${
                    errors.age ? 'border-rose-600' : 'border-[#CBE3DF]'
                  }`}
                />
                {errors.age && (
                  <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                    {t.onboarding.validationAge}
                  </p>
                )}
              </div>
            </div>

            {/* Country */}
            <div>
              <label
                htmlFor="explorer-country"
                className="block text-sm font-semibold text-[#0B2A26]"
              >
                {t.onboarding.countryLabel}
              </label>
              <select
                id="explorer-country"
                name="country"
                value={COUNTRIES_LIST.includes(country) ? country : 'Outro'}
                onChange={(e) => {
                  const val = e.target.value;
                  setCountry(val === 'Outro' ? '' : val);
                  if (errors.country) setErrors((prev) => ({ ...prev, country: false }));
                }}
                aria-invalid={Boolean(errors.country)}
                className={`mt-1.5 min-h-[48px] w-full rounded-xl border bg-[#F9FDFC] px-4 py-2.5 text-base text-[#0B2A26] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#047857] ${
                  errors.country ? 'border-rose-600' : 'border-[#CBE3DF]'
                }`}
              >
                {COUNTRIES_LIST.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {(!COUNTRIES_LIST.includes(country) || country === '') && (
                <input
                  type="text"
                  aria-label={t.onboarding.countryLabel}
                  value={country}
                  onChange={(e) => {
                    setCountry(e.target.value);
                    if (errors.country) setErrors((prev) => ({ ...prev, country: false }));
                  }}
                  placeholder={t.onboarding.countryPlaceholder}
                  className="mt-2.5 min-h-[48px] w-full rounded-xl border border-[#CBE3DF] bg-[#F9FDFC] px-4 py-2.5 text-base text-[#0B2A26] placeholder:text-[#789691] focus:bg-white focus:outline-2 focus:outline-offset-0 focus:outline-[#047857]"
                />
              )}
              {errors.country && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-rose-700">
                  {t.onboarding.validationCountry}
                </p>
              )}
            </div>

            {/* Gender */}
            <fieldset>
              <legend className="block text-sm font-semibold text-[#0B2A26]">
                {t.onboarding.genderLabel}
              </legend>
              <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                {GENDERS.map((g) => {
                  const selected = gender === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      aria-pressed={selected}
                      className={`min-h-[46px] rounded-xl border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        selected
                          ? 'border-[#0E7490] bg-[#ECFEFF] font-semibold text-[#0C4A6E]'
                          : 'border-[#D5E9E5] bg-white text-[#456863] hover:bg-[#F4FBF9]'
                      }`}
                    >
                      {t.onboarding.genders[g]}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {/* Primary CTA */}
            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-[#047857] px-6 py-3.5 text-base font-bold text-white shadow-sm transition-colors hover:bg-[#064E3B] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#047857]"
              >
                <span>
                  {isEditing ? t.onboarding.saveChangesButton : t.onboarding.submitButton}
                </span>
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

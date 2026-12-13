import React, { useEffect, useMemo, useState } from 'react';
import type { AppScreen, Language, UserProfile } from './types';
import { ANIMALS_CATALOG } from './data/animals';
import {
  loadFavoriteIds,
  loadUserProfile,
  saveFavoriteIds,
  saveUserProfile,
} from './utils/storage';
import { SplashScreen } from './components/SplashScreen';
import { OnboardingScreen } from './components/OnboardingScreen';
import { MainScreen } from './components/MainScreen';

function getInitialScreen(savedProfile: UserProfile | null): AppScreen {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') {
      return 'main';
    }
  }
  return savedProfile ? 'main' : 'splash';
}

export const App: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile | null>(() => loadUserProfile());
  const [language, setLanguage] = useState<Language>(() => loadUserProfile()?.language ?? 'pt-BR');
  const [screen, setScreen] = useState<AppScreen>(() => getInitialScreen(loadUserProfile()));
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [favoriteList, setFavoriteList] = useState<string[]>(() => loadFavoriteIds());

  const favoriteIds = useMemo(() => new Set(favoriteList), [favoriteList]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const handleLanguageChange = (nextLang: Language) => {
    setLanguage(nextLang);
    if (profile) {
      const updated = { ...profile, language: nextLang };
      setProfile(updated);
      saveUserProfile(updated);
    }
  };

  const handleCompleteOnboarding = (nextProfile: UserProfile) => {
    setProfile(nextProfile);
    setLanguage(nextProfile.language);
    saveUserProfile(nextProfile);
    setIsEditingProfile(false);
    setScreen('main');
  };

  const handleToggleFavorite = (animalId: string) => {
    setFavoriteList((prev) => {
      const next = prev.includes(animalId)
        ? prev.filter((id) => id !== animalId)
        : [...prev, animalId];
      saveFavoriteIds(next);
      return next;
    });
  };

  if (screen === 'splash') {
    return (
      <SplashScreen
        language={language}
        hasProfile={Boolean(profile)}
        onLanguageChange={handleLanguageChange}
        onContinue={() => setScreen(profile ? 'main' : 'onboarding')}
      />
    );
  }

  if (screen === 'onboarding') {
    return (
      <OnboardingScreen
        initialProfile={profile}
        language={language}
        isEditing={isEditingProfile}
        onLanguageChange={handleLanguageChange}
        onComplete={handleCompleteOnboarding}
        onCancel={
          isEditingProfile
            ? () => {
                setIsEditingProfile(false);
                setScreen('main');
              }
            : undefined
        }
      />
    );
  }

  return (
    <MainScreen
      animals={ANIMALS_CATALOG}
      language={language}
      profile={profile}
      favoriteIds={favoriteIds}
      onToggleFavorite={handleToggleFavorite}
      onEditProfile={() => {
        setIsEditingProfile(true);
        setScreen('onboarding');
      }}
    />
  );
};

export default App;

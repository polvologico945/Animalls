import React, { useEffect, useRef, useState } from 'react';
import type { Animal, Language } from '../types';
import { fetchAnimalThumbnail } from '../services/wikipedia';
import { BIOME_IMAGES } from '../utils/mediaAssets';

interface AnimalThumbnailProps {
  animal: Animal;
  language: Language;
  size?: 'sm' | 'md';
}

export const AnimalThumbnail: React.FC<AnimalThumbnailProps> = ({
  animal,
  language,
  size = 'sm',
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setShouldLoad(false);
    setPhotoUrl(null);
    setImgFailed(false);

    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '220px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [animal.id]);

  useEffect(() => {
    if (!shouldLoad) return;
    let active = true;
    fetchAnimalThumbnail(animal).then((url) => {
      if (active) setPhotoUrl(url);
    });
    return () => {
      active = false;
    };
  }, [animal, shouldLoad]);

  const fallbackBiomeUrl = BIOME_IMAGES[animal.biome];
  const dims = size === 'sm' ? 'h-14 w-14' : 'h-16 w-16';
  const showWikiPhoto = Boolean(photoUrl && !imgFailed);

  return (
    <div
      ref={containerRef}
      className={`relative ${dims} shrink-0 overflow-hidden rounded-xl bg-[#E7F5F2] ring-1 ring-[#047857]/10`}
    >
      {showWikiPhoto ? (
        <img
          src={photoUrl!}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
        />
      ) : (
        <div className="relative h-full w-full">
          <img
            src={fallbackBiomeUrl}
            alt=""
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#042F25]/70 via-[#042F25]/25 to-transparent" />
          <span
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center font-display text-lg font-bold text-white drop-shadow-xs"
          >
            {animal.names[language].charAt(0).toUpperCase()}
          </span>
        </div>
      )}
    </div>
  );
};

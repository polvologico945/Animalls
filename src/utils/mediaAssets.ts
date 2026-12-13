import mascotMonkeyUrl from '../assets/images/mascot_monkey_1797174951535.jpg';
import habitatAmazonUrl from '../assets/images/habitat_amazon_1797174953404.jpg';
import habitatOceanUrl from '../assets/images/habitat_ocean_1797174953097.jpg';
import habitatSavannaUrl from '../assets/images/habitat_savanna_1797174953931.jpg';
import habitatPolarUrl from '../assets/images/habitat_polar_1797174954683.jpg';
import type { BiomeId } from '../types';

export const MASCOT_MONKEY_IMAGE = mascotMonkeyUrl;

export const BIOME_IMAGES: Record<BiomeId, string> = {
  amazon_forest: habitatAmazonUrl,
  ocean_marine: habitatOceanUrl,
  savanna_desert: habitatSavannaUrl,
  mountains_polar: habitatPolarUrl,
};

export const BIOME_SECONDARY_IMAGES: Record<BiomeId, [string, string, string]> = {
  amazon_forest: [habitatAmazonUrl, habitatOceanUrl, habitatSavannaUrl],
  ocean_marine: [habitatOceanUrl, habitatPolarUrl, habitatAmazonUrl],
  savanna_desert: [habitatSavannaUrl, habitatAmazonUrl, habitatPolarUrl],
  mountains_polar: [habitatPolarUrl, habitatOceanUrl, habitatSavannaUrl],
};

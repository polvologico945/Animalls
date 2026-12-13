import type { Animal } from '../types';
import { ANIMALS_A_TO_E } from './animalsAtoE';
import { ANIMALS_F_TO_L } from './animalsFtoL';
import { ANIMALS_M_TO_P } from './animalsMtoP';
import { ANIMALS_Q_TO_Z } from './animalsQtoZ';
import { CATALOG_A_TO_C } from './catalogAtoC';
import { CATALOG_D_TO_G } from './catalogDtoG';
import { CATALOG_H_TO_L } from './catalogHtoL';
import { CATALOG_M_TO_P } from './catalogMtoP';
import { CATALOG_Q_TO_S } from './catalogQtoS';
import { CATALOG_T_TO_Z } from './catalogTtoZ';

export const ANIMALS_CATALOG: Animal[] = [
  ...ANIMALS_A_TO_E,
  ...ANIMALS_F_TO_L,
  ...ANIMALS_M_TO_P,
  ...ANIMALS_Q_TO_Z,
  ...CATALOG_A_TO_C,
  ...CATALOG_D_TO_G,
  ...CATALOG_H_TO_L,
  ...CATALOG_M_TO_P,
  ...CATALOG_Q_TO_S,
  ...CATALOG_T_TO_Z,
];

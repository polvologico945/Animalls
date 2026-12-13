import type {
  Animal,
  BiomeId,
  ConservationCode,
  FaunaCategory,
  LocalizedText,
} from '../types';

export type GroupKey =
  | 'mammal'
  | 'bird'
  | 'fish'
  | 'reptile'
  | 'amphibian'
  | 'insect'
  | 'arachnid'
  | 'crustacean'
  | 'mollusk'
  | 'cnidarian'
  | 'echinoderm'
  | 'worm'
  | 'sponge'
  | 'myriapod'
  | 'prehistoric'
  | 'mythical';

const GROUP_CLASSES: Record<GroupKey, { cls: LocalizedText; cat: FaunaCategory }> = {
  mammal: {
    cls: { 'pt-BR': 'Mamífero', en: 'Mammal', es: 'Mamífero' },
    cat: 'mammal',
  },
  bird: {
    cls: { 'pt-BR': 'Ave', en: 'Bird', es: 'Ave' },
    cat: 'bird',
  },
  fish: {
    cls: { 'pt-BR': 'Peixe', en: 'Fish', es: 'Pez' },
    cat: 'fish',
  },
  reptile: {
    cls: { 'pt-BR': 'Réptil', en: 'Reptile', es: 'Reptil' },
    cat: 'reptile',
  },
  amphibian: {
    cls: { 'pt-BR': 'Anfíbio', en: 'Amphibian', es: 'Anfibio' },
    cat: 'amphibian',
  },
  insect: {
    cls: { 'pt-BR': 'Inseto', en: 'Insect', es: 'Insecto' },
    cat: 'insect',
  },
  arachnid: {
    cls: { 'pt-BR': 'Aracnídeo', en: 'Arachnid', es: 'Arácnido' },
    cat: 'invertebrate',
  },
  crustacean: {
    cls: { 'pt-BR': 'Crustáceo', en: 'Crustacean', es: 'Crustáceo' },
    cat: 'marine',
  },
  mollusk: {
    cls: { 'pt-BR': 'Molusco', en: 'Mollusk', es: 'Molusco' },
    cat: 'invertebrate',
  },
  cnidarian: {
    cls: { 'pt-BR': 'Cnidário', en: 'Cnidarian', es: 'Cnidario' },
    cat: 'marine',
  },
  echinoderm: {
    cls: { 'pt-BR': 'Equinodermo', en: 'Echinoderm', es: 'Equinodermo' },
    cat: 'marine',
  },
  worm: {
    cls: { 'pt-BR': 'Anelídeo / Verme', en: 'Worm / Annelid', es: 'Anélido / Gusano' },
    cat: 'invertebrate',
  },
  sponge: {
    cls: { 'pt-BR': 'Porífero', en: 'Sponge (Porifera)', es: 'Porífero' },
    cat: 'marine',
  },
  myriapod: {
    cls: { 'pt-BR': 'Miriápode', en: 'Myriapod', es: 'Miriápodo' },
    cat: 'invertebrate',
  },
  prehistoric: {
    cls: { 'pt-BR': 'Fauna Pré-histórica', en: 'Prehistoric Fauna', es: 'Fauna Prehistórica' },
    cat: 'prehistoric',
  },
  mythical: {
    cls: { 'pt-BR': 'Criatura Mitológica', en: 'Mythological Creature', es: 'Criatura Mitológica' },
    cat: 'mythical',
  },
};

export type RegionPreset =
  | 'global'
  | 'brazil_sa'
  | 'amazon'
  | 'americas'
  | 'africa'
  | 'asia'
  | 'europe'
  | 'oceania'
  | 'australia'
  | 'nz'
  | 'madagascar'
  | 'atlantic'
  | 'oceans'
  | 'arctic'
  | 'europe_asia'
  | 'africa_asia'
  | 'north_america'
  | 'andes'
  | 'myth'
  | 'fossils';

const REGION_TEXT: Record<RegionPreset, { regions: LocalizedText; habitat: LocalizedText }> = {
  global: {
    regions: {
      'pt-BR': 'Distribuído em todos os continentes (exceto Antártida)',
      en: 'Found across nearly every continent worldwide',
      es: 'Distribuido en casi todos los continentes del mundo',
    },
    habitat: {
      'pt-BR': 'Campos, florestas, áreas rurais, jardins e ecossistemas variados em todo o planeta.',
      en: 'Meadows, woodlands, rural zones, gardens, and diverse ecosystems across the globe.',
      es: 'Campos, bosques, zonas rurales, jardines y ecosistemas variados en todo el planeta.',
    },
  },
  brazil_sa: {
    regions: {
      'pt-BR': 'Brasil e América do Sul',
      en: 'Brazil and South America',
      es: 'Brasil y América del Sur',
    },
    habitat: {
      'pt-BR': 'Matas tropicais, Cerrado, Pantanal, Caatinga, Mata Atlântica e margens de rios sul-americanos.',
      en: 'Tropical forests, Cerrado savannas, wetlands, Atlantic Forest, and South American riverbanks.',
      es: 'Bosques tropicales, Cerrado, humedales, Mata Atlántica y riberas sudamericanas.',
    },
  },
  amazon: {
    regions: {
      'pt-BR': 'Bacia Amazônica e florestas tropicais sul-americanas',
      en: 'Amazon Basin and South American tropical rainforests',
      es: 'Cuenca Amazónica y selvas tropicales de Sudamérica',
    },
    habitat: {
      'pt-BR': 'Florestas tropicais densas, igarapés, rios de águas claras e várzeas úmidas.',
      en: 'Dense tropical rainforest canopies, forest streams, clearwater rivers, and flooded floodplains.',
      es: 'Selvas tropicales densas, arroyos, ríos de aguas claras y llanuras inundables.',
    },
  },
  americas: {
    regions: {
      'pt-BR': 'Américas do Norte, Central e do Sul',
      en: 'North, Central, and South America',
      es: 'América del Norte, Central y del Sur',
    },
    habitat: {
      'pt-BR': 'Florestas temperadas e tropicais, pradarias, rios, lagos e áreas costeiras americanas.',
      en: 'Temperate and tropical woodlands, grasslands, rivers, lakes, and American coastal habitats.',
      es: 'Bosques templados y tropicales, praderas, ríos, lagos y zonas costeras americanas.',
    },
  },
  africa: {
    regions: {
      'pt-BR': 'África Subsaariana e regiões africanas',
      en: 'Sub-Saharan and continental Africa',
      es: 'África subsahariana y regiones africanas',
    },
    habitat: {
      'pt-BR': 'Savanas arborizadas, planícies abertas, bosques de acácias, rios e áreas semidesérticas.',
      en: 'Wooded savannas, open plains, acacia bushland, rivers, and semi-arid landscapes.',
      es: 'Sabanas arboladas, llanuras abiertas, bosques de acacias, ríos y zonas semiáridas.',
    },
  },
  asia: {
    regions: {
      'pt-BR': 'Ásia (florestas tropicais, estepes e montanhas)',
      en: 'Asia (tropical forests, steppes, and highlands)',
      es: 'Asia (bosques tropicales, estepas y montañas)',
    },
    habitat: {
      'pt-BR': 'Florestas úmidas, bambuzais, rios caudalosos, planícies e encostas montanhosas asiáticas.',
      en: 'Humid forests, bamboo groves, major rivers, plains, and Asian mountain slopes.',
      es: 'Bosques húmedos, bambusales, ríos caudalosos, llanuras y laderas asiáticas.',
    },
  },
  europe: {
    regions: {
      'pt-BR': 'Europa e bacia do Mediterrâneo',
      en: 'Europe and the Mediterranean basin',
      es: 'Europa y cuenca del Mediterráneo',
    },
    habitat: {
      'pt-BR': 'Bosques temperados, campos floridos, montanhas, rios claros e zonas costeiras europeias.',
      en: 'Temperate woodlands, meadows, mountain valleys, clear rivers, and European coasts.',
      es: 'Bosques templados, praderas, valles montañosos, ríos claros y costas europeas.',
    },
  },
  oceania: {
    regions: {
      'pt-BR': 'Oceania (Austrália, Nova Guiné e ilhas do Pacífico)',
      en: 'Oceania (Australia, New Guinea, and Pacific islands)',
      es: 'Oceanía (Australia, Nueva Guinea e islas del Pacífico)',
    },
    habitat: {
      'pt-BR': 'Florestas de eucaliptos, savanas tropicais, matas úmidas e ilhas cercadas por recifes.',
      en: 'Eucalyptus woodlands, tropical savannas, humid forests, and reef-ringed Pacific islands.',
      es: 'Bosques de eucaliptos, sabanas tropicales, selvas húmedas e islas del Pacífico.',
    },
  },
  australia: {
    regions: {
      'pt-BR': 'Austrália e Tasmânia',
      en: 'Australia and Tasmania',
      es: 'Australia y Tasmania',
    },
    habitat: {
      'pt-BR': 'Bosques de eucaliptos, matagais secos, planícies áridas e florestas costeiras australianas.',
      en: 'Eucalyptus forests, dry scrublands, arid plains, and Australian coastal woodlands.',
      es: 'Bosques de eucaliptos, matorrales secos, llanuras áridas y bosques costeros australianos.',
    },
  },
  nz: {
    regions: {
      'pt-BR': 'Nova Zelândia',
      en: 'New Zealand',
      es: 'Nueva Zelanda',
    },
    habitat: {
      'pt-BR': 'Florestas temperadas úmidas, ilhas santuário livres de predadores e vales alpinos.',
      en: 'Temperate rainforests, predator-free sanctuary islands, and alpine mountain valleys.',
      es: 'Bosques templados húmedos, islas santuario y valles alpinos de Nueva Zelanda.',
    },
  },
  madagascar: {
    regions: {
      'pt-BR': 'Madagascar',
      en: 'Madagascar',
      es: 'Madagascar',
    },
    habitat: {
      'pt-BR': 'Florestas tropicais endêmicas, matas secas decíduas e dosséis ricos em biodiversidade.',
      en: 'Endemic tropical rainforests, dry deciduous woodlands, and biodiversity-rich canopies.',
      es: 'Selvas tropicales endémicas, bosques secos caducifolios y doseles ricos en fauna.',
    },
  },
  atlantic: {
    regions: {
      'pt-BR': 'Oceano Atlântico e litoral brasileiro',
      en: 'Atlantic Ocean and South American coasts',
      es: 'Océano Atlántico y costas americanas',
    },
    habitat: {
      'pt-BR': 'Águas costeiras, estuários, recifes de corais, baías tropicais e mar aberto atlântico.',
      en: 'Coastal waters, estuaries, coral reefs, tropical bays, and open Atlantic seas.',
      es: 'Aguas costeras, estuarios, arrecifes de coral, bahías tropicales y mar abierto atlántico.',
    },
  },
  oceans: {
    regions: {
      'pt-BR': 'Oceanos e mares de todo o mundo',
      en: 'Oceans and seas worldwide',
      es: 'Océanos y mares de todo el mundo',
    },
    habitat: {
      'pt-BR': 'Mares tropicais e temperados, recifes, plataformas continentais e águas oceânicas profundas.',
      en: 'Tropical and temperate seas, reefs, continental shelves, and deep oceanic waters.',
      es: 'Mares tropicales y templados, arrecifes, plataformas continentales y aguas oceánicas.',
    },
  },
  arctic: {
    regions: {
      'pt-BR': 'Regiões polares, tundra e florestas boreais',
      en: 'Polar regions, tundra, and boreal forests',
      es: 'Regiones polares, tundra y bosques boreales',
    },
    habitat: {
      'pt-BR': 'Tundra gelada, taiga nevada, fiordes frios, ilhas subpolares e águas geladas.',
      en: 'Frozen tundra, snowy taiga, cold fjords, subpolar islands, and icy northern waters.',
      es: 'Tundra helada, taiga nevada, fiordos fríos, islas subpolares y aguas gélidas.',
    },
  },
  europe_asia: {
    regions: {
      'pt-BR': 'Europa e Ásia (Eurásia)',
      en: 'Europe and Asia (Eurasia)',
      es: 'Europa y Asia (Eurasia)',
    },
    habitat: {
      'pt-BR': 'Florestas temperadas, estepes, rios de montanha, campos abertos e áreas rurais eurasiáticas.',
      en: 'Temperate forests, steppes, mountain rivers, open meadows, and Eurasian farmlands.',
      es: 'Bosques templados, estepas, ríos de montaña, praderas y zonas rurales euroasiáticas.',
    },
  },
  africa_asia: {
    regions: {
      'pt-BR': 'África e Ásia',
      en: 'Africa and Asia',
      es: 'África y Asia',
    },
    habitat: {
      'pt-BR': 'Savanas, florestas tropicais secas, rios, áreas rochosas e regiões áridas afro-asiáticas.',
      en: 'Savannas, dry tropical forests, rivers, rocky hills, and Afro-Asian arid zones.',
      es: 'Sabanas, bosques tropicales secos, ríos, colinas rocosas y zonas áridas afroasiáticas.',
    },
  },
  north_america: {
    regions: {
      'pt-BR': 'América do Norte',
      en: 'North America',
      es: 'América del Norte',
    },
    habitat: {
      'pt-BR': 'Florestas de coníferas, pradarias extensas, rios claros, desertos e montanhas norte-americanas.',
      en: 'Conifer woodlands, vast prairies, clear rivers, deserts, and North American mountains.',
      es: 'Bosques de coníferas, praderas extensas, ríos claros, desiertos y montañas norteamericanas.',
    },
  },
  andes: {
    regions: {
      'pt-BR': 'Cordilheira dos Andes (América do Sul)',
      en: 'Andes Mountains (South America)',
      es: 'Cordillera de los Andes (Sudamérica)',
    },
    habitat: {
      'pt-BR': 'Altiplanos frios, vales andinos elevados, encostas rochosas e campos de altitude.',
      en: 'Cold high-altitude plateaus, Andean valleys, rocky slopes, and mountain grasslands.',
      es: 'Altiplanos fríos, valles andinos elevados, laderas rocosas y praderas de altura.',
    },
  },
  myth: {
    regions: {
      'pt-BR': 'Folclore, mitologia antiga e literatura mundial',
      en: 'Ancient mythology, folklore, and world literature',
      es: 'Mitología antigua, folclore y literatura mundial',
    },
    habitat: {
      'pt-BR': 'Florestas encantadas, montanhas sagradas e lendas tradicionais contadas há milênios.',
      en: 'Enchanted forests, sacred mountain peaks, and traditional legends told for millennia.',
      es: 'Bosques encantados, montañas sagradas y leyendas tradicionales contadas por milenios.',
    },
  },
  fossils: {
    regions: {
      'pt-BR': 'Registro fóssil descoberto em diversos continentes',
      en: 'Fossil record discovered across multiple continents',
      es: 'Registro fósil descubierto en diversos continentes',
    },
    habitat: {
      'pt-BR': 'Antigos ecossistemas pré-históricos de florestas, planícies ou estepes glaciais já extintos.',
      en: 'Ancient prehistoric ecosystems of primeval forests, floodplains, or Ice Age steppes.',
      es: 'Antiguos ecosistemas prehistóricos de selvas primordiales, llanuras o estepas glaciales.',
    },
  },
};

export type DietPreset =
  | 'herbivore'
  | 'carnivore'
  | 'omnivore'
  | 'insectivore'
  | 'piscivore'
  | 'nectar'
  | 'filter'
  | 'scavenger'
  | 'parasite'
  | 'frugivore'
  | 'granivore'
  | 'detritivore'
  | 'mythic';

const DIET_TEXT: Record<DietPreset, LocalizedText> = {
  herbivore: {
    'pt-BR': 'Herbívoro (folhas, gramíneas, brotos e plantas)',
    en: 'Herbivore (leaves, grasses, shoots, and plants)',
    es: 'Herbívoro (hojas, pastos, brotes y plantas)',
  },
  carnivore: {
    'pt-BR': 'Carnívoro (caça presas vivas em seu ecossistema)',
    en: 'Carnivore (hunts live prey in its ecosystem)',
    es: 'Carnívoro (caza presas vivas en su ecosistema)',
  },
  omnivore: {
    'pt-BR': 'Onívoro (frutos, sementes, insetos e pequenos animais)',
    en: 'Omnivore (fruits, seeds, insects, and small animals)',
    es: 'Omnívoro (frutos, semillas, insectos y pequeños animales)',
  },
  insectivore: {
    'pt-BR': 'Insetívoro (insetos, larvas e pequenos invertebrados)',
    en: 'Insectivore (insects, larvae, and small invertebrates)',
    es: 'Insectívoro (insectos, larvas y pequeños invertebrados)',
  },
  piscivore: {
    'pt-BR': 'Piscívoro (peixes, crustáceos e moluscos aquáticos)',
    en: 'Piscivore (fish, crustaceans, and aquatic mollusks)',
    es: 'Piscívoro (peces, crustáceos y moluscos acuáticos)',
  },
  nectar: {
    'pt-BR': 'Nectarívoro e polinizador (néctar, pólen e pequenas gotas doces)',
    en: 'Nectarivore & pollinator (nectar, pollen, and floral fluids)',
    es: 'Nectarívoro y polinizador (néctar, polen y fluidos florales)',
  },
  filter: {
    'pt-BR': 'Filtrador aquático (plâncton, algas e partículas suspensas na água)',
    en: 'Aquatic filter-feeder (plankton, algae, and suspended particles)',
    es: 'Filtrador acuático (plancton, algas y partículas suspendidas)',
  },
  scavenger: {
    'pt-BR': 'Necrófago (alimenta-se de carcaças, ajudando a limpar a natureza)',
    en: 'Scavenger (feeds on carrion, keeping ecosystems clean)',
    es: 'Carroñero (se alimenta de carroña, limpiando los ecosistemas)',
  },
  parasite: {
    'pt-BR': 'Hematófago ou parasita (seiva, sangue ou nutrientes de hospedeiros)',
    en: 'Hematophagous or parasitic (blood or nutrients from hosts)',
    es: 'Hematófago o parásito (sangre o nutrientes de hospedadores)',
  },
  frugivore: {
    'pt-BR': 'Frugívoro (frutas silvestres, sementes e polpas doces)',
    en: 'Frugivore (wild fruits, seeds, and sweet pulp)',
    es: 'Frugívoro (frutas silvestres, semillas y pulpa)',
  },
  granivore: {
    'pt-BR': 'Granívoro (sementes, grãos, brotos e pequenos insetos)',
    en: 'Granivore (seeds, grains, sprouts, and occasional insects)',
    es: 'Granívoro (semillas, granos, brotes e insectos ocasionales)',
  },
  detritivore: {
    'pt-BR': 'Detritívoro (matéria orgânica em decomposição, fungos e micro-organismos)',
    en: 'Detritivore (decaying organic matter, fungi, and microorganisms)',
    es: 'Detritívoro (materia orgánica en descomposición y microorganismos)',
  },
  mythic: {
    'pt-BR': 'Simbólico nas lendas (ervas mágicas, orvalho ou caça lendária)',
    en: 'Symbolic in legend (magical herbs, dew, or mythic prey)',
    es: 'Simbólico en leyendas (hierbas mágicas, rocío o presas míticas)',
  },
};

export interface CompactSpecies {
  id: string;
  pt: string;
  en: string;
  es: string;
  sci: string;
  grp: GroupKey;
  ord: string;
  fam: string;
  bio: BiomeId;
  st: ConservationCode;
  reg: RegionPreset;
  diet: DietPreset;
  life: string;
  size: string;
  wPt: string;
  wEn: string;
  wEs: string;
  ptDesc: string;
  enDesc: string;
  esDesc: string;
  ptFact: string;
  enFact: string;
  esFact: string;
}

export function buildSpeciesList(entries: CompactSpecies[]): Animal[] {
  return entries.map((e) => {
    const grpInfo = GROUP_CLASSES[e.grp];
    const regInfo = REGION_TEXT[e.reg];
    const dietInfo = DIET_TEXT[e.diet];

    const lifeText: LocalizedText = {
      'pt-BR': e.life,
      en: e.life
        .replace(/anos/g, 'years')
        .replace(/ano/g, 'year')
        .replace(/meses/g, 'months')
        .replace(/mês/g, 'month')
        .replace(/dias/g, 'days')
        .replace(/semanas/g, 'weeks')
        .replace(/Extinto/g, 'Extinct')
        .replace(/Lendário/g, 'Legendary'),
      es: e.life
        .replace(/anos/g, 'años')
        .replace(/ano/g, 'año')
        .replace(/meses/g, 'meses')
        .replace(/mês/g, 'mes')
        .replace(/dias/g, 'días')
        .replace(/semanas/g, 'semanas')
        .replace(/Extinto/g, 'Extinto')
        .replace(/Lendário/g, 'Legendario'),
    };

    const sizeText: LocalizedText = {
      'pt-BR': e.size,
      en: e.size
        .replace(/até /g, 'up to ')
        .replace(/cerca de /g, 'around ')
        .replace(/envergadura/g, 'wingspan')
        .replace(/variável/g, 'varies widely'),
      es: e.size
        .replace(/até /g, 'hasta ')
        .replace(/cerca de /g, 'cerca de ')
        .replace(/envergadura/g, 'envergadura')
        .replace(/variável/g, 'variable'),
    };

    return {
      id: e.id,
      names: { 'pt-BR': e.pt, en: e.en, es: e.es },
      scientificName: e.sci,
      taxonomy: {
        animalClass: grpInfo.cls,
        order: e.ord,
        family: e.fam,
      },
      biome: e.bio,
      category: grpInfo.cat,
      regions: regInfo.regions,
      habitat: regInfo.habitat,
      diet: dietInfo,
      lifespan: lifeText,
      size: sizeText,
      conservationStatus: e.st,
      description: {
        'pt-BR': e.ptDesc,
        en: e.enDesc,
        es: e.esDesc,
      },
      curiosities: {
        'pt-BR': [
          e.ptFact,
          `Pertence à família ${e.fam} (ordem ${e.ord}) e é cientificamente catalogado como ${e.sci}.`,
          `Seu papel ecológico ajuda a manter o equilíbrio natural em seu habitat (${regInfo.regions['pt-BR']}).`,
        ],
        en: [
          e.enFact,
          `It belongs to the family ${e.fam} (order ${e.ord}) and is scientifically cataloged as ${e.sci}.`,
          `Its ecological role helps sustain natural balance across its range (${regInfo.regions.en}).`,
        ],
        es: [
          e.esFact,
          `Pertenece a la familia ${e.fam} (orden ${e.ord}) y está catalogado científicamente como ${e.sci}.`,
          `Su función ecológica contribuye al equilibrio natural en su área de distribución (${regInfo.regions.es}).`,
        ],
      },
      wikiSlugs: {
        'pt-BR': e.wPt,
        en: e.wEn,
        es: e.wEs,
      },
      galleryCaptions: {
        'pt-BR': [
          `${e.pt} (${e.sci}) em registro natural`,
          `Detalhes morfológicos e comportamento de ${e.pt}`,
          `Habitat e ambiente típico de ${e.pt}`,
        ],
        en: [
          `${e.en} (${e.sci}) in natural view`,
          `Distinctive features and behavior of the ${e.en}`,
          `Typical habitat of the ${e.en}`,
        ],
        es: [
          `${e.es} (${e.sci}) en su entorno natural`,
          `Rasgos distintivos y comportamiento de ${e.es}`,
          `Hábitat característico de ${e.es}`,
        ],
      },
    };
  });
}

import type { BiomeId, ConservationCode, GenderOption, Language } from '../types';

export interface TranslationStrings {
  appName: string;
  tagline: string;
  splash: {
    loading: string;
    ready: string;
    subtitle: string;
    startButton: string;
    continueButton: string;
    madeByPrefix: string;
  };
  onboarding: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    ageLabel: string;
    agePlaceholder: string;
    countryLabel: string;
    countryPlaceholder: string;
    genderLabel: string;
    languageLabel: string;
    submitButton: string;
    saveChangesButton: string;
    validationName: string;
    validationAge: string;
    validationCountry: string;
    genders: Record<GenderOption, string>;
  };
  main: {
    greeting: (name: string) => string;
    greetingDefault: string;
    exploreSubtitle: string;
    alphabetHeading: string;
    alphabetHint: string;
    allLetters: string;
    animalsCount: (count: number) => string;
    letterHeading: (letter: string) => string;
    searchPlaceholder: string;
    clearSearch: string;
    searchResultsHeading: (query: string) => string;
    favoritesHeading: string;
    noAnimalsForLetterTitle: (letter: string) => string;
    noAnimalsForLetterBody: (letter: string) => string;
    noAnimalsForFilterTitle: string;
    noAnimalsForFilterBody: string;
    noFavoritesTitle: string;
    noFavoritesBody: string;
    browseAllAction: string;
    resetFiltersAction: string;
    openProfile: string;
    openAbout: string;
    backToList: string;
    installApp: string;
    installIOS: string;
    offlineBanner: string;
    showMore: (remaining: number) => string;
  };
  filters: {
    all: string;
    favorites: string;
    amazon_forest: string;
    ocean_marine: string;
    savanna_desert: string;
    mountains_polar: string;
  };
  detail: {
    favoriteAdd: string;
    favoriteRemove: string;
    scientificName: string;
    galleryTitle: string;
    photoLabel: (index: number, total: number) => string;
    aboutTitle: string;
    wikiLiveNote: string;
    habitatTitle: string;
    regionsLabel: string;
    dietLabel: string;
    lifespanLabel: string;
    sizeLabel: string;
    taxonomyTitle: string;
    classLabel: string;
    orderLabel: string;
    familyLabel: string;
    conservationLabel: string;
    curiositiesTitle: string;
    wikipediaReferencePrefix: string;
    wikipediaOpenLink: string;
    closeDetail: string;
  };
  about: {
    title: string;
    missionHeading: string;
    missionBody: string;
    developerHeading: string;
    developerName: string;
    developerRole: string;
    developerNote: string;
    sourcesHeading: string;
    sourcesBody: string;
    profileSectionHeading: string;
    editProfileButton: string;
    closeButton: string;
  };
  conservation: Record<ConservationCode, string>;
  biomes: Record<BiomeId, string>;
}

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  'pt-BR': {
    appName: 'Animalls',
    tagline: 'Enciclopédia viva dos animais do mundo inteiro',
    splash: {
      loading: 'Preparando a expedição pela Amazônia e pelos mares...',
      ready: 'Nosso guia macaquinho está pronto para explorar!',
      subtitle:
        'Descubra bichos de A a Z, seus habitats naturais e curiosidades divertidas para todas as idades.',
      startButton: 'Iniciar Expedição',
      continueButton: 'Continuar Explorando',
      madeByPrefix: 'Desenvolvido por',
    },
    onboarding: {
      title: 'Vamos nos conhecer!',
      subtitle:
        'Conte um pouco sobre você para personalizarmos o idioma e a sua jornada pelo reino animal.',
      nameLabel: 'Seu nome',
      namePlaceholder: 'Ex.: Marina',
      ageLabel: 'Sua idade',
      agePlaceholder: 'Ex.: 12',
      countryLabel: 'Seu país',
      countryPlaceholder: 'Ex.: Brasil',
      genderLabel: 'Gênero',
      languageLabel: 'Idioma preferido',
      submitButton: 'Explorar os Animais',
      saveChangesButton: 'Salvar Alterações',
      validationName: 'Por favor, informe seu nome para continuarmos.',
      validationAge: 'Informe uma idade válida entre 1 e 120 anos.',
      validationCountry: 'Por favor, selecione ou digite seu país.',
      genders: {
        female: 'Feminino',
        male: 'Masculino',
        non_binary: 'Não-binário',
        prefer_not_to_say: 'Prefiro não informar',
      },
    },
    main: {
      greeting: (name) => `Olá, ${name}!`,
      greetingDefault: 'Olá, explorador!',
      exploreSubtitle: 'Escolha uma letra de A a Z ou filtre por habitat e favoritos.',
      alphabetHeading: 'Alfabeto Animal (A–Z)',
      alphabetHint: 'Toque em uma letra para ver todos os bichos catalogados.',
      allLetters: 'Todos',
      animalsCount: (count) =>
        count === 1 ? '1 animal catalogado' : `${count} animais catalogados`,
      letterHeading: (letter) => `Animais com a letra ${letter}`,
      searchPlaceholder: 'Buscar animal, nome científico ou habitat...',
      clearSearch: 'Limpar busca',
      searchResultsHeading: (query) => `Resultados para “${query}”`,
      favoritesHeading: 'Seus Animais Favoritos',
      noAnimalsForLetterTitle: (letter) =>
        `Puxa! Ainda não há bichinhos com a letra ${letter}`,
      noAnimalsForLetterBody: (letter) =>
        `Em Português Brasileiro, nenhum animal do nosso catálogo começa com a letra ${letter}. Experimente outra letra do alfabeto ou troque o idioma no perfil para descobrir espécies catalogadas com essa inicial!`,
      noAnimalsForFilterTitle: 'Nenhum bichinho encontrado aqui',
      noAnimalsForFilterBody:
        'Tente limpar a busca ou escolher outro habitat para continuar descobrindo a fauna mundial.',
      noFavoritesTitle: 'Você ainda não favoritou nenhum animal',
      noFavoritesBody:
        'Abra a ficha completa de qualquer bichinho e toque no coração para guardá-lo na sua coleção favorita.',
      browseAllAction: 'Ver todos os animais',
      resetFiltersAction: 'Limpar filtros',
      openProfile: 'Perfil',
      openAbout: 'Sobre',
      backToList: 'Voltar para a lista',
      installApp: 'Instalar App',
      installIOS: 'Instalar no iOS',
      offlineBanner: 'Modo offline — catálogo completo salvo disponível.',
      showMore: (remaining) => `Mostrar mais animais (${remaining} restantes)`,
    },
    filters: {
      all: 'Todos',
      favorites: 'Favoritos',
      amazon_forest: 'Amazônia e Florestas',
      ocean_marine: 'Oceanos e Mares',
      savanna_desert: 'Savana e Deserto',
      mountains_polar: 'Montanhas e Polos',
    },
    detail: {
      favoriteAdd: 'Favoritar',
      favoriteRemove: 'Favoritado',
      scientificName: 'Nome científico',
      galleryTitle: 'Galeria da Espécie',
      photoLabel: (i, t) => `Foto ${i} de ${t}`,
      aboutTitle: 'Tudo sobre o animal',
      wikiLiveNote: 'Resumo complementado via Wikipédia',
      habitatTitle: 'Habitat Natural e Distribuição',
      regionsLabel: 'Onde vive',
      dietLabel: 'Alimentação',
      lifespanLabel: 'Expectativa de vida',
      sizeLabel: 'Porte médio',
      taxonomyTitle: 'Classificação Científica',
      classLabel: 'Classe',
      orderLabel: 'Ordem',
      familyLabel: 'Família',
      conservationLabel: 'Conservação (IUCN)',
      curiositiesTitle: 'Curiosidades Divertidas',
      wikipediaReferencePrefix: 'Referência: Wikipédia',
      wikipediaOpenLink: 'Abrir artigo na Wikipédia',
      closeDetail: 'Fechar ficha',
    },
    about: {
      title: 'Sobre o Animalls',
      missionHeading: 'Nossa Missão',
      missionBody:
        'O Animalls nasceu para aproximar pessoas de todas as idades da biodiversidade do planeta — da floresta Amazônica às águas profundas dos mares — celebrando cada espécie com rigor científico e linguagem acolhedora.',
      developerHeading: 'Desenvolvimento',
      developerName: 'Carla Evelyn',
      developerRole: 'Criadora e Desenvolvedora do Animalls',
      developerNote:
        'Projeto autoral educativo desenvolvido por Carla Evelyn. Não há canal oficial de contato listado neste aplicativo.',
      sourcesHeading: 'Fontes e Catalogação',
      sourcesBody:
        'Os registros taxonômicos, descrições e referências de espécies são cuidadosamente revisados e integrados à Wikipédia em Português, Inglês e Espanhol.',
      profileSectionHeading: 'Seu Perfil de Explorador',
      editProfileButton: 'Editar perfil e idioma',
      closeButton: 'Fechar',
    },
    conservation: {
      LC: 'Pouco Preocupante (LC)',
      NT: 'Quase Ameaçada (NT)',
      VU: 'Vulnerável (VU)',
      EN: 'Em Perigo (EN)',
      CR: 'Criticamente em Perigo (CR)',
      EX: 'Extinto (EX)',
      DD: 'Dados Insuficientes (DD)',
      DOM: 'Doméstico',
      MYTH: 'Ser Mitológico',
    },
    biomes: {
      amazon_forest: 'Amazônia e Florestas',
      ocean_marine: 'Oceanos e Mares',
      savanna_desert: 'Savana e Deserto',
      mountains_polar: 'Montanhas e Polos',
    },
  },
  en: {
    appName: 'Animalls',
    tagline: 'Living A–Z encyclopedia of the world’s wildlife',
    splash: {
      loading: 'Preparing your journey across rainforests and seas...',
      ready: 'Our friendly monkey guide is ready to explore!',
      subtitle:
        'Discover animals from A to Z, their natural habitats, and fun scientific facts for every age.',
      startButton: 'Start Exploring',
      continueButton: 'Continue Exploring',
      madeByPrefix: 'Developed by',
    },
    onboarding: {
      title: 'Let’s get to know you',
      subtitle:
        'Tell us a little about yourself so we can personalize your language and wildlife expedition.',
      nameLabel: 'Your name',
      namePlaceholder: 'e.g. Alex',
      ageLabel: 'Your age',
      agePlaceholder: 'e.g. 12',
      countryLabel: 'Your country',
      countryPlaceholder: 'e.g. Brazil',
      genderLabel: 'Gender',
      languageLabel: 'Preferred language',
      submitButton: 'Explore Animals',
      saveChangesButton: 'Save Changes',
      validationName: 'Please enter your name to continue.',
      validationAge: 'Please enter a valid age between 1 and 120.',
      validationCountry: 'Please select or enter your country.',
      genders: {
        female: 'Female',
        male: 'Male',
        non_binary: 'Non-binary',
        prefer_not_to_say: 'Prefer not to say',
      },
    },
    main: {
      greeting: (name) => `Hello, ${name}!`,
      greetingDefault: 'Hello, explorer!',
      exploreSubtitle: 'Pick a letter from A to Z or filter by habitat and favorites.',
      alphabetHeading: 'Animal Alphabet (A–Z)',
      alphabetHint: 'Tap any letter to browse every cataloged species.',
      allLetters: 'All',
      animalsCount: (count) =>
        count === 1 ? '1 cataloged animal' : `${count} cataloged animals`,
      letterHeading: (letter) => `Animals starting with ${letter}`,
      searchPlaceholder: 'Search animal, scientific name, or habitat...',
      clearSearch: 'Clear search',
      searchResultsHeading: (query) => `Results for “${query}”`,
      favoritesHeading: 'Your Favorite Animals',
      noAnimalsForLetterTitle: (letter) =>
        `Oops! No cataloged animals start with ${letter} yet`,
      noAnimalsForLetterBody: (letter) =>
        `In English, none of the animals in our catalog start with the letter ${letter}. Try another letter or switch languages in your profile to see species starting with this letter!`,
      noAnimalsForFilterTitle: 'No animals matched here',
      noAnimalsForFilterBody:
        'Try clearing your search or selecting another habitat filter to keep exploring.',
      noFavoritesTitle: 'No favorite animals yet',
      noFavoritesBody:
        'Open any animal’s full profile and tap the heart button to save it to your favorites.',
      browseAllAction: 'View all animals',
      resetFiltersAction: 'Reset filters',
      openProfile: 'Profile',
      openAbout: 'About',
      backToList: 'Back to list',
      installApp: 'Install App',
      installIOS: 'Install on iOS',
      offlineBanner: 'Offline mode — full saved catalog is available.',
      showMore: (remaining) => `Show more animals (${remaining} remaining)`,
    },
    filters: {
      all: 'All',
      favorites: 'Favorites',
      amazon_forest: 'Amazon & Forests',
      ocean_marine: 'Oceans & Seas',
      savanna_desert: 'Savanna & Desert',
      mountains_polar: 'Mountains & Poles',
    },
    detail: {
      favoriteAdd: 'Favorite',
      favoriteRemove: 'Favorited',
      scientificName: 'Scientific name',
      galleryTitle: 'Species Gallery',
      photoLabel: (i, t) => `Photo ${i} of ${t}`,
      aboutTitle: 'All About This Animal',
      wikiLiveNote: 'Enriched with Wikipedia summary',
      habitatTitle: 'Natural Habitat & Range',
      regionsLabel: 'Distribution',
      dietLabel: 'Diet',
      lifespanLabel: 'Lifespan',
      sizeLabel: 'Average size',
      taxonomyTitle: 'Scientific Classification',
      classLabel: 'Class',
      orderLabel: 'Order',
      familyLabel: 'Family',
      conservationLabel: 'Conservation (IUCN)',
      curiositiesTitle: 'Fun Curiosities',
      wikipediaReferencePrefix: 'Reference: Wikipedia',
      wikipediaOpenLink: 'Open Wikipedia article',
      closeDetail: 'Close profile',
    },
    about: {
      title: 'About Animalls',
      missionHeading: 'Our Mission',
      missionBody:
        'Animalls connects curious minds of every age with Earth’s wildlife — from the Amazon rainforest to sunlit ocean waters — celebrating every species with accurate biology and playful wonder.',
      developerHeading: 'Developer',
      developerName: 'Carla Evelyn',
      developerRole: 'Creator & Developer of Animalls',
      developerNote:
        'Educational encyclopedia crafted by Carla Evelyn. No official contact channels are published inside this app.',
      sourcesHeading: 'Catalog & References',
      sourcesBody:
        'Taxonomic profiles, natural habitats, and species summaries are carefully curated and referenced against Wikipedia in Portuguese, English, and Spanish.',
      profileSectionHeading: 'Your Explorer Profile',
      editProfileButton: 'Edit profile & language',
      closeButton: 'Close',
    },
    conservation: {
      LC: 'Least Concern (LC)',
      NT: 'Near Threatened (NT)',
      VU: 'Vulnerable (VU)',
      EN: 'Endangered (EN)',
      CR: 'Critically Endangered (CR)',
      EX: 'Extinct (EX)',
      DD: 'Data Deficient (DD)',
      DOM: 'Domesticated',
      MYTH: 'Mythological',
    },
    biomes: {
      amazon_forest: 'Amazon & Forests',
      ocean_marine: 'Oceans & Seas',
      savanna_desert: 'Savanna & Desert',
      mountains_polar: 'Mountains & Poles',
    },
  },
  es: {
    appName: 'Animalls',
    tagline: 'Enciclopedia viva de los animales del mundo entero',
    splash: {
      loading: 'Preparando tu expedición por la Amazonía y los mares...',
      ready: '¡Nuestro mono guía está listo para explorar!',
      subtitle:
        'Descubre animales de la A a la Z, sus hábitats naturales y curiosidades divertidas para todas las edades.',
      startButton: 'Iniciar Expedición',
      continueButton: 'Seguir Explorando',
      madeByPrefix: 'Desarrollado por',
    },
    onboarding: {
      title: '¡Queremos conocerte!',
      subtitle:
        'Cuéntanos un poco sobre ti para personalizar el idioma y tu aventura por el reino animal.',
      nameLabel: 'Tu nombre',
      namePlaceholder: 'Ej.: Sofía',
      ageLabel: 'Tu edad',
      agePlaceholder: 'Ej.: 12',
      countryLabel: 'Tu país',
      countryPlaceholder: 'Ej.: México',
      genderLabel: 'Género',
      languageLabel: 'Idioma preferido',
      submitButton: 'Explorar Animales',
      saveChangesButton: 'Guardar Cambios',
      validationName: 'Por favor, escribe tu nombre para continuar.',
      validationAge: 'Ingresa una edad válida entre 1 y 120 años.',
      validationCountry: 'Por favor, selecciona o escribe tu país.',
      genders: {
        female: 'Femenino',
        male: 'Masculino',
        non_binary: 'No binario',
        prefer_not_to_say: 'Prefiero no decirlo',
      },
    },
    main: {
      greeting: (name) => `¡Hola, ${name}!`,
      greetingDefault: '¡Hola, explorador!',
      exploreSubtitle: 'Elige una letra de la A a la Z o filtra por hábitat y favoritos.',
      alphabetHeading: 'Abecedario Animal (A–Z)',
      alphabetHint: 'Toca una letra para ver todas las especies catalogadas.',
      allLetters: 'Todos',
      animalsCount: (count) =>
        count === 1 ? '1 animal catalogado' : `${count} animales catalogados`,
      letterHeading: (letter) => `Animales con la letra ${letter}`,
      searchPlaceholder: 'Buscar animal, nombre científico o hábitat...',
      clearSearch: 'Limpiar búsqueda',
      searchResultsHeading: (query) => `Resultados para “${query}”`,
      favoritesHeading: 'Tus Animales Favoritos',
      noAnimalsForLetterTitle: (letter) =>
        `¡Vaya! Aún no hay animalitos con la letra ${letter}`,
      noAnimalsForLetterBody: (letter) =>
        `En español, ningún animal de nuestro catálogo comienza con la letra ${letter}. Prueba con otra letra o cambia de idioma en tu perfil para descubrir especies con esta inicial.`,
      noAnimalsForFilterTitle: 'No se encontraron animales aquí',
      noAnimalsForFilterBody:
        'Prueba limpiando la búsqueda o eligiendo otro hábitat para seguir explorando.',
      noFavoritesTitle: 'Aún no tienes animales favoritos',
      noFavoritesBody:
        'Abre la ficha completa de cualquier animal y toca el corazón para guardarlo en tus favoritos.',
      browseAllAction: 'Ver todos los animales',
      resetFiltersAction: 'Limpiar filtros',
      openProfile: 'Perfil',
      openAbout: 'Acerca de',
      backToList: 'Volver a la lista',
      installApp: 'Instalar App',
      installIOS: 'Instalar en iOS',
      offlineBanner: 'Modo sin conexión — catálogo completo guardado disponible.',
      showMore: (remaining) => `Mostrar más animales (${remaining} restantes)`,
    },
    filters: {
      all: 'Todos',
      favorites: 'Favoritos',
      amazon_forest: 'Amazonía y Bosques',
      ocean_marine: 'Océanos y Mares',
      savanna_desert: 'Sabana y Desierto',
      mountains_polar: 'Montañas y Polos',
    },
    detail: {
      favoriteAdd: 'Favorito',
      favoriteRemove: 'En favoritos',
      scientificName: 'Nombre científico',
      galleryTitle: 'Galería de la Especie',
      photoLabel: (i, t) => `Foto ${i} de ${t}`,
      aboutTitle: 'Todo sobre este animal',
      wikiLiveNote: 'Resumen complementado con Wikipedia',
      habitatTitle: 'Hábitat Natural y Distribución',
      regionsLabel: 'Dónde vive',
      dietLabel: 'Alimentación',
      lifespanLabel: 'Esperanza de vida',
      sizeLabel: 'Tamaño promedio',
      taxonomyTitle: 'Clasificación Científica',
      classLabel: 'Clase',
      orderLabel: 'Orden',
      familyLabel: 'Familia',
      conservationLabel: 'Conservación (UICN)',
      curiositiesTitle: 'Curiosidades Divertidas',
      wikipediaReferencePrefix: 'Referencia: Wikipedia',
      wikipediaOpenLink: 'Abrir artículo en Wikipedia',
      closeDetail: 'Cerrar ficha',
    },
    about: {
      title: 'Acerca de Animalls',
      missionHeading: 'Nuestra Misión',
      missionBody:
        'Animalls acerca a personas de todas las edades a la biodiversidad del planeta — desde la selva amazónica hasta las aguas cristalinas de los mares — celebrando cada especie con precisión científica y alegría.',
      developerHeading: 'Desarrollo',
      developerName: 'Carla Evelyn',
      developerRole: 'Creadora y Desarrolladora de Animalls',
      developerNote:
        'Proyecto educativo desarrollado por Carla Evelyn. No se publican canales oficiales de contacto en esta aplicación.',
      sourcesHeading: 'Fuentes y Catalogación',
      sourcesBody:
        'Los datos taxonómicos, hábitats y descripciones están cuidadosamente catalogados y referenciados en Wikipedia en portugués, inglés y español.',
      profileSectionHeading: 'Tu Perfil de Explorador',
      editProfileButton: 'Editar perfil e idioma',
      closeButton: 'Cerrar',
    },
    conservation: {
      LC: 'Preocupación Menor (LC)',
      NT: 'Casi Amenazada (NT)',
      VU: 'Vulnerable (VU)',
      EN: 'En Peligro (EN)',
      CR: 'En Peligro Crítico (CR)',
      EX: 'Extinto (EX)',
      DD: 'Datos Insuficientes (DD)',
      DOM: 'Doméstico',
      MYTH: 'Ser Mitológico',
    },
    biomes: {
      amazon_forest: 'Amazonía y Bosques',
      ocean_marine: 'Océanos y Mares',
      savanna_desert: 'Sabana y Desierto',
      mountains_polar: 'Montañas y Polos',
    },
  },
};

export const COUNTRIES_LIST = [
  'Brasil',
  'Portugal',
  'Argentina',
  'México',
  'Colômbia',
  'Chile',
  'Peru',
  'Espanha',
  'Estados Unidos',
  'Canadá',
  'Reino Unido',
  'França',
  'Alemanha',
  'Itália',
  'Japão',
  'Austrália',
  'África do Sul',
  'Angola',
  'Moçambique',
  'Outro',
];

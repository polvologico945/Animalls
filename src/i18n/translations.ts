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
    familiesPolicyHeading: string;
    familiesPolicyBody: string;
    profileSectionHeading: string;
    editProfileButton: string;
    closeButton: string;
  };
  nav: {
    catalog: string;
    games: string;
  };
  games: {
    sectionTitle: string;
    sectionSubtitle: string;
    playNow: string;
    backToHub: string;
    restart: string;
    tryAgain: string;
    muteSound: string;
    enableSound: string;
    tabs: {
      hub: string;
      memory: string;
      game2048: string;
      viva: string;
    };
    memory: {
      title: string;
      subtitle: string;
      cardMeta: (maxLevel: number) => string;
      cardDescription: string;
      levelLabel: string;
      maxTierNote: string;
      pairsFound: string;
      chancesLeft: string;
      movesLabel: string;
      stageShort: (stage: number) => string;
      winTitle: (level: number) => string;
      winNextBody: (addedPairs: number, nextCards: number) => string;
      winMaxBody: (cards: number) => string;
      lossTitle: string;
      lossBody: string;
      nextLevelButton: (addedPairs: number) => string;
      playMaxAgainButton: string;
      hiddenCardLabel: (index: number) => string;
      rewardExtraChancesBtn: string;
      rewardReviveBtn: string;
    };
    game2048: {
      subtitle: string;
      cardMeta: (bestScore: number) => string;
      cardDescription: string;
      score: string;
      best: string;
      undo: string;
      winTitle: string;
      winBody: string;
      keepPlaying: string;
      gameOverTitle: string;
      gameOverScore: (score: number) => string;
      controlsHint: string;
      moveUp: string;
      moveDown: string;
      moveLeft: string;
      moveRight: string;
      rewardExtraMoveBtn: string;
      rewardGrantedNotice: string;
    };
    viva: {
      title: string;
      eyebrow: string;
      kicker: string;
      cardMeta: (bestSeeds: number) => string;
      cardDescription: string;
      introTitle: string;
      introBody: string;
      startButton: string;
      tinyCopy: string;
      missionLabel: (round: number) => string;
      chooseAction: string;
      yourCare: string;
      planet: string;
      people: string;
      resources: string;
      bestKicker: string;
      learnKicker: string;
      nextMission: string;
      seeMyCity: string;
      missionComplete: string;
      seedsOfTomorrow: string;
      shareButton: string;
      playAgain: string;
      shareSuccess: string;
      shareFallback: string;
      footerTagline: string;
    };
  };
  ads: {
    adLabel: string;
    adBadge: string;
    closeAd: string;
    closeIn: (seconds: number) => string;
    familySafeLabel: string;
    familiesRatingBadge: string;
    miniBannerLabel: string;
    demoSlotNotice: string;
    reasons: {
      animals_viewed: string;
      browse_time: string;
      loss_2048: string;
      loss_memory: string;
    };
    rewarded: {
      dialogTitle: string;
      badge: string;
      cancelEarly: string;
      cancelShort: string;
      readyLabel: string;
      secondsRemaining: (seconds: number) => string;
      memoryGrantLabel: string;
      game2048GrantLabel: string;
      claimButton: (rewardLabel: string) => string;
      waitingButton: (seconds: number) => string;
      optionalNote: string;
    };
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
      familiesPolicyHeading: 'Política para Famílias (Google Play)',
      familiesPolicyBody:
        'Os espaços publicitários seguem a Política para Famílias do Google Play: classificação máxima G (Livre para todas as idades), anúncios não personalizados e intervalo mínimo de 75 segundos entre anúncios em tela cheia.',
      profileSectionHeading: 'Seu Perfil de Explorador',
      editProfileButton: 'Editar perfil e idioma',
      closeButton: 'Fechar',
    },
    nav: {
      catalog: 'Catálogo',
      games: 'Jogos',
    },
    games: {
      sectionTitle: 'Jogos do Animalls',
      sectionSubtitle:
        'Divirta-se e exercite a memória, a lógica e o cuidado com o planeta em qualquer tela.',
      playNow: 'Jogar agora',
      backToHub: 'Voltar aos jogos',
      restart: 'Reiniciar',
      tryAgain: 'Tentar novamente',
      muteSound: 'Desativar sons',
      enableSound: 'Ativar sons',
      tabs: {
        hub: 'Todos os Jogos',
        memory: 'Jogo da Memória',
        game2048: '2048',
        viva: 'Viva o Amanhã',
      },
      memory: {
        title: 'Jogo da Memória Animal',
        subtitle: 'Começa com 6 cartas e sobe em pares: +2, +3, +4, +4, +8 (máx. 48)',
        cardMeta: (maxLevel) => `Fase máxima desbloqueada: ${maxLevel} · 6 a 48 cartas`,
        cardDescription:
          'Encontre pares de bichos do nosso catálogo. A cada vitória o desafio cresce (+2, +3, +4, +4, +8 pares) até estabilizar no tabuleiro máximo.',
        levelLabel: 'Fase',
        maxTierNote: 'Máximo',
        pairsFound: 'Pares',
        chancesLeft: 'Chances',
        movesLabel: 'Jogadas',
        stageShort: (stage) => `F${stage}`,
        winTitle: (level) => `Fase ${level} concluída!`,
        winNextBody: (addedPairs, nextCards) =>
          `Mandou bem! Na próxima fase entram +${addedPairs} pares (${nextCards} cartas no tabuleiro).`,
        winMaxBody: (cards) =>
          `Incrível! Você dominou o tabuleiro máximo de ${cards} cartas (limite +8 pares).`,
        lossTitle: 'Suas chances acabaram nesta rodada',
        lossBody: 'Não desanime! Embaralhe novamente e tente memorizar onde cada bichinho está.',
        nextLevelButton: (addedPairs) => `Próxima fase (+${addedPairs} pares)`,
        playMaxAgainButton: 'Jogar fase máxima novamente',
        hiddenCardLabel: (index) => `Carta fechada ${index}`,
        rewardExtraChancesBtn: '+2 chances (Anúncio)',
        rewardReviveBtn: 'Assistir anúncio (+2 chances)',
      },
      game2048: {
        subtitle: 'Deslize e combine peças até alcançar 2048',
        cardMeta: (bestScore) => `Recorde atual: ${bestScore} pontos · 4×4`,
        cardDescription:
          'Junte peças iguais para evoluir da formiga até a Amazônia 2048. Jogue deslizando o dedo no celular ou pelas setas do teclado.',
        score: 'Pontos',
        best: 'Recorde',
        undo: 'Desfazer',
        winTitle: 'Você chegou a 2048!',
        winBody: 'Parabéns! Você pode continuar jogando para bater um recorde ainda maior.',
        keepPlaying: 'Continuar jogando',
        gameOverTitle: 'Fim de jogo',
        gameOverScore: (score) => `Sem movimentos disponíveis. Pontuação final: ${score}`,
        controlsHint: 'Deslize no tabuleiro, use as setas / WASD ou toque nos botões abaixo.',
        moveUp: 'Mover para cima',
        moveDown: 'Mover para baixo',
        moveLeft: 'Mover para a esquerda',
        moveRight: 'Mover para a direita',
        rewardExtraMoveBtn: '1 jogada extra / desfazer (Anúncio)',
        rewardGrantedNotice: 'Recompensa aplicada! Você ganhou 1 jogada extra.',
      },
      viva: {
        title: 'Viva — O Jogo do Amanhã',
        eyebrow: 'ESG PARA PEQUENOS FUTUROS',
        kicker: 'Um jogo de 1 minuto',
        cardMeta: (bestSeeds) => `Recorde: ${bestSeeds} sementes de futuro · 4 missões`,
        cardDescription:
          'Faça escolhas gentis para cuidar do planeta, das pessoas e dos recursos da cidade enquanto sua árvore floresce.',
        introTitle: 'Uma cidade cresce com você.',
        introBody:
          'Faça escolhas para deixar este cantinho do mundo mais leve, justo e vivo.',
        startButton: 'Começar a cuidar',
        tinyCopy: '4 pequenas missões · sem respostas assustadoras',
        missionLabel: (round) => `MISSÃO ${String(round).padStart(2, '0')}`,
        chooseAction: 'Escolha uma ação',
        yourCare: 'Seu cuidado',
        planet: 'planeta',
        people: 'pessoas',
        resources: 'recursos',
        bestKicker: 'ESCOLHA QUE FLORESCE',
        learnKicker: 'TODA ESCOLHA ENSINA',
        nextMission: 'Próxima missão',
        seeMyCity: 'Ver minha cidade',
        missionComplete: 'MISSÃO CUMPRIDA',
        seedsOfTomorrow: 'sementes de futuro',
        shareButton: 'Compartilhar resultado',
        playAgain: 'Jogar de novo',
        shareSuccess: 'Pronto! Resultado copiado ou pronto para compartilhar.',
        shareFallback: 'Copie o endereço desta página para compartilhar seu resultado.',
        footerTagline: 'escolhas pequenas, futuros enormes',
      },
    },
    ads: {
      adLabel: 'Espaço publicitário',
      adBadge: 'Anúncio',
      closeAd: 'Fechar anúncio',
      closeIn: (seconds) => `Fechar em ${seconds}s`,
      familySafeLabel: 'Anúncio seguro para todas as idades',
      familiesRatingBadge: 'Classificação G (Livre) · Política para Famílias',
      miniBannerLabel: 'Mini anúncio rotativo',
      demoSlotNotice: 'Espaço pronto para integração AdMob na Play Store.',
      reasons: {
        animals_viewed: 'Exibido após explorar 5 animais',
        browse_time: 'Pausa após 4 minutos de navegação',
        loss_2048: 'Intervalo após partida do 2048',
        loss_memory: 'Intervalo após 2 tentativas na Memória',
      },
      rewarded: {
        dialogTitle: 'Anúncio recompensado opcional',
        badge: 'Recompensa',
        cancelEarly: 'Cancelar sem recompensa',
        cancelShort: 'Cancelar',
        readyLabel: 'Pronto para resgatar!',
        secondsRemaining: (seconds) => `Faltam ${seconds}s`,
        memoryGrantLabel: '+2 chances no Jogo da Memória',
        game2048GrantLabel: '1 jogada extra / desfazer no 2048',
        claimButton: (rewardLabel) => `Resgatar: ${rewardLabel}`,
        waitingButton: (seconds) => `Aguarde ${seconds}s para resgatar`,
        optionalNote: 'Opcional · zera o cooldown',
      },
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
      familiesPolicyHeading: 'Google Play Families Policy',
      familiesPolicyBody:
        'Ad placements comply with Google Play Families Policy: max content rating G (General Audiences), non-personalized ads only, and a minimum 75-second cooldown between full-screen ads.',
      profileSectionHeading: 'Your Explorer Profile',
      editProfileButton: 'Edit profile & language',
      closeButton: 'Close',
    },
    nav: {
      catalog: 'Catalog',
      games: 'Games',
    },
    games: {
      sectionTitle: 'Animalls Games',
      sectionSubtitle:
        'Play memory, logic, and sustainability games designed for every screen size.',
      playNow: 'Play now',
      backToHub: 'Back to games',
      restart: 'Restart',
      tryAgain: 'Try again',
      muteSound: 'Mute sounds',
      enableSound: 'Enable sounds',
      tabs: {
        hub: 'All Games',
        memory: 'Memory Game',
        game2048: '2048',
        viva: 'Viva Tomorrow',
      },
      memory: {
        title: 'Animal Memory Game',
        subtitle: 'Starts at 6 cards and grows in pairs: +2, +3, +4, +4, +8 (max 48)',
        cardMeta: (maxLevel) => `Highest stage unlocked: ${maxLevel} · 6 to 48 cards`,
        cardDescription:
          'Match animal pairs from our wildlife encyclopedia. Each win scales the board (+2, +3, +4, +4, +8 pairs) up to the max 48-card cap.',
        levelLabel: 'Stage',
        maxTierNote: 'Max',
        pairsFound: 'Pairs',
        chancesLeft: 'Chances',
        movesLabel: 'Moves',
        stageShort: (stage) => `S${stage}`,
        winTitle: (level) => `Stage ${level} cleared!`,
        winNextBody: (addedPairs, nextCards) =>
          `Great memory! Next stage adds +${addedPairs} pairs (${nextCards} cards total).`,
        winMaxBody: (cards) =>
          `Amazing! You mastered the maximum ${cards}-card board (+8 pair cap).`,
        lossTitle: 'Out of chances this round',
        lossBody: 'Keep going! Shuffle a fresh board and match every animal pair.',
        nextLevelButton: (addedPairs) => `Next stage (+${addedPairs} pairs)`,
        playMaxAgainButton: 'Play max stage again',
        hiddenCardLabel: (index) => `Hidden card ${index}`,
        rewardExtraChancesBtn: '+2 chances (Ad)',
        rewardReviveBtn: 'Watch ad (+2 chances)',
      },
      game2048: {
        subtitle: 'Slide and merge wildlife tiles up to 2048',
        cardMeta: (bestScore) => `Best score: ${bestScore} pts · 4×4`,
        cardDescription:
          'Combine matching numbers to evolve tiles all the way to 2048. Swipe on touchscreens or use arrow keys / WASD.',
        score: 'Score',
        best: 'Best',
        undo: 'Undo',
        winTitle: 'You reached 2048!',
        winBody: 'Awesome work! Keep playing to climb even higher.',
        keepPlaying: 'Keep playing',
        gameOverTitle: 'Game Over',
        gameOverScore: (score) => `No valid moves left. Final score: ${score}`,
        controlsHint: 'Swipe on the board, use Arrow keys / WASD, or tap the buttons below.',
        moveUp: 'Move up',
        moveDown: 'Move down',
        moveLeft: 'Move left',
        moveRight: 'Move right',
        rewardExtraMoveBtn: '1 extra move / undo (Ad)',
        rewardGrantedNotice: 'Reward claimed! You received 1 extra move.',
      },
      viva: {
        title: 'Viva — Game of Tomorrow',
        eyebrow: 'ESG FOR BRIGHT FUTURES',
        kicker: 'A 1-minute game',
        cardMeta: (bestSeeds) => `Best: ${bestSeeds} seeds of tomorrow · 4 missions`,
        cardDescription:
          'Make thoughtful everyday choices to care for the planet, people, and shared resources while your city blossoms.',
        introTitle: 'A city grows with you.',
        introBody:
          'Make choices that leave this corner of the world lighter, fairer, and full of life.',
        startButton: 'Start caring',
        tinyCopy: '4 gentle missions · no scary answers',
        missionLabel: (round) => `MISSION ${String(round).padStart(2, '0')}`,
        chooseAction: 'Choose an action',
        yourCare: 'Your care',
        planet: 'planet',
        people: 'people',
        resources: 'resources',
        bestKicker: 'A CHOICE THAT BLOOMS',
        learnKicker: 'EVERY CHOICE TEACHES',
        nextMission: 'Next mission',
        seeMyCity: 'See my city',
        missionComplete: 'MISSION COMPLETE',
        seedsOfTomorrow: 'seeds of tomorrow',
        shareButton: 'Share result',
        playAgain: 'Play again',
        shareSuccess: 'Ready! Your result is copied or ready to share.',
        shareFallback: 'Copy this page URL to share your score.',
        footerTagline: 'small choices, huge tomorrows',
      },
    },
    ads: {
      adLabel: 'Sponsored advertisement',
      adBadge: 'Ad',
      closeAd: 'Close ad',
      closeIn: (seconds) => `Close in ${seconds}s`,
      familySafeLabel: 'Family-safe ad for all ages',
      familiesRatingBadge: 'Rated G (General) · Google Play Families',
      miniBannerLabel: 'Rotating mini ad banner',
      demoSlotNotice: 'AdMob-ready placeholder slot for Google Play release.',
      reasons: {
        animals_viewed: 'Shown after exploring 5 animals',
        browse_time: 'Break after 4 minutes of browsing',
        loss_2048: 'Intermission after a 2048 round',
        loss_memory: 'Intermission after 2 Memory attempts',
      },
      rewarded: {
        dialogTitle: 'Optional rewarded ad',
        badge: 'Reward',
        cancelEarly: 'Cancel without reward',
        cancelShort: 'Cancel',
        readyLabel: 'Ready to claim!',
        secondsRemaining: (seconds) => `${seconds}s left`,
        memoryGrantLabel: '+2 chances in Memory Game',
        game2048GrantLabel: '1 extra move / undo in 2048',
        claimButton: (rewardLabel) => `Claim: ${rewardLabel}`,
        waitingButton: (seconds) => `Wait ${seconds}s to claim`,
        optionalNote: 'Optional · resets cooldown',
      },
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
      familiesPolicyHeading: 'Política para Familias (Google Play)',
      familiesPolicyBody:
        'Los espacios publicitarios cumplen la Política para Familias de Google Play: clasificación máxima G (para todo público), anuncios no personalizados y un descanso mínimo de 75 segundos entre anuncios de pantalla completa.',
      profileSectionHeading: 'Tu Perfil de Explorador',
      editProfileButton: 'Editar perfil e idioma',
      closeButton: 'Cerrar',
    },
    nav: {
      catalog: 'Catálogo',
      games: 'Juegos',
    },
    games: {
      sectionTitle: 'Juegos de Animalls',
      sectionSubtitle:
        'Diviértete entrenando memoria, lógica y cuidado del planeta en cualquier pantalla.',
      playNow: 'Jugar ahora',
      backToHub: 'Volver a juegos',
      restart: 'Reiniciar',
      tryAgain: 'Intentar de nuevo',
      muteSound: 'Silenciar sonidos',
      enableSound: 'Activar sonidos',
      tabs: {
        hub: 'Todos los Juegos',
        memory: 'Memoria',
        game2048: '2048',
        viva: 'Viva el Mañana',
      },
      memory: {
        title: 'Juego de Memoria Animal',
        subtitle: 'Empieza con 6 cartas y sube en pares: +2, +3, +4, +4, +8 (máx. 48)',
        cardMeta: (maxLevel) => `Fase máxima desbloqueada: ${maxLevel} · 6 a 48 cartas`,
        cardDescription:
          'Encuentra parejas de animales del catálogo. Con cada victoria aumenta en +2, +3, +4, +4 y +8 pares hasta el límite de 48 cartas.',
        levelLabel: 'Fase',
        maxTierNote: 'Máximo',
        pairsFound: 'Pares',
        chancesLeft: 'Intentos',
        movesLabel: 'Jugadas',
        stageShort: (stage) => `F${stage}`,
        winTitle: (level) => `¡Fase ${level} completada!`,
        winNextBody: (addedPairs, nextCards) =>
          `¡Excelente! La siguiente fase suma +${addedPairs} pares (${nextCards} cartas).`,
        winMaxBody: (cards) =>
          `¡Increíble! Dominaste el tablero máximo de ${cards} cartas (límite +8 pares).`,
        lossTitle: 'Se acabaron los intentos en esta ronda',
        lossBody: '¡Inténtalo de nuevo! Mezcla las cartas y encuentra cada pareja.',
        nextLevelButton: (addedPairs) => `Siguiente fase (+${addedPairs} pares)`,
        playMaxAgainButton: 'Jugar fase máxima otra vez',
        hiddenCardLabel: (index) => `Carta oculta ${index}`,
        rewardExtraChancesBtn: '+2 intentos (Anuncio)',
        rewardReviveBtn: 'Ver anuncio (+2 intentos)',
      },
      game2048: {
        subtitle: 'Desliza y combina fichas hasta llegar a 2048',
        cardMeta: (bestScore) => `Mejor puntaje: ${bestScore} pts · 4×4`,
        cardDescription:
          'Une fichas iguales para avanzar hasta 2048. Desliza con el dedo en celular o usa las flechas del teclado.',
        score: 'Puntos',
        best: 'Récord',
        undo: 'Deshacer',
        winTitle: '¡Llegaste a 2048!',
        winBody: '¡Felicidades! Puedes seguir jugando para superar tu récord.',
        keepPlaying: 'Seguir jugando',
        gameOverTitle: 'Fin del juego',
        gameOverScore: (score) => `Sin movimientos posibles. Puntaje final: ${score}`,
        controlsHint: 'Desliza en el tablero, usa las flechas / WASD o los botones de abajo.',
        moveUp: 'Mover arriba',
        moveDown: 'Mover abajo',
        moveLeft: 'Mover izquierda',
        moveRight: 'Mover derecha',
        rewardExtraMoveBtn: '1 jugada extra / deshacer (Anuncio)',
        rewardGrantedNotice: '¡Recompensa aplicada! Ganaste 1 jugada extra.',
      },
      viva: {
        title: 'Viva — El Juego del Mañana',
        eyebrow: 'ESG PARA PEQUEÑOS FUTUROS',
        kicker: 'Un juego de 1 minuto',
        cardMeta: (bestSeeds) => `Récord: ${bestSeeds} semillas de futuro · 4 misiones`,
        cardDescription:
          'Toma decisiones amables para cuidar el planeta, las personas y los recursos mientras tu ciudad florece.',
        introTitle: 'Una ciudad crece contigo.',
        introBody:
          'Toma decisiones para dejar este rincón del mundo más ligero, justo y lleno de vida.',
        startButton: 'Empezar a cuidar',
        tinyCopy: '4 pequeñas misiones · sin respuestas que asusten',
        missionLabel: (round) => `MISIÓN ${String(round).padStart(2, '0')}`,
        chooseAction: 'Elige una acción',
        yourCare: 'Tu cuidado',
        planet: 'planeta',
        people: 'personas',
        resources: 'recursos',
        bestKicker: 'ELECCIÓN QUE FLORECE',
        learnKicker: 'CADA ELECCIÓN ENSEÑA',
        nextMission: 'Siguiente misión',
        seeMyCity: 'Ver mi ciudad',
        missionComplete: 'MISIÓN CUMPLIDA',
        seedsOfTomorrow: 'semillas de futuro',
        shareButton: 'Compartir resultado',
        playAgain: 'Jugar de nuevo',
        shareSuccess: '¡Listo! Resultado copiado o listo para compartir.',
        shareFallback: 'Copia el enlace de esta página para compartir tu resultado.',
        footerTagline: 'pequeñas decisiones, grandes mañanas',
      },
    },
    ads: {
      adLabel: 'Espacio publicitario',
      adBadge: 'Anuncio',
      closeAd: 'Cerrar anuncio',
      closeIn: (seconds) => `Cerrar en ${seconds}s`,
      familySafeLabel: 'Anuncio seguro para todas las edades',
      familiesRatingBadge: 'Clasificación G (Todo público) · Familias',
      miniBannerLabel: 'Mini anuncio rotativo',
      demoSlotNotice: 'Espacio listo para integrar AdMob en Google Play.',
      reasons: {
        animals_viewed: 'Mostrado tras explorar 5 animales',
        browse_time: 'Pausa tras 4 minutos de navegación',
        loss_2048: 'Pausa tras una partida de 2048',
        loss_memory: 'Pausa tras 2 intentos en Memoria',
      },
      rewarded: {
        dialogTitle: 'Anuncio recompensado opcional',
        badge: 'Recompensa',
        cancelEarly: 'Cancelar sin recompensa',
        cancelShort: 'Cancelar',
        readyLabel: '¡Listo para reclamar!',
        secondsRemaining: (seconds) => `Faltan ${seconds}s`,
        memoryGrantLabel: '+2 intentos en Memoria',
        game2048GrantLabel: '1 jugada extra / deshacer en 2048',
        claimButton: (rewardLabel) => `Reclamar: ${rewardLabel}`,
        waitingButton: (seconds) => `Espera ${seconds}s para reclamar`,
        optionalNote: 'Opcional · reinicia espera',
      },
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

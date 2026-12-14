import type { Language, LocalizedText } from '../types';

export interface VivaChoice {
  id: number;
  label: LocalizedText;
  color: string;
  impact: [number, number, number]; // [planet, people, resources]
  best?: boolean;
  message: LocalizedText;
  detail: LocalizedText;
}

export interface VivaChallenge {
  id: string;
  category: LocalizedText;
  icon: string;
  title: LocalizedText;
  text: LocalizedText;
  choices: VivaChoice[];
}

export interface VivaResult {
  score: number;
  maxScore: number;
  impact: [number, number, number];
  guardian: LocalizedText;
  description: LocalizedText;
}

/**
 * Faithful trilingual adaptation of Carla Evelyn's "Viva — O jogo do amanhã"
 * (https://github.com/polvologico945/viva-o-amanha), preserving the exact original
 * Brazilian Portuguese missions, impacts, messages, and guardian titles.
 */
export const VIVA_CHALLENGES: VivaChallenge[] = [
  {
    id: 'viva-planet',
    category: { 'pt-BR': 'PLANETA', en: 'PLANET', es: 'PLANETA' },
    icon: '♺',
    title: {
      'pt-BR': 'Depois da festa, sobrou um monte de coisa.',
      en: 'After the party, lots of things were left behind.',
      es: 'Después de la fiesta, sobraron muchas cosas.',
    },
    text: {
      'pt-BR': 'Qual escolha deixa menos lixo no caminho?',
      en: 'Which choice leaves less waste behind?',
      es: '¿Qué elección deja menos basura en el camino?',
    },
    choices: [
      {
        id: 0,
        label: {
          'pt-BR': 'Juntar tudo num saco só',
          en: 'Throw everything into a single trash bag',
          es: 'Juntar todo en una sola bolsa',
        },
        color: '#d97071',
        impact: [0, 0, 0],
        message: {
          'pt-BR': 'Ainda dá para cuidar melhor',
          en: 'We can care even better',
          es: 'Aún podemos cuidar mejor',
        },
        detail: {
          'pt-BR':
            'Quando misturamos tudo, fica bem mais difícil reaproveitar o que ainda tem valor.',
          en: 'When we mix everything together, it gets much harder to reuse what still has value.',
          es: 'Cuando mezclamos todo, es mucho más difícil reutilizar lo que aún tiene valor.',
        },
      },
      {
        id: 1,
        label: {
          'pt-BR': 'Reutilizar pratos e separar o que pode virar outra coisa',
          en: 'Reuse plates and sort what can be turned into something new',
          es: 'Reutilizar platos y separar lo que puede transformarse',
        },
        color: '#4e996e',
        impact: [2, 1, 1],
        best: true,
        message: {
          'pt-BR': 'Você ajudou a cidade a respirar',
          en: 'You helped the city breathe',
          es: 'Ayudaste a la ciudad a respirar',
        },
        detail: {
          'pt-BR':
            'Reutilizar e separar diminui o desperdício e deixa os materiais no caminho certo.',
          en: 'Reusing and sorting cuts waste and keeps materials on the right path.',
          es: 'Reutilizar y separar reduce el desperdicio y lleva los materiales al lugar correcto.',
        },
      },
      {
        id: 2,
        label: {
          'pt-BR': 'Jogar fora antes que o vento leve',
          en: 'Toss it away before the wind blows it',
          es: 'Tirarlo antes de que se lo lleve el viento',
        },
        color: '#ecaa55',
        impact: [0, 0, 1],
        message: {
          'pt-BR': 'O vento não resolve tudo',
          en: 'The wind does not solve everything',
          es: 'El viento no lo resuelve todo',
        },
        detail: {
          'pt-BR': 'Lixo fora do lugar pode chegar aos rios e machucar animais.',
          en: 'Litter out of place can reach rivers and harm wildlife.',
          es: 'La basura fuera de lugar puede llegar a los ríos y lastimar animales.',
        },
      },
    ],
  },
  {
    id: 'viva-people',
    category: { 'pt-BR': 'PESSOAS', en: 'PEOPLE', es: 'PERSONAS' },
    icon: '☀',
    title: {
      'pt-BR': 'O bairro ganhou espaço para uma nova praça.',
      en: 'The neighborhood got space for a brand new square.',
      es: 'El barrio ganó espacio para una nueva plaza.',
    },
    text: {
      'pt-BR': 'Como ela pode ser boa para mais gente?',
      en: 'How can it be welcoming for more people?',
      es: '¿Cómo puede ser mejor para más personas?',
    },
    choices: [
      {
        id: 0,
        label: {
          'pt-BR': 'Fazer rápido, sem perguntar para ninguém',
          en: 'Build it fast without asking anyone',
          es: 'Hacerla rápido sin preguntar a nadie',
        },
        color: '#d97071',
        impact: [0, 0, 0],
        message: {
          'pt-BR': 'Ouvir também é cuidar',
          en: 'Listening is also caring',
          es: 'Escuchar también es cuidar',
        },
        detail: {
          'pt-BR': 'Quem usa uma praça todos os dias sabe o que faz falta nela.',
          en: 'The people who use a park every day know what is missing there.',
          es: 'Quienes usan la plaza cada día saben qué hace falta en ella.',
        },
      },
      {
        id: 1,
        label: {
          'pt-BR': 'Colocar só brinquedos que parecem legais em foto',
          en: 'Add only toys that look cool in photos',
          es: 'Poner solo juegos que se ven bien en fotos',
        },
        color: '#ecaa55',
        impact: [0, 1, 0],
        message: {
          'pt-BR': 'A praça pode ir além',
          en: 'The square can go even further',
          es: 'La plaza puede ir más allá',
        },
        detail: {
          'pt-BR':
            'Uma praça bonita pode ser ainda melhor quando todos conseguem usar e aproveitar.',
          en: 'A pretty square becomes even better when everyone can comfortably enjoy it.',
          es: 'Una plaza bonita es aún mejor cuando todas las personas pueden disfrutarla.',
        },
      },
      {
        id: 2,
        label: {
          'pt-BR': 'Ouvir o bairro e criar sombra, acesso e brincadeiras para todos',
          en: 'Listen to neighbors and create shade, accessibility, and play for all',
          es: 'Escuchar al barrio y crear sombra, acceso y juegos para todos',
        },
        color: '#e68154',
        impact: [1, 2, 1],
        best: true,
        message: {
          'pt-BR': 'A praça virou um abraço',
          en: 'The square became a warm hug',
          es: 'La plaza se volvió un abrazo',
        },
        detail: {
          'pt-BR':
            'Quando crianças, idosos e pessoas com deficiência participam, a praça fica mais justa e acolhedora.',
          en: 'When children, elders, and people with disabilities take part, the square becomes fairer and kinder.',
          es: 'Cuando niños, mayores y personas con discapacidad participan, la plaza es más justa y acogedora.',
        },
      },
    ],
  },
  {
    id: 'viva-resources',
    category: { 'pt-BR': 'RECURSOS', en: 'RESOURCES', es: 'RECURSOS' },
    icon: '≈',
    title: {
      'pt-BR': 'A torneira da escola não para de pingar.',
      en: 'The school faucet will not stop dripping.',
      es: 'El grifo de la escuela no deja de gotear.',
    },
    text: {
      'pt-BR': 'Qual é a melhor primeira atitude?',
      en: 'What is the best first step?',
      es: '¿Cuál es la mejor primera actitud?',
    },
    choices: [
      {
        id: 0,
        label: {
          'pt-BR': 'Fechar bem e avisar para consertar logo',
          en: 'Turn it off tightly and ask someone to fix it soon',
          es: 'Cerrarlo bien y avisar para que lo reparen pronto',
        },
        color: '#5697ba',
        impact: [1, 1, 2],
        best: true,
        message: {
          'pt-BR': 'Cada gota ganhou um futuro',
          en: 'Every drop gained a future',
          es: 'Cada gota ganó un futuro',
        },
        detail: {
          'pt-BR':
            'Consertar vazamentos evita desperdício. Água limpa é preciosa para pessoas, plantas e animais.',
          en: 'Fixing leaks prevents waste. Clean water is precious for people, plants, and animals.',
          es: 'Reparar fugas evita el desperdicio. El agua limpia es valiosa para personas, plantas y animales.',
        },
      },
      {
        id: 1,
        label: {
          'pt-BR': 'Deixar pingando, pois é só uma gotinha',
          en: 'Leave it dripping, it is just a tiny drop',
          es: 'Dejarlo goteando, total es solo una gotita',
        },
        color: '#d97071',
        impact: [0, 0, 0],
        message: {
          'pt-BR': 'Gotinhas também contam',
          en: 'Tiny drops count too',
          es: 'Las gotitas también cuentan',
        },
        detail: {
          'pt-BR':
            'Uma pequena gota repetida todos os dias pode virar muita água desperdiçada.',
          en: 'A small drop repeated every day can turn into a lot of wasted water.',
          es: 'Una pequeña gota repetida todos los días se convierte en mucha agua desperdiciada.',
        },
      },
      {
        id: 2,
        label: {
          'pt-BR': 'Encher baldes sem saber se vai usar',
          en: 'Fill buckets without knowing if they will be used',
          es: 'Llenar baldes sin saber si se usarán',
        },
        color: '#ecaa55',
        impact: [0, 0, 1],
        message: {
          'pt-BR': 'Guardar sem necessidade não ajuda',
          en: 'Storing unnecessarily does not help',
          es: 'Guardar sin necesidad no ayuda',
        },
        detail: {
          'pt-BR': 'O melhor é usar a água com consciência e evitar que ela se perca.',
          en: 'The best way is to use water mindfully and stop it from being lost.',
          es: 'Lo mejor es usar el agua con conciencia y evitar que se pierda.',
        },
      },
    ],
  },
  {
    id: 'viva-future',
    category: { 'pt-BR': 'FUTURO', en: 'FUTURE', es: 'FUTURO' },
    icon: '↗',
    title: {
      'pt-BR': 'A biblioteca quer levar livros para outro bairro.',
      en: 'The library wants to deliver books to another neighborhood.',
      es: 'La biblioteca quiere llevar libros a otro barrio.',
    },
    text: {
      'pt-BR': 'Qual plano faz a viagem ser mais inteligente?',
      en: 'Which plan makes the trip smarter?',
      es: '¿Qué plan hace el viaje más inteligente?',
    },
    choices: [
      {
        id: 0,
        label: {
          'pt-BR': 'Fazer muitas viagens pequenas de carro',
          en: 'Make lots of small car trips',
          es: 'Hacer muchos viajes pequeños en auto',
        },
        color: '#d97071',
        impact: [0, 0, 0],
        message: {
          'pt-BR': 'Juntos chegamos melhor',
          en: 'Together we go further',
          es: 'Juntos llegamos mejor',
        },
        detail: {
          'pt-BR':
            'Várias viagens vazias usam mais combustível e deixam mais fumaça no ar.',
          en: 'Many half-empty trips burn more fuel and put more smoke in the air.',
          es: 'Varios viajes casi vacíos usan más combustible y dejan más humo en el aire.',
        },
      },
      {
        id: 1,
        label: {
          'pt-BR':
            'Agrupar as entregas e usar uma rota segura, com bicicleta de carga quando der',
          en: 'Group deliveries on a safe route, using a cargo bike whenever possible',
          es: 'Agrupar las entregas y usar una ruta segura, con bicicleta de carga cuando sea posible',
        },
        color: '#4e996e',
        impact: [2, 1, 1],
        best: true,
        message: {
          'pt-BR': 'Os livros viajaram mais leves',
          en: 'The books traveled lighter',
          es: 'Los libros viajaron más ligeros',
        },
        detail: {
          'pt-BR':
            'Planejar rotas e usar opções mais limpas reduz a poluição sem deixar ninguém de fora.',
          en: 'Planning routes and choosing cleaner transport cuts pollution without leaving anyone out.',
          es: 'Planificar rutas y usar opciones limpias reduce la contaminación sin dejar a nadie fuera.',
        },
      },
      {
        id: 2,
        label: {
          'pt-BR': 'Entregar só para quem mora mais perto',
          en: 'Deliver only to people who live nearby',
          es: 'Entregar solo a quienes viven más cerca',
        },
        color: '#ecaa55',
        impact: [0, 0, 1],
        message: {
          'pt-BR': 'Conhecimento é para circular',
          en: 'Knowledge is meant to travel',
          es: 'El conocimiento es para circular',
        },
        detail: {
          'pt-BR':
            'Planejar bem ajuda os livros a chegar a mais pessoas, não a menos.',
          en: 'Good planning helps books reach more people, not fewer.',
          es: 'Planificar bien ayuda a que los libros lleguen a más personas, no a menos.',
        },
      },
    ],
  },
];

export function evaluateVivaResult(
  score: number,
  impact: [number, number, number]
): VivaResult {
  const maxScore = VIVA_CHALLENGES.length * 4;
  const percentage = maxScore > 0 ? score / maxScore : 0;

  if (percentage >= 0.8) {
    return {
      score,
      maxScore,
      impact,
      guardian: {
        'pt-BR': 'Guardiã do Amanhã',
        en: 'Guardian of Tomorrow',
        es: 'Guardiana del Mañana',
      },
      description: {
        'pt-BR':
          'Você encontrou jeitos de cuidar da natureza, das pessoas e do que usamos todos os dias.',
        en: 'You found thoughtful ways to care for nature, people, and the resources we share every day.',
        es: 'Encontraste formas de cuidar la naturaleza, las personas y los recursos de cada día.',
      },
    };
  }

  if (percentage >= 0.45) {
    return {
      score,
      maxScore,
      impact,
      guardian: {
        'pt-BR': 'Construtora de Pontes',
        en: 'Bridge Builder',
        es: 'Constructora de Puentes',
      },
      description: {
        'pt-BR':
          'Você fez escolhas que aproximam pessoas e planeta. Cada nova descoberta fortalece sua cidade.',
        en: 'You made choices that bring people and planet closer. Every discovery strengthens your city.',
        es: 'Tomaste decisiones que acercan a las personas y al planeta. Cada descubrimiento fortalece tu ciudad.',
      },
    };
  }

  return {
    score,
    maxScore,
    impact,
    guardian: {
      'pt-BR': 'Semente do Amanhã',
      en: 'Seed of Tomorrow',
      es: 'Semilla del Mañana',
    },
    description: {
      'pt-BR':
        'Você começou a perceber como as suas escolhas podem deixar o mundo mais gentil.',
      en: 'You have started discovering how everyday choices can make the world kinder.',
      es: 'Comenzaste a descubrir cómo tus elecciones pueden hacer el mundo más amable.',
    },
  };
}

export function buildVivaShareText(score: number, language: Language): string {
  if (language === 'en') {
    return `I just played Viva in Animalls and planted ${score} seeds of tomorrow! Sustainability can start through play.`;
  }
  if (language === 'es') {
    return `¡Acabo de jugar Viva en Animalls y planté ${score} semillas de futuro! La sostenibilidad también puede empezar jugando.`;
  }
  return `Acabei de jogar Viva no Animalls e plantei ${score} sementes de futuro! Sustentabilidade também pode começar brincando.`;
}

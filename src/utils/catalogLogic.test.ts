import test from 'node:test';
import assert from 'node:assert/strict';
import { ANIMALS_CATALOG } from '../data/animals';
import {
  ALPHABET,
  countAnimalsByLetter,
  encodeWikiSlug,
  filterAnimals,
  getAnimalInitial,
  getWikipediaUrl,
  normalizeText,
  validateProfileInput,
} from './catalogLogic';

test('catalog has 450+ unique species with verified trilingual fields and Wikipedia slugs', () => {
  assert.ok(
    ANIMALS_CATALOG.length >= 450,
    `Expected at least 450 cataloged species, got ${ANIMALS_CATALOG.length}`
  );
  const seen = new Set<string>();
  for (const animal of ANIMALS_CATALOG) {
    assert.ok(!seen.has(animal.id), `Duplicate animal id: ${animal.id}`);
    seen.add(animal.id);
    assert.ok(animal.names['pt-BR'].length > 0, `Empty pt-BR name for ${animal.id}`);
    assert.ok(animal.names.en.length > 0, `Empty en name for ${animal.id}`);
    assert.ok(animal.names.es.length > 0, `Empty es name for ${animal.id}`);
    assert.ok(
      animal.scientificName.includes(' '),
      `Expected binomial/clade scientific name for ${animal.id}: ${animal.scientificName}`
    );
    assert.equal(animal.curiosities['pt-BR'].length, 3);
    assert.equal(animal.galleryCaptions['pt-BR'].length, 3);
    assert.ok(animal.wikiSlugs['pt-BR'].length > 0);
    assert.ok(animal.wikiSlugs.en.length > 0);
    assert.ok(animal.wikiSlugs.es.length > 0);
  }
});

test('every letter A-Z is richly populated in pt-BR including K, W, X, Y, Z', () => {
  const ptCounts = countAnimalsByLetter(ANIMALS_CATALOG, 'pt-BR', 'all', new Set());
  assert.equal(ALPHABET.length, 26);

  for (const letter of ALPHABET) {
    assert.ok(ptCounts[letter] >= 3, `Expected at least 3 species under letter ${letter}, got ${ptCounts[letter]}`);
  }
  assert.ok(ptCounts['A'] >= 17);
  assert.ok(ptCounts['B'] >= 23);
  assert.ok(ptCounts['C'] >= 36);
  assert.ok(ptCounts['K'] >= 9);
  assert.ok(ptCounts['W'] >= 3);
  assert.ok(ptCounts['X'] >= 12);
  assert.ok(ptCounts['Y'] >= 3);
  assert.ok(ptCounts['Z'] >= 9);
});

test('all key requested species from A to Z are searchable by exact Portuguese name', () => {
  const normalizedNames = new Set(
    ANIMALS_CATALOG.map((a) => normalizeText(a.names['pt-BR']).replace(/[’']/g, "'"))
  );

  const sampleMustHave = [
    'abelha', 'abutre', 'acaro', 'aguia', 'albatroz', 'alce', 'alpaca', 'anaconda', 'anchova', 'andorinha', 'anta', 'antilope', 'aranha', 'arara', 'asno', 'atum', 'avestruz',
    'babuino', 'bacalhau', 'bacuri', 'badejo', 'bagre', 'baiacu', 'baleia', 'barata', 'barbo', 'barracuda', 'beija-flor', 'besouro', 'bem-te-vi', 'bezerro', 'bicho-da-seda', 'bisonte', 'boa', 'bode', 'boi', 'borboleta', 'boto', 'bufalo', 'burro',
    'cabra', 'cachalote', 'cachorro', 'cagado', 'camaleao', 'camarao', 'camelo', 'camundongo', 'canario', 'canguru', 'capivara', 'caracol', 'caranguejo', 'carneiro', 'carrapato', 'cascavel', 'castor', 'cavalo', 'cavalo-marinho', 'cegonha', 'centopeia', 'chimpanze', 'chinchila', 'chita', 'cigarra', 'cisne', 'coala', 'cobra', 'codorna', 'coelho', 'coiote', 'coruja', 'corvo', 'crocodilo', 'cupim', 'cutia',
    'damao', 'dancador', 'degolado', 'degu', 'diablotim', 'diabo-da-tasmania', 'diamante-de-gould', 'dingo', 'dinossauro', 'dodo', 'doninha', 'dourado', 'dragao-de-komodo', 'dragao-do-banhado', 'dragao-voador', 'dromedario', 'dugongo',
    'egua', 'elefante', 'elefante-marinho', 'ema', 'enchova', 'enferrujado', 'enguia', 'enho', 'escaravelho', 'escorpiao', 'escrevedeira', 'esmerilhao', 'espadarte', 'esponja', 'esquilo', 'estorninho', 'estrela-do-mar', 'esturjao',
    'faisao', 'falcao', 'ferreirinho', 'flamingo', 'flautim', 'foca', 'formiga', 'fossa', 'fraca-da-guine', "frango-d'agua", 'freirinha', 'fuinha', 'furao',
    'gafanhoto', 'gaivota', 'galinha', 'galo', 'gamba', 'gamo', 'ganso', 'garca', 'garoupa', 'gato', 'gaviao', 'gazela', 'geco', 'gerbo', 'gibao', 'girafa', 'girino', 'gnu', 'golfinho', 'gorila', 'gralha', 'grifo', 'grilo', 'grou', 'guara', 'guaxinim',
    'hadoque', 'hamster', 'harpia', 'hiena', 'hipopotamo', 'hirax',
    'iaque', 'ibex', 'ibis', 'iguana', 'iguanara', 'impala', 'indicador', 'indri', 'inhacoso', 'inhala', 'inhambu', 'irapua', 'irara', 'iratim', 'itapema',
    'jabiru', 'jabuti', 'jacana', 'jacare', 'jacu', 'jacupara', 'jaguar', 'jamanta', 'jararaca', 'javali', 'jegue', 'jiboia', 'joaninha', 'joao-de-barro', 'jumento',
    'kakapo', 'kea', 'kinguio', 'kiwi', 'koala', 'kookaburra', 'kowari', 'krill', 'kudu',
    'lacraia', 'lagarta', 'lagartixa', 'lagarto', 'lagosta', 'lampreia', 'lavadeira', 'lavagante', 'leao', 'leao-marinho', 'lebre', 'lemure', 'leopardo', 'lesma', 'lhama', 'libelula', 'lince', 'linguado', 'lobo', 'lombriga', 'lontra', 'lula',
    'macaco', 'mamute', 'manatim', 'mandril', 'manganga', 'maracana', 'marimbondo', 'mariposa', 'marisco', 'marmota', 'marreco', 'marta', 'massarongo', 'medusa', 'melro', 'mergulhao', 'merluza', 'mexilhao', 'mico', 'milhafre', 'mineirinho', 'minhoca', 'mocho', 'mono', 'morcego', 'moreia', 'morsa', 'mosca', 'mosquito', 'mucurana', 'mula', 'musaranho',
    'naja', 'nambu', 'nandaia', 'narceja', 'narval', 'nautilo', 'negrinho', 'neon', 'nhacunda', 'nhandia', 'niala', 'niquim', 'noitibo', 'numbat', 'nutria',
    'ocapi', 'olho-de-boi', 'onca', 'orangotango', 'orca', 'orix', 'ornitorrinco', 'osga', 'ostra', 'otaria', 'ourico', 'ourico-do-mar', 'ovelha',
    'panda', 'pantera', 'papagaio', 'pardal', 'passaro', 'pato', 'pavao', 'peixe', 'peixe-boi', 'pelicano', 'percevejo', 'perereca', 'periquito', 'pernilongo', 'peru', 'pescada', 'pica-pau', 'pinguim', 'piolho', 'piranha', 'pirarucu', 'polvo', 'pombo', 'ponei', 'porco', 'porco-espinho', 'porquinho-da-india', 'prea', 'preguica', 'pulga',
    'quati', 'quatimirim', 'quatipuru', 'quebra-nozes', 'quebra-ossos', 'queixada', 'quem-te-vestiu', 'quero-quero', 'quetzal', 'quiriquiri',
    'ra', 'rabudinho', 'raia', 'raposa', 'ratazana', 'rato', 'remora', 'rena', 'rendeira', 'rinoceronte', 'robalo', 'rouxinol',
    'sabia', 'sagui', 'salamandra', 'salmao', 'sanguessuga', 'sapo', 'sardao', 'sardinha', 'sauva', 'seriema', 'serpente', 'siri', 'sucuarana', 'sucuri', 'suiriri', 'suricate', 'surubi', 'surucucu',
    'tainha', 'tamandua', 'tamboril', 'tapir', 'tarantula', 'tartaruga', 'tatu', 'tatui', 'tentilhao', 'tetra', 'texugo', 'tico-tico', 'tigre', 'tilapia', 'tordo', 'tororo', 'toupeira', 'touro', 'tritao', 'truta', 'tubarao', 'tucano', 'tucuxi',
    'uacari', 'unau', 'unha-longa', 'unicornio', 'urso panda', 'urso', 'uru', 'urubu', 'urutaurana', 'urutu',
    'vaca', 'vaca-marinha', 'vaga-lume', 'veado', 'verdilhao', 'verdinho', 'vespa', 'vibora', 'vieira', 'vira-bosta', 'vison', 'vitela', 'viuva', 'viuva-negra',
    'wallaby', 'weimaraner', 'wombat',
    'xaja', 'xango', 'xarelete', 'xareu', 'xaru', 'xauim', 'xero', 'xexeu', 'ximango', 'ximbure', 'xofrango', 'xuri',
    'yak', 'ynambu', 'yorkshire',
    'zabele', 'zangao', 'zaragateiro', 'zarro', 'zebra', 'zebu', 'zidede', 'zombeteiro', 'zorrilho',
  ];

  const missing = sampleMustHave.filter((name) => !normalizedNames.has(name));
  assert.deepEqual(missing, [], `Missing requested animals: ${missing.join(', ')}`);
});

test('diacritics normalize cleanly so Íbis indexes under I and Onça under O', () => {
  assert.equal(normalizeText('Íbis-escarlate'), 'ibis-escarlate');
  assert.equal(normalizeText('Onça-pintada'), 'onca-pintada');
  const ibis = ANIMALS_CATALOG.find((a) => a.id === 'ibis-escarlate');
  assert.ok(ibis);
  assert.equal(getAnimalInitial(ibis, 'pt-BR'), 'I');
});

test('filtering by letter, search query, biome, favorites, and empty filter-letter state works accurately', () => {
  const favs = new Set(['onca-pintada', 'baleia-azul']);

  const favList = filterAnimals({
    animals: ANIMALS_CATALOG,
    language: 'pt-BR',
    selectedLetter: null,
    searchQuery: '',
    activeFilter: 'favorites',
    favoriteIds: favs,
  });
  assert.equal(favList.length, 2);
  assert.equal(favList[0].id, 'baleia-azul');
  assert.equal(favList[1].id, 'onca-pintada');

  const searchScientific = filterAnimals({
    animals: ANIMALS_CATALOG,
    language: 'pt-BR',
    selectedLetter: 'A',
    searchQuery: 'Apis mellifera',
    activeFilter: 'all',
    favoriteIds: favs,
  });
  assert.ok(searchScientific.some((a) => a.id === 'abelha'));

  const emptyFavX = filterAnimals({
    animals: ANIMALS_CATALOG,
    language: 'pt-BR',
    selectedLetter: 'X',
    searchQuery: '',
    activeFilter: 'favorites',
    favoriteIds: favs,
  });
  assert.equal(emptyFavX.length, 0);
});

test('Wikipedia URL builder avoids double-encoding and generates language-matched links', () => {
  assert.equal(encodeWikiSlug('Steller%27s_sea_cow'), "Steller's_sea_cow");
  assert.equal(encodeWikiSlug('K%C4%81k%C4%81p%C5%8D'), 'K%C4%81k%C4%81p%C5%8D');

  const jaguar = ANIMALS_CATALOG.find((a) => a.id === 'onca-pintada')!;
  assert.equal(getWikipediaUrl(jaguar, 'pt-BR'), 'https://pt.wikipedia.org/wiki/Panthera_onca');
  assert.equal(getWikipediaUrl(jaguar, 'en'), 'https://en.wikipedia.org/wiki/Jaguar');
  assert.equal(getWikipediaUrl(jaguar, 'es'), 'https://es.wikipedia.org/wiki/Panthera_onca');
});

test('profile validation rejects empty or out-of-range fields and accepts valid input', () => {
  const invalid = validateProfileInput({ name: '', age: '', country: '' });
  assert.equal(invalid.valid, false);
  assert.equal(invalid.errors.name, true);
  assert.equal(invalid.errors.age, true);
  assert.equal(invalid.errors.country, true);

  const badAge = validateProfileInput({ name: 'Marina', age: '150', country: 'Brasil' });
  assert.equal(badAge.valid, false);
  assert.equal(badAge.errors.age, true);

  const ok = validateProfileInput({ name: 'Marina', age: '11', country: 'Brasil' });
  assert.equal(ok.valid, true);
});

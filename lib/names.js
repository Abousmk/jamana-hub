/**
 * 99 Names (Asma ul-Husna) — Instagram countdown series order.
 *
 * CANONICAL_ORDER is the standard list (myislam.org), names 1 to 99.
 * The J number counts episodes, not names: j = 100 - episode
 * (Ar-Rahman is episode 1 → j 99).
 *
 * Three pairs are always said together and share one episode:
 *   j 78 = Al-Khafid wa Ar-Rafi' (names 22–23)
 *   j 77 = Al-Mu'izz wa Al-Mudhill (names 24–25)
 *   j 11 = Ad-Darr wa An-Nafi' (names 91–92)
 * That makes 96 episodes, ending with As-Sabur at j 4.
 *
 * Published anchors (Instagram):
 *   j 99 = Ar-Rahman (name 1)
 *   j 71 = Al-Khabir (name 31)
 *   j 70 = Al-Halim (name 32)
 *   j 69 = Al-Azim (name 33)
 *   j 68 = Al-Ghafur (name 34)
 *   j 66 = Al-Aliyy (name 36)
 *   j 48 = Al-Matin (name 54)
 *   j 47 = Al-Waliyy (name 55)
 *   j 46 = Al-Hamid (name 56)
 *   j 45 = Al-Muhsi (name 57)
 */

export const INSTAGRAM_SERIES_URL = "https://www.instagram.com/jamanahub/";

/** @typedef {'mercy'|'majesty'|'creation'|'knowledge'|'power'|'provision'|'forgiveness'|'guidance'|'life'|'protection'} NameCategory */

/**
 * @typedef {Object} DivineName
 * @property {number} j - Countdown index 99…LAST_J
 * @property {string} slug
 * @property {string} transliteration
 * @property {string} [arabic]
 * @property {string} meaningFr
 * @property {string} meaningEn
 * @property {NameCategory} category
 * @property {number} episode - Episode order 1…96 (1 = Ar-Rahman)
 * @property {number[]} numbers - Positions in the standard list of 99
 * @property {Omit<DivineName, 'j' | 'episode' | 'numbers'>[]} [pair] - The two names of a paired episode
 * @property {string} [instagramUrl]
 */

/** @type {Omit<DivineName, 'j' | 'episode' | 'numbers'>[]} */
const CANONICAL_ORDER = [
  { slug: "ar-rahman", transliteration: "Ar-Rahman", arabic: "الرَّحْمَٰنُ", meaningFr: "Le Tout Miséricordieux", meaningEn: "The Most Gracious", category: "mercy" },
  { slug: "ar-rahim", transliteration: "Ar-Rahim", arabic: "الرَّحِيمُ", meaningFr: "Le Très Miséricordieux", meaningEn: "The Most Merciful", category: "mercy" },
  { slug: "al-malik", transliteration: "Al-Malik", arabic: "الْمَلِكُ", meaningFr: "Le Roi", meaningEn: "The King", category: "majesty" },
  { slug: "al-quddus", transliteration: "Al-Quddus", arabic: "الْقُدُّوسُ", meaningFr: "Le Saint", meaningEn: "The Most Holy", category: "majesty" },
  { slug: "as-salam", transliteration: "As-Salam", arabic: "السَّلَامُ", meaningFr: "La Paix", meaningEn: "The Source of Peace", category: "protection" },
  { slug: "al-mumin", transliteration: "Al-Mu'min", arabic: "الْمُؤْمِنُ", meaningFr: "Le Fidèle", meaningEn: "The Guardian of Faith", category: "protection" },
  { slug: "al-muhaymin", transliteration: "Al-Muhaymin", arabic: "الْمُهَيْمِنُ", meaningFr: "Le Préservateur", meaningEn: "The Protector", category: "protection" },
  { slug: "al-aziz", transliteration: "Al-Aziz", arabic: "الْعَزِيزُ", meaningFr: "Le Tout-Puissant", meaningEn: "The Almighty", category: "power" },
  { slug: "al-jabbar", transliteration: "Al-Jabbar", arabic: "الْجَبَّارُ", meaningFr: "Le Contraignant", meaningEn: "The Compeller", category: "power" },
  { slug: "al-mutakabbir", transliteration: "Al-Mutakabbir", arabic: "الْمُتَكَبِّرُ", meaningFr: "Le Superbe", meaningEn: "The Greatest", category: "majesty" },
  { slug: "al-khaliq", transliteration: "Al-Khaliq", arabic: "الْخَالِقُ", meaningFr: "Le Créateur", meaningEn: "The Creator", category: "creation" },
  { slug: "al-bari", transliteration: "Al-Bari'", arabic: "الْبَارِئُ", meaningFr: "Le Producteur", meaningEn: "The Maker", category: "creation" },
  { slug: "al-musawwir", transliteration: "Al-Musawwir", arabic: "الْمُصَوِّرُ", meaningFr: "Le Formateur", meaningEn: "The Fashioner", category: "creation" },
  { slug: "al-ghaffar", transliteration: "Al-Ghaffar", arabic: "الْغَفَّارُ", meaningFr: "Le Grand Pardonneur", meaningEn: "The Oft-Forgiving", category: "forgiveness" },
  { slug: "al-qahhar", transliteration: "Al-Qahhar", arabic: "الْقَهَّارُ", meaningFr: "Le Dominateur", meaningEn: "The Subduer", category: "power" },
  { slug: "al-wahhab", transliteration: "Al-Wahhab", arabic: "الْوَهَّابُ", meaningFr: "Le Donateur", meaningEn: "The Bestower", category: "provision" },
  { slug: "ar-razzaq", transliteration: "Ar-Razzaq", arabic: "الرَّزَّاقُ", meaningFr: "Le Pourvoyeur", meaningEn: "The Provider", category: "provision" },
  { slug: "al-fattah", transliteration: "Al-Fattah", arabic: "الْفَتَّاحُ", meaningFr: "Celui qui ouvre", meaningEn: "The Opener", category: "guidance" },
  { slug: "al-alim", transliteration: "Al-Alim", arabic: "الْعَلِيمُ", meaningFr: "L'Omniscient", meaningEn: "The All-Knowing", category: "knowledge" },
  { slug: "al-qabid", transliteration: "Al-Qabid", arabic: "الْقَابِضُ", meaningFr: "Celui qui restreint", meaningEn: "The Withholder", category: "power" },
  { slug: "al-basit", transliteration: "Al-Basit", arabic: "الْبَاسِطُ", meaningFr: "Celui qui étend", meaningEn: "The Extender", category: "provision" },
  { slug: "al-khafid", transliteration: "Al-Khafid", arabic: "الْخَافِضُ", meaningFr: "Celui qui abaisse", meaningEn: "The Abaser", category: "power" },
  { slug: "ar-rafi", transliteration: "Ar-Rafi'", arabic: "الرَّافِعُ", meaningFr: "Celui qui élève", meaningEn: "The Exalter", category: "power" },
  { slug: "al-muizz", transliteration: "Al-Mu'izz", arabic: "الْمُعِزُّ", meaningFr: "Celui qui donne la puissance", meaningEn: "The Honourer", category: "power" },
  { slug: "al-mudhill", transliteration: "Al-Mudhill", arabic: "الْمُذِلُّ", meaningFr: "Celui qui humilie", meaningEn: "The Dishonourer", category: "power" },
  { slug: "as-sami", transliteration: "As-Sami'", arabic: "السَّمِيعُ", meaningFr: "L'Audient", meaningEn: "The All-Hearing", category: "knowledge" },
  { slug: "al-basir", transliteration: "Al-Basir", arabic: "الْبَصِيرُ", meaningFr: "Le Clairvoyant", meaningEn: "The All-Seeing", category: "knowledge" },
  { slug: "al-hakam", transliteration: "Al-Hakam", arabic: "الْحَكَمُ", meaningFr: "Le Juge", meaningEn: "The Judge", category: "guidance" },
  { slug: "al-adl", transliteration: "Al-Adl", arabic: "الْعَدْلُ", meaningFr: "Le Juste", meaningEn: "The Just", category: "guidance" },
  { slug: "al-latif", transliteration: "Al-Latif", arabic: "اللَّطِيفُ", meaningFr: "Le Doux", meaningEn: "The Subtle", category: "mercy" },
  { slug: "al-khabir", transliteration: "Al-Khabir", arabic: "الْخَبِيرُ", meaningFr: "Le Parfaitement Informé", meaningEn: "The All-Aware", category: "knowledge" },
  { slug: "al-halim", transliteration: "Al-Halim", arabic: "الْحَلِيمُ", meaningFr: "L'Indulgent", meaningEn: "The Forbearing", category: "mercy" },
  { slug: "al-azim", transliteration: "Al-Azim", arabic: "الْعَظِيمُ", meaningFr: "L'Immense", meaningEn: "The Magnificent", category: "majesty" },
  { slug: "al-ghafur", transliteration: "Al-Ghafur", arabic: "الْغَفُورُ", meaningFr: "Le Pardonneur", meaningEn: "The Forgiving", category: "forgiveness" },
  { slug: "ash-shakur", transliteration: "Ash-Shakur", arabic: "الشَّكُورُ", meaningFr: "Le Reconnaissant", meaningEn: "The Appreciative", category: "mercy" },
  { slug: "al-aliyy", transliteration: "Al-Aliyy", arabic: "الْعَلِيُّ", meaningFr: "Le Très-Haut", meaningEn: "The Most High", category: "majesty" },
  { slug: "al-kabir", transliteration: "Al-Kabir", arabic: "الْكَبِيرُ", meaningFr: "Le Grand", meaningEn: "The Most Great", category: "majesty" },
  { slug: "al-hafiz", transliteration: "Al-Hafiz", arabic: "الْحَفِيظُ", meaningFr: "Le Gardien", meaningEn: "The Preserver", category: "protection" },
  { slug: "al-muqit", transliteration: "Al-Muqit", arabic: "الْمُقِيتُ", meaningFr: "Le Nourricier", meaningEn: "The Sustainer", category: "provision" },
  { slug: "al-hasib", transliteration: "Al-Hasib", arabic: "الْحَسِيبُ", meaningFr: "Celui qui suffit", meaningEn: "The Reckoner", category: "knowledge" },
  { slug: "al-jalil", transliteration: "Al-Jalil", arabic: "الْجَلِيلُ", meaningFr: "Le Majestueux", meaningEn: "The Majestic", category: "majesty" },
  { slug: "al-karim", transliteration: "Al-Karim", arabic: "الْكَرِيمُ", meaningFr: "Le Généreux", meaningEn: "The Generous", category: "provision" },
  { slug: "ar-raqib", transliteration: "Ar-Raqib", arabic: "الرَّقِيبُ", meaningFr: "Le Vigilant", meaningEn: "The Watchful", category: "protection" },
  { slug: "al-mujib", transliteration: "Al-Mujib", arabic: "الْمُجِيبُ", meaningFr: "Celui qui exauce", meaningEn: "The Responsive", category: "mercy" },
  { slug: "al-wasi", transliteration: "Al-Wasi'", arabic: "الْوَاسِعُ", meaningFr: "L'Immense", meaningEn: "The Vast", category: "majesty" },
  { slug: "al-hakim", transliteration: "Al-Hakim", arabic: "الْحَكِيمُ", meaningFr: "Le Sage", meaningEn: "The Wise", category: "knowledge" },
  { slug: "al-wadud", transliteration: "Al-Wadud", arabic: "الْوَدُودُ", meaningFr: "Le plein d'amour", meaningEn: "The Loving", category: "mercy" },
  { slug: "al-majid", transliteration: "Al-Majid", arabic: "الْمَجِيدُ", meaningFr: "Le Glorieux", meaningEn: "The Glorious", category: "majesty" },
  { slug: "al-baith", transliteration: "Al-Ba'ith", arabic: "الْبَاعِثُ", meaningFr: "Celui qui ressuscite", meaningEn: "The Resurrector", category: "life" },
  { slug: "ash-shahid", transliteration: "Ash-Shahid", arabic: "الشَّهِيدُ", meaningFr: "Le Témoin", meaningEn: "The Witness", category: "knowledge" },
  { slug: "al-haqq", transliteration: "Al-Haqq", arabic: "الْحَقُّ", meaningFr: "La Vérité", meaningEn: "The Truth", category: "guidance" },
  { slug: "al-wakil", transliteration: "Al-Wakil", arabic: "الْوَكِيلُ", meaningFr: "Le Mandataire", meaningEn: "The Trustee", category: "protection" },
  { slug: "al-qawiyy", transliteration: "Al-Qawiyy", arabic: "الْقَوِيُّ", meaningFr: "Le Fort", meaningEn: "The Strong", category: "power" },
  { slug: "al-matin", transliteration: "Al-Matin", arabic: "الْمَتِينُ", meaningFr: "Le Ferme", meaningEn: "The Firm", category: "power" },
  { slug: "al-waliyy", transliteration: "Al-Waliyy", arabic: "الْوَلِيُّ", meaningFr: "Le Protecteur", meaningEn: "The Protecting Friend", category: "protection" },
  { slug: "al-hamid", transliteration: "Al-Hamid", arabic: "الْحَمِيدُ", meaningFr: "Le Digne de louange", meaningEn: "The Praiseworthy", category: "majesty" },
  { slug: "al-muhsi", transliteration: "Al-Muhsi", arabic: "الْمُحْصِي", meaningFr: "Celui qui dénombre", meaningEn: "The Reckoner", category: "knowledge" },
  { slug: "al-mubdi", transliteration: "Al-Mubdi'", arabic: "الْمُبْدِئُ", meaningFr: "Celui qui commence", meaningEn: "The Originator", category: "creation" },
  { slug: "al-muid", transliteration: "Al-Mu'id", arabic: "الْمُعِيدُ", meaningFr: "Celui qui ramène", meaningEn: "The Restorer", category: "creation" },
  { slug: "al-muhyi", transliteration: "Al-Muhyi", arabic: "الْمُحْيِي", meaningFr: "Celui qui donne la vie", meaningEn: "The Giver of Life", category: "life" },
  { slug: "al-mumit", transliteration: "Al-Mumit", arabic: "الْمُمِيتُ", meaningFr: "Celui qui donne la mort", meaningEn: "The Taker of Life", category: "life" },
  { slug: "al-hayy", transliteration: "Al-Hayy", arabic: "الْحَيُّ", meaningFr: "Le Vivant", meaningEn: "The Ever-Living", category: "life" },
  { slug: "al-qayyum", transliteration: "Al-Qayyum", arabic: "الْقَيُّومُ", meaningFr: "Celui qui subsiste par Lui-même", meaningEn: "The Self-Subsisting", category: "life" },
  { slug: "al-wajid", transliteration: "Al-Wajid", arabic: "الْوَاجِدُ", meaningFr: "Celui qui trouve", meaningEn: "The Finder", category: "knowledge" },
  { slug: "al-maajid", transliteration: "Al-Maajid", arabic: "الْمَاجِدُ", meaningFr: "Le Noble", meaningEn: "The Noble", category: "majesty" },
  { slug: "al-wahid", transliteration: "Al-Wahid", arabic: "الْوَاحِدُ", meaningFr: "L'Unique", meaningEn: "The One", category: "majesty" },
  { slug: "al-ahad", transliteration: "Al-Ahad", arabic: "الْأَحَدُ", meaningFr: "L'Un", meaningEn: "The Unique", category: "majesty" },
  { slug: "as-samad", transliteration: "As-Samad", arabic: "الصَّمَدُ", meaningFr: "L'Absolu", meaningEn: "The Eternal Refuge", category: "majesty" },
  { slug: "al-qadir", transliteration: "Al-Qadir", arabic: "الْقَادِرُ", meaningFr: "Le Capable", meaningEn: "The Able", category: "power" },
  { slug: "al-muqtadir", transliteration: "Al-Muqtadir", arabic: "الْمُقْتَدِرُ", meaningFr: "Le Déterminant", meaningEn: "The Powerful", category: "power" },
  { slug: "al-muqaddim", transliteration: "Al-Muqaddim", arabic: "الْمُقَدِّمُ", meaningFr: "Celui qui avance", meaningEn: "The Expediter", category: "guidance" },
  { slug: "al-muakhkhir", transliteration: "Al-Mu'akhkhir", arabic: "الْمُؤَخِّرُ", meaningFr: "Celui qui retarde", meaningEn: "The Delayer", category: "guidance" },
  { slug: "al-awwal", transliteration: "Al-Awwal", arabic: "الْأَوَّلُ", meaningFr: "Le Premier", meaningEn: "The First", category: "majesty" },
  { slug: "al-akhir", transliteration: "Al-Akhir", arabic: "الْآخِرُ", meaningFr: "Le Dernier", meaningEn: "The Last", category: "majesty" },
  { slug: "az-zahir", transliteration: "Az-Zahir", arabic: "الظَّاهِرُ", meaningFr: "L'Apparent", meaningEn: "The Manifest", category: "knowledge" },
  { slug: "al-batin", transliteration: "Al-Batin", arabic: "الْبَاطِنُ", meaningFr: "Le Caché", meaningEn: "The Hidden", category: "knowledge" },
  { slug: "al-wali", transliteration: "Al-Wali", arabic: "الْوَالِي", meaningFr: "Le Gouverneur", meaningEn: "The Governor", category: "protection" },
  { slug: "al-mutaali", transliteration: "Al-Muta'ali", arabic: "الْمُتَعَالِي", meaningFr: "Le Très-Exalté", meaningEn: "The Most Exalted", category: "majesty" },
  { slug: "al-barr", transliteration: "Al-Barr", arabic: "الْبَرُّ", meaningFr: "Le Bienfaisant", meaningEn: "The Source of Goodness", category: "mercy" },
  { slug: "at-tawwab", transliteration: "At-Tawwab", arabic: "التَّوَّابُ", meaningFr: "Celui qui accepte le repentir", meaningEn: "The Acceptor of Repentance", category: "forgiveness" },
  { slug: "al-muntaqim", transliteration: "Al-Muntaqim", arabic: "الْمُنْتَقِمُ", meaningFr: "Le Vengeur", meaningEn: "The Avenger", category: "power" },
  { slug: "al-afuww", transliteration: "Al-Afuww", arabic: "الْعَفُوُّ", meaningFr: "Celui qui efface", meaningEn: "The Pardoner", category: "forgiveness" },
  { slug: "ar-rauf", transliteration: "Ar-Ra'uf", arabic: "الرَّؤُوفُ", meaningFr: "Le Compatissant", meaningEn: "The Kind", category: "mercy" },
  { slug: "malik-ul-mulk", transliteration: "Malik-ul-Mulk", arabic: "مَالِكُ الْمُلْكِ", meaningFr: "Le Possesseur de la royauté", meaningEn: "Owner of All Sovereignty", category: "majesty" },
  { slug: "dhul-jalal", transliteration: "Dhul-Jalali wal-Ikram", arabic: "ذُو الْجَلَالِ وَالْإِكْرَامِ", meaningFr: "Le Détenteur de la majesté et de la générosité", meaningEn: "Lord of Majesty and Generosity", category: "majesty" },
  { slug: "al-muqsit", transliteration: "Al-Muqsit", arabic: "الْمُقْسِطُ", meaningFr: "L'Équitable", meaningEn: "The Equitable", category: "guidance" },
  { slug: "al-jami", transliteration: "Al-Jami'", arabic: "الْجَامِعُ", meaningFr: "Celui qui rassemble", meaningEn: "The Gatherer", category: "guidance" },
  { slug: "al-ghani", transliteration: "Al-Ghani", arabic: "الْغَنِيُّ", meaningFr: "Le Riche", meaningEn: "The Self-Sufficient", category: "majesty" },
  { slug: "al-mughni", transliteration: "Al-Mughni", arabic: "الْمُغْنِي", meaningFr: "Celui qui enrichit", meaningEn: "The Enricher", category: "provision" },
  { slug: "al-mani", transliteration: "Al-Mani'", arabic: "الْمَانِعُ", meaningFr: "Celui qui empêche", meaningEn: "The Preventer", category: "protection" },
  { slug: "ad-darr", transliteration: "Ad-Darr", arabic: "الضَّارُّ", meaningFr: "Celui qui peut nuire", meaningEn: "The Distresser", category: "power" },
  { slug: "an-nafi", transliteration: "An-Nafi'", arabic: "النَّافِعُ", meaningFr: "Celui qui est utile", meaningEn: "The Benefactor", category: "provision" },
  { slug: "an-nur", transliteration: "An-Nur", arabic: "النُّورُ", meaningFr: "La Lumière", meaningEn: "The Light", category: "guidance" },
  { slug: "al-hadi", transliteration: "Al-Hadi", arabic: "الْهَادِي", meaningFr: "Le Guide", meaningEn: "The Guide", category: "guidance" },
  { slug: "al-badi", transliteration: "Al-Badi'", arabic: "الْبَدِيعُ", meaningFr: "L'Incomparable", meaningEn: "The Incomparable Originator", category: "creation" },
  { slug: "al-baqi", transliteration: "Al-Baqi", arabic: "الْبَاقِي", meaningFr: "Le Permanent", meaningEn: "The Everlasting", category: "life" },
  { slug: "al-warith", transliteration: "Al-Warith", arabic: "الْوَارِثُ", meaningFr: "L'Héritier", meaningEn: "The Inheritor", category: "majesty" },
  { slug: "ar-rashid", transliteration: "Ar-Rashid", arabic: "الرَّشِيدُ", meaningFr: "Le Dirigeant sage", meaningEn: "The Guide to the Right Path", category: "guidance" },
  { slug: "as-sabur", transliteration: "As-Sabur", arabic: "الصَّبُورُ", meaningFr: "Le Patient", meaningEn: "The Patient", category: "mercy" },
];

if (CANONICAL_ORDER.length !== 99) {
  throw new Error(`Expected 99 names, got ${CANONICAL_ORDER.length}`);
}

/** Names (standard numbering) that open a paired episode with the next one. */
const PAIR_STARTS = new Set([22, 24, 91]);

function pairEntry(first, second) {
  return {
    slug: `${first.slug}-wa-${second.slug}`,
    transliteration: `${first.transliteration} wa ${second.transliteration}`,
    arabic: `${first.arabic} وَ${second.arabic}`,
    meaningFr: `${first.meaningFr} · ${second.meaningFr}`,
    meaningEn: `${first.meaningEn} · ${second.meaningEn}`,
    category: first.category,
    pair: [first, second],
  };
}

/** One entry per episode. @type {DivineName[]} */
export const NAMES = [];
for (let index = 0; index < CANONICAL_ORDER.length; index += 1) {
  const number = index + 1;
  const episode = NAMES.length + 1;
  const paired = PAIR_STARTS.has(number);
  const entry = paired
    ? pairEntry(CANONICAL_ORDER[index], CANONICAL_ORDER[index + 1])
    : CANONICAL_ORDER[index];
  NAMES.push({
    ...entry,
    numbers: paired ? [number, number + 1] : [number],
    j: 100 - episode,
    episode,
    instagramUrl: INSTAGRAM_SERIES_URL,
  });
  if (paired) index += 1;
}

/** Countdown index of the last episode. */
export const LAST_J = NAMES[NAMES.length - 1].j;

const byJ = new Map(NAMES.map((n) => [n.j, n]));
const bySlug = new Map(
  NAMES.flatMap((n) => [[n.slug, n], ...(n.pair ?? []).map((m) => [m.slug, n])]),
);

/** Thirds of the series, 33 names each. Paired episodes make their lengths differ. */
export const NAME_TIERS = [
  { id: "first33", jMin: 69, jMax: 99, episodeMin: 1, episodeMax: 31 },
  { id: "mid33", jMin: 36, jMax: 68, episodeMin: 32, episodeMax: 64 },
  { id: "last33", jMin: 4, jMax: 35, episodeMin: 65, episodeMax: 96 },
];

export const NAME_CATEGORIES = [
  "mercy",
  "majesty",
  "creation",
  "knowledge",
  "power",
  "provision",
  "forgiveness",
  "guidance",
  "life",
  "protection",
];

export function getNameByJ(j) {
  if (j == null || Number.isNaN(j)) return null;
  return byJ.get(Number(j)) ?? null;
}

export function getNameBySlug(slug) {
  if (!slug) return null;
  return bySlug.get(slug) ?? null;
}

export function getTierForJ(j) {
  return NAME_TIERS.find((tier) => j >= tier.jMin && j <= tier.jMax) ?? null;
}

/** Names already published for a live countdown j (higher j came out earlier). */
export function getPublishedNames(liveJ) {
  if (liveJ == null || liveJ < 1) {
    return [...NAMES].sort((a, b) => b.j - a.j);
  }
  return NAMES.filter((n) => n.j >= liveJ).sort((a, b) => b.j - a.j);
}

export function getNamesInTier(tierId, { publishedOnly = false, liveJ = null } = {}) {
  const tier = NAME_TIERS.find((t) => t.id === tierId);
  if (!tier) return [];
  let list = NAMES.filter((n) => n.j >= tier.jMin && n.j <= tier.jMax);
  if (publishedOnly && liveJ != null && liveJ >= 1) {
    list = list.filter((n) => n.j >= liveJ);
  }
  return list.sort((a, b) => b.j - a.j);
}

export function searchNames(query, list = NAMES) {
  const q = String(query ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "");
  if (!q) return list;
  return list.filter((n) => {
    const hay = [
      n.transliteration,
      n.slug,
      n.meaningFr,
      n.meaningEn,
      n.arabic ?? "",
      `j-${n.j}`,
      String(n.j),
    ]
      .join(" ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/\p{M}/gu, "");
    return hay.includes(q);
  });
}

export function filterNamesByCategory(category, list = NAMES) {
  if (!category || category === "all") return list;
  return list.filter(
    (n) => n.category === category || n.pair?.some((m) => m.category === category),
  );
}

/** Published Instagram episodes: j → slug. */
export const NAME_ANCHORS = {
  99: "ar-rahman",
  78: "al-khafid-wa-ar-rafi",
  77: "al-muizz-wa-al-mudhill",
  71: "al-khabir",
  70: "al-halim",
  69: "al-azim",
  68: "al-ghafur",
  66: "al-aliyy",
  48: "al-matin",
  47: "al-waliyy",
  46: "al-hamid",
  45: "al-muhsi",
};

/** Dev / sanity checks for Instagram anchors. */
export function assertNameAnchors() {
  return Object.entries(NAME_ANCHORS)
    .filter(([j, slug]) => getNameByJ(j)?.slug !== slug)
    .map(([j, slug]) => `j${j}=${getNameByJ(j)?.slug ?? "null"} (expected ${slug})`);
}

const anchorErrors = assertNameAnchors();
if (anchorErrors.length) {
  throw new Error(`Name anchors failed: ${anchorErrors.join(", ")}`);
}

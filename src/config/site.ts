/**
 * Centralna konfiguracja strony Krakowski Laser.
 *
 * FLAGI – przełącz tutaj, nic więcej nie trzeba zmieniać:
 *  - koncepcja: true  → pasek „Wstępna koncepcja…”, dopisek w stopce i <meta name="robots" content="noindex">
 *               false → strona gotowa do publikacji (bez paska, indeksowana)
 *  - promocja:  plakietka „Pierwszy zabieg −20%” w hero i w cenniku [DO POTWIERDZENIA]
 *  - opinie:    pokazuje komponent z prawdziwymi opiniami (lista `opinie` niżej musi być wypełniona)
 *  - liczbyWarszawa: pokazuje liczby z Warszawy („3 lata, 3500+ zabiegów”) [DO POTWIERDZENIA]
 */
export const flags = {
  koncepcja: true,
  promocja: true,
  opinie: false,
  liczbyWarszawa: true,
};

export const site = {
  name: 'Krakowski Laser',
  url: 'https://krakowskilaser.pl',
  title: 'Usuwanie tatuażu laserem Kraków – laser pikosekundowy | Krakowski Laser',
  description:
    'Laserowe usuwanie tatuażu i makijażu permanentnego w Krakowie. Laser pikosekundowy SOLASE Picotech Pro, darmowa konsultacja, zabieg tylko w obecności specjalisty. Blisko CH M1, bezpłatny parking.',
  phone: '+48 783 032 806',
  phoneHref: 'tel:+48783032806',
  email: 'krakowskilaser@gmail.com',
  booksy: 'https://krakowskilaser.booksy.com/',
  facebook: 'https://www.facebook.com/profile.php?id=61551000332522',
  instagram: 'https://www.instagram.com/krakowskilaser/',
  maps: 'https://www.google.com/maps/place/Romana+Ciesielskiego+4,+31-587+Krak%C3%B3w',
  /** Opinie Google – wyszukiwarka z nazwą studia (bez wymyślania identyfikatora wizytówki). */
  googleReviews: 'https://www.google.com/search?q=Krakowski+Laser+Romana+Ciesielskiego+4+Krak%C3%B3w+opinie',
  address: {
    street: 'Romana Ciesielskiego 4/U1',
    note: 'lokal Arwii Estetica',
    postalCode: '31-587',
    city: 'Kraków',
    country: 'PL',
  },
  /** Nazwa urządzenia [DO POTWIERDZENIA: w tytule obecnej strony „PicoLight”, w treści „SOLASE Picotech Pro”]. */
  laser: 'SOLASE Picotech Pro',
};

export const nav = [
  { href: '#zabieg', label: 'Zabieg' },
  { href: '#laser', label: 'Laser' },
  { href: '#cennik', label: 'Cennik' },
  { href: '#efekty', label: 'Efekty' },
  { href: '#faq', label: 'FAQ' },
  { href: '#kontakt', label: 'Kontakt' },
];

/* ---------------------------------------------------------------- CENNIK */

export type PriceRow = { id: string; label: string; price: number | null; note?: string };
export type PriceGroup = { id: string; title: string; subtitle: string; rows: PriceRow[] };

export const consultation = { free: 'darmowa', trial: 99 };

export const priceGroups: PriceGroup[] = [
  {
    id: 'male',
    title: 'Tatuaże małe',
    subtitle: 'usuwanie tatuażu',
    rows: [
      { id: 's25', label: 'do 2,5 × 2,5 cm', price: 199 },
      { id: 's50', label: 'do 5 × 5 cm', price: 249 },
      { id: 's75', label: 'do 7,5 × 7,5 cm', price: 299 },
    ],
  },
  {
    id: 'duze',
    title: 'Tatuaże średnie i duże',
    subtitle: 'usuwanie tatuażu',
    rows: [
      { id: 'm100', label: 'do 10 × 10 cm', price: 349 },
      { id: 'm125', label: 'do 12,5 × 12,5 cm', price: 419 },
      { id: 'm150', label: 'do 15 × 15 cm', price: 499 },
      { id: 'xl', label: 'powyżej 15 × 15 cm', price: null, note: 'cena ustalana indywidualnie' },
    ],
  },
  {
    id: 'pmu',
    title: 'Makijaż permanentny',
    subtitle: 'usuwanie makijażu permanentnego',
    rows: [{ id: 'brwi', label: 'brwi', price: 249 }],
  },
];

export const packages = [
  { id: 'p1', count: 1, label: '1 zabieg', discount: 0 },
  { id: 'p3', count: 3, label: 'Pakiet 3 zabiegów', discount: 0.2 },
  { id: 'p5', count: 5, label: 'Pakiet 5 zabiegów', discount: 0.3 },
];

/* ---------------------------------------------------------------- OPINIE */
/**
 * Prawdziwe opinie – wklej tutaj (imię / inicjał, treść, źródło) i ustaw flags.opinie = true.
 * NIE wpisuj opinii wymyślonych ani przepisanych bez zgody autora.
 */
export const opinie: { author: string; text: string; source: 'Google' | 'Booksy' }[] = [];

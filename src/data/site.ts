/**
 * Centralne dane strony gospodarstwa "Trzeszyn 26".
 * ------------------------------------------------------------
 * To jest jedyne miejsce, które musisz edytować, żeby zmienić treść:
 * dane kontaktowe, listę produktów, godziny, teksty sekcji.
 * Komponenty w src/components/ tylko czytają stąd dane.
 *
 * Zdjęcia wgrywaj do katalogu /public/img i podawaj ścieżkę jako "/img/nazwa.jpg".
 */

export const site = {
  name: 'Trzeszyn 26',
  tagline: 'Gospodarstwo rodzinne',
  description:
    'Świeże jaja, warzywa i zioła prosto z naszego gospodarstwa w Trzeszynie. Zbierane rano, u Ciebie tego samego dnia.',
  // Krótki opis do SEO (meta description)
  seoDescription:
    'Trzeszyn 26 – rodzinne gospodarstwo. Świeże jaja od kur z wolnego wybiegu, sezonowe warzywa i zioła. Sprzedaż bezpośrednia i dostawa lokalna.',
  domain: 'https://trzeszyn26.vercel.app',
};

export const contact = {
  person: 'Franek',
  phone: '798 575 606',
  phoneHref: 'tel:+48798575606',
  email: 'kontakt@trzeszyn26.pl',
  address: 'Trzeszyn 26',
  // Wklej link do Google Maps / współrzędne po ustaleniu lokalizacji
  mapsUrl: 'https://maps.google.com/?q=Trzeszyn+26',
  facebook: '',
  instagram: '',
};

export const openingHours: { day: string; hours: string }[] = [
  { day: 'Poniedziałek – Sobota', hours: '8:00 – 20:00' },
  { day: 'Niedziela', hours: '9:00 – 17:00' },
];

/**
 * Mapa Google z lokalizacją gospodarstwa.
 * - mapsEmbed: adres iframe z podglądem mapy (parametr output=embed).
 * - mapsDirections: link uruchamiający nawigację Google (na mobile otwiera aplikację
 *   Mapy Google i od razu wyznacza trasę do celu).
 *
 * ⚠️ "Trzeszyn 26" bez dokładnego pinu może być niejednoznaczne. Najlepiej:
 *    otwórz Mapy Google → znajdź swój punkt → "Udostępnij" → skopiuj link,
 *    albo wklej współrzędne (np. "51.834,17.012") zamiast nazwy poniżej.
 */
export const maps = {
  // Dokładne współrzędne gospodarstwa (53.99825° N, 15.15182° E)
  coords: '53.99825,15.15182',
  // Podgląd: adres bez kodu pocztowego → Google pokazuje etykietę "Trzeszyn 26"
  // (z kodem zwijał ją do samej wsi "Trzeszyn"). Okienko po kliknięciu działa.
  // Nawigacja (poniżej) korzysta z dokładnych współrzędnych — trafia co do metra.
  embed: 'https://maps.google.com/maps?q=Trzeszyn%2026,%20Polska&z=13&output=embed',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=53.99825,15.15182',
};

/**
 * Wykonawca strony (podpis w stopce).
 */
export const author = {
  name: 'Movgranto',
  url: 'https://www.movgranto.com',
  email: 'kontakt@busikm.pl',
  phone: '690 250 957',
  phoneHref: 'tel:+48690250957',
};

export type Product = {
  name: string;
  desc: string;
  /** Emoji jako placeholder do czasu podmiany na zdjęcie */
  emoji: string;
  /** Opcjonalnie: ścieżka do zdjęcia, np. '/img/jaja.jpg' */
  image?: string;
  price?: string;
  season?: string;
};

export const products: Product[] = [
  {
    name: 'Jaja wiejskie',
    desc: 'Od kur z wolnego wybiegu, znoszone codziennie. Głębokie, pomarańczowe żółtka.',
    emoji: '🥚',
    image: '/img/jaja-wiejskie-wytloczka.webp',
    price: '41 zł / 30 szt.',
    season: 'Cały rok',
  },
  {
    name: 'Warzywa sezonowe',
    desc: 'Pomidory, ogórki, ziemniaki, marchew, cebula, buraki, sałata — zbierane tego samego dnia.',
    emoji: '🥕',
    image: '/img/pomidory-zielone-zblizenie.webp',
    price: 'ceny sezonowe',
    season: 'Maj – Październik',
  },
  {
    name: 'Zioła i nać',
    desc: 'Koperek, natka pietruszki, seler naciowy i świeże zioła prosto z grządki.',
    emoji: '🌿',
    image: '/img/natka-pietruszki-zblizenie.webp',
    price: 'od 3 zł / pęczek',
    season: 'Wiosna – Jesień',
  },
];

export const features: { title: string; text: string; icon: string }[] = [
  {
    title: 'Zbierane tego samego dnia',
    text: 'Nie magazynujemy tygodniami. To, co jesz wieczorem, rano było jeszcze na grządce.',
    icon: 'sun',
  },
  {
    title: 'Bez chemii',
    text: 'Uprawiamy tradycyjnie, bez sztucznych oprysków. Naturalny smak, jaki pamiętasz z dzieciństwa.',
    icon: 'leaf',
  },
  {
    title: 'Prosto od rolnika',
    text: 'Kupujesz bezpośrednio od nas — bez pośredników, po uczciwej cenie.',
    icon: 'handshake',
  },
  {
    title: 'Dostawa lokalna',
    text: 'Dowozimy w okolicy lub odbierzesz osobiście w gospodarstwie. Umów się telefonicznie.',
    icon: 'truck',
  },
];

/**
 * Galeria — dodaj tu zdjęcia z katalogu /public/img.
 * Dopóki nie wgrasz zdjęć, sekcja pokazuje eleganckie kafelki-placeholdery.
 */
export const gallery: { src: string; alt: string }[] = [
  { src: '/img/jaja-wiejskie-wytloczka.webp', alt: 'Świeże jaja od naszych kur na wytłoczce' },
  { src: '/img/pomidory-tunel-rzedy.webp', alt: 'Rzędy pomidorów w tunelu foliowym' },
  { src: '/img/kury-wolny-wybieg.webp', alt: 'Kury na wolnym wybiegu' },
  { src: '/img/koperek-kwitnacy.webp', alt: 'Kwitnący koperek na polu' },
  { src: '/img/buraki-cwiklowe-zblizenie.webp', alt: 'Buraki ćwikłowe rosnące w gruncie' },
  { src: '/img/salata-roznorodna.webp', alt: 'Różne odmiany sałaty na grządce' },
  { src: '/img/marchew-pole.webp', alt: 'Pole marchwi o poranku' },
  { src: '/img/ogorki-tunel.webp', alt: 'Ogórki pnące się w tunelu' },
  { src: '/img/cebula-zblizenie.webp', alt: 'Dojrzała cebula w ziemi' },
  { src: '/img/panorama-gospodarstwo.webp', alt: 'Panorama naszego gospodarstwa' },
  { src: '/img/kury-stado-zblizenie.webp', alt: 'Stado kur z bliska' },
  { src: '/img/natka-pietruszki-zblizenie.webp', alt: 'Świeża natka pietruszki' },
];

export const nav: { label: string; href: string }[] = [
  { label: 'Produkty', href: '#produkty' },
  { label: 'O nas', href: '#o-nas' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Kontakt', href: '#kontakt' },
];

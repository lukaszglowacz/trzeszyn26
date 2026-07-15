# Trzeszyn 26 — landing page gospodarstwa

Strona wizytówka (landing page) rodzinnego gospodarstwa **Trzeszyn 26**
sprzedającego świeże jaja, warzywa, owoce i zioła prosto z pola.

Zbudowana w **Astro 7 + Tailwind CSS v4**. Statyczna, szybka, gotowa pod hosting
(Vercel / Netlify / Cloudflare Pages / dowolny serwer plików).

## Szybki start

```bash
npm install          # instalacja zależności (jednorazowo)
npm run dev          # serwer deweloperski → http://localhost:4321
npm run build        # build produkcyjny do ./dist
npm run preview      # podgląd zbudowanej wersji
```

## Gdzie co edytować

| Chcę zmienić…                        | Plik |
| ------------------------------------ | ---- |
| Teksty, kontakt, produkty, godziny   | `src/data/site.ts` ← **główne miejsce** |
| Kolory, fonty, motyw                 | `src/styles/global.css` (`@theme`) |
| Zdjęcia                              | `public/img/` (patrz `public/img/README.md`) |
| Domenę / SEO                         | `astro.config.mjs` (`site`) + `src/data/site.ts` |
| Układ sekcji na stronie              | `src/pages/index.astro` |

> W większości przypadków wystarczy edytować **`src/data/site.ts`** — komponenty
> automatycznie czytają stamtąd dane.

## Struktura

```
src/
├── data/site.ts          # ⭐ treść: kontakt, produkty, features, galeria, nawigacja
├── layouts/
│   └── BaseLayout.astro   # <head>, SEO, fonty, skrypt animacji
├── components/
│   ├── Header.astro       # nagłówek + menu mobilne
│   ├── Hero.astro         # sekcja powitalna (miejsce na zdjęcie tła)
│   ├── Products.astro     # kafelki produktów
│   ├── About.astro        # "o nas" + wartości (bez chemii, itd.)
│   ├── Gallery.astro      # galeria zdjęć (placeholdery gdy brak zdjęć)
│   ├── Contact.astro      # kontakt, godziny otwarcia
│   └── Footer.astro       # stopka
├── styles/global.css      # Tailwind v4 + motyw (@theme)
└── pages/index.astro      # strona główna — składa sekcje

public/
├── img/                   # 📸 zdjęcia (odwołania w kodzie: /img/nazwa.jpg)
├── robots.txt
└── favicon.svg
```

## Zdjęcia

Wszystkie zdjęcia trzymamy w `public/img/`. W kodzie odwołujemy się do nich
ścieżką `/img/nazwa.jpg` (bez `public`). Szczegóły i miejsca podpięcia: zobacz
`public/img/README.md`.

> ⚠️ Zdjęcia prosto z aparatu (kilka MB każde) warto przed publikacją zmniejszyć
> (np. [squoosh.app](https://squoosh.app) → szerokość ~1600 px, format `.webp`).
> Duże pliki spowalniają stronę i wydłużają build.

## Deploy

Projekt jest w pełni statyczny — po `npm run build` katalog `dist/` można wgrać
na dowolny hosting. Na Vercel/Netlify wystarczy podpiąć repozytorium (framework
wykrywany automatycznie jako Astro).

# Krakowski Laser – nowa strona (koncepcja w jakości finalnej)

Jednostronicowa strona studia laserowego usuwania tatuażu i makijażu permanentnego w Krakowie
+ polityka prywatności. Statyczny HTML (Astro 7), bez frameworka JS po stronie klienta, bez cookies i analityki.

## Uruchomienie

```bash
npm install
npm run dev        # podgląd na http://localhost:4321
npm run build      # gotowe pliki w dist/
node tools/test-pricing.ts   # test kalkulatora cen
```

Publikacja pod podkatalogiem (np. GitHub Pages): `SITE=https://… BASE=/nazwa-repo/ npm run build`.
Docelowo dla krakowskilaser.pl wystarczy zwykłe `npm run build` i wgranie katalogu `dist/`.

## Flagi – `src/config/site.ts`

| Flaga | Co robi |
|---|---|
| `koncepcja: true` | pasek „Wstępna koncepcja… To nie jest oficjalna strona Krakowski Laser”, dopisek w stopce, `noindex`, znaczniki „?” przy rzeczach do potwierdzenia. **`false` = gotowe do publikacji** (bez paska, z `canonical`, indeksowane). |
| `promocja: true` | plakietka „Pierwszy zabieg −20%” w hero i w cenniku + linia promocji w kalkulatorze |
| `opinie: false` | po wklejeniu prawdziwych opinii do tablicy `opinie` i ustawieniu `true` pojawią się karty z opiniami |
| `liczbyWarszawa: true` | liczby „3 lata / 3500+ zabiegów” w „Poznaj nas” |

Wszystkie dane (telefon, adres, linki, cennik, rabaty) są w tym samym pliku. FAQ i przeciwwskazania: `src/config/content.ts`.

## Decyzje projektowe

- **Nagłówek hero** (wybrany z 3 wariantów): „Usuń tatuaż, który już do Ciebie nie pasuje.”
  Pozostałe: „Tatuaż był decyzją. Jego usunięcie może być spokojne.” / „Zacznij od nowa – bez tatuażu, którego już nie chcesz.”
- **Kolory**: tło `#06080C`, sekcje `#0D1117` (z delikatną siatką), neon główny cyjan `#4FE0F7`
  (z logo: rdzeń `#99E6F4`, poświata `#68C2D6`, nasycony do akcentów), jasny rdzeń `#B4F3FC`,
  neon pomocniczy magenta `#FF3DA8` (tylko wiązka lasera, promocja, przeciwwskazania),
  tekst `#EEF1F4`, przygaszony `#A6B0BC` (kontrast ≥ 7:1).
- **Fonty**: Space Grotesk (nagłówki, wersaliki z rozstrzeleniem jak w logo) + Inter (tekst), self-hosted przez @fontsource.
- **Intro**: Canvas 2D bez bibliotek, ~2,3 s: migotanie neonu (0,4 s) → różowa wiązka z rozbłyskiem (1 s) →
  logo rozpada się na cząsteczki → odsłonięcie strony. „Pomiń” od pierwszej klatki; klik, klawisz, kółko
  lub dotyk kończą intro. Raz na sesję (`sessionStorage`), brak przy `prefers-reduced-motion` i bez JS.
  Treść strony jest w HTML od początku – intro to tylko nakładka.
- **Logo** odtworzone jako SVG ze 2000-pikselowego PNG (`tools/trace-logo.mjs`) – ostre w każdym rozmiarze,
  użyte w nawigacji, stopce, faviconie, kontakcie i jako źródło cząsteczek w intro.
- Bez osadzonej mapy Google (link „Wyznacz trasę”), bez banera cookies (strona nie używa cookies).
- Literówki z obecnej strony poprawione („tutaużu”, „permanetny”, „klinkach”, „przeciwzalapne”, „organizmnie”,
  „Karmienie piersi”; EN: „flover”, „chemiotherapeutic agent”, „Active diseases” → „Active skin diseases”
  zgodnie z wersją PL). Przeciwwskazania: wszystkie 27 pozycji w obu językach, pogrupowane, bez zmiany treści.

## Wyniki (Lighthouse, telefon, z intro)

| | Koncepcja (`koncepcja: true`) | Produkcja (`koncepcja: false`) |
|---|---|---|
| Performance | 95–96 | 94 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 63 (celowo: `noindex`) | 100 |

## [DO POTWIERDZENIA] przez klienta

1. **Nazwa lasera** – w tytule obecnej strony „PicoLight”, w treści „SOLASE Picotech Pro” (użyto SOLASE Picotech Pro).
2. **Liczby z Warszawy** – „3 lata, ponad 3500 zabiegów” pochodzą z tekstu z 2021 r. (flaga `liczbyWarszawa`).
3. **Promocja „Pierwszy zabieg −20%”** – czy aktualna (flaga `promocja`).
4. **Polityka prywatności** – pełna nazwa firmy / NIP, podstawa prawna i okres przechowywania karty klienta
   (pola [DO UZUPEŁNIENIA] w `src/pages/polityka-prywatnosci/index.astro`).
5. **Opinie** – przycisk prowadzi do wyszukiwania „Krakowski Laser … opinie” w Google; najlepiej podmienić
   `googleReviews` w `site.ts` na bezpośredni link do wizytówki Google.
6. Ceny – przeniesione 1:1 z obecnej strony; warto potwierdzić aktualność.

## Struktura

```
src/config/site.ts        flagi, dane kontaktowe, cennik, pakiety, opinie
src/config/content.ts     FAQ, przeciwwskazania PL/EN
src/config/photos.ts      automatyczne miejsca na własne zdjęcia (ZDJECIA.md)
src/lib/pricing.ts        logika kalkulatora
src/components/           sekcje strony (Intro, Nav, Hero, …, Footer)
src/pages/                index + polityka-prywatnosci
tools/                    obróbka zdjęć, wektoryzacja logo, test kalkulatora
zrodla/                   oryginalne pliki pobrane z krakowskilaser.pl
```

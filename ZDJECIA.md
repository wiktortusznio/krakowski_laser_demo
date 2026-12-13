# Zdjęcia – Krakowski Laser

## Zdjęcia już użyte (pobrane z krakowskilaser.pl)

Oryginały (największe dostępne wersje) leżą w `zrodla/`. Skrypt `node tools/prepare-images.mjs`
tnie je i zapisuje do `src/assets/img/`. Astro przy budowaniu robi z nich AVIF/WebP w kilku rozmiarach.

| Plik na stronie | Źródło | Gdzie |
|---|---|---|
| `hero-zabieg.jpg` | `slajd1.jpg` (1920×1280) | tło hero |
| `zabieg-przedramie.jpg` | `slajd3.jpg` | „Jak wygląda zabieg” |
| `zabieg-makijaz.jpg` | `slajd2.jpg` | zapas (nieużyte) |
| `kolejne-sesje.jpg` | `usuwanie-tatuazu.jpg` | „Ile sesji?” – opisane jako ilustracja poglądowa |
| `laser-solase.jpg` | `…_lasersolase.jpg` (771×673) | karta lasera |
| `poznaj-1.jpg`, `poznaj-2.jpg` | `…_poznajnas.png` | „Poznaj nas” |
| `pp-napis-*`, `pp-przedramie-*`, `pp-brwi-*`, `pp-dlon-*` | `2.jpg`, `8.png`, `3.jpg`, `1.jpg` (zdjęcia sklejone przed|po, rozcięte) | „Efekty” |
| logo | `…_logo.png` (2000×2000) | odtworzone jako SVG (`tools/trace-logo.mjs` → `src/config/logo-path.ts`), też `public/og.jpg` i `apple-touch-icon.png` |

## Miejsca na Twoje zdjęcia

Wrzuć plik do **`src/assets/moje/`** pod podaną nazwą (jpg / png / webp, możliwie duży, min. szerokość podana niżej)
i przebuduj stronę (`npm run build`). Strona sama podmieni zdjęcie zastępcze – nic więcej nie trzeba zmieniać.

| Nazwa pliku | Co przedstawia | Gdzie się pojawi | Zalecane |
|---|---|---|---|
| `gabinet.jpg` | gabinet – wnętrze, spokojne światło | „Poznaj nas” (zamiast pierwszego zdjęcia cz.-b.) | pion 2:3, min. 800 px szer. |
| `specjalista.jpg` | specjalista przy pracy (**za zgodą klienta**, bez twarzy klienta) | „Poznaj nas” (drugie zdjęcie) | pion 2:3, min. 800 px |
| `laser-zblizenie.jpg` | laser SOLASE z bliska / głowica | karta lasera w sekcji „Jak działa laser” | kwadrat, min. 800 px |
| `wejscie.jpg` | wejście do studia (szyld, drzwi lokalu Arwii Estetica) | „Kontakt” (zamiast neonowego logo) | pion 3:4, min. 900 px |
| `pp-<nazwa>-przed.jpg` + `pp-<nazwa>-po.jpg` | pary przed / po (3–6 par) | „Efekty” – automatycznie dochodzą nowe suwaki | **ten sam kadr i rozmiar** obu zdjęć, min. 1000 px |

Przykład pary: `pp-ramie-przed.jpg` + `pp-ramie-po.jpg` → w galerii pojawi się „ramie” z suwakiem przed/po.
Myślniki w nazwie zamieniają się na spacje w podpisie.

Wskazówki do par przed/po: to samo miejsce, ta sama odległość i światło, telefon w tej samej orientacji;
najlepiej bez znaku wodnego na całości (logo może zostać w rogu). Pamiętaj o zgodzie klientów na publikację.

Zdjęcia „gabinet”, „specjalista” są wyświetlane w czerni i bieli (spójnie z obecnymi) – jeśli chcesz kolor,
usuń `filter: grayscale(1)` w `src/components/About.astro`.

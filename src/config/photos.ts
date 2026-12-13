/**
 * Miejsca na własne zdjęcia (szczegóły: ZDJECIA.md).
 * Wrzuć plik do src/assets/moje/ pod podaną nazwą – strona użyje go automatycznie
 * zamiast zdjęcia zastępczego (lub doda go do galerii przed/po).
 */
import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/moje/*.{jpg,jpeg,png,webp,avif}', { eager: true });

const byName = new Map<string, ImageMetadata>();
for (const [path, mod] of Object.entries(files)) {
  const name = path.split('/').pop()!.replace(/\.(jpe?g|png|webp|avif)$/i, '').toLowerCase();
  byName.set(name, mod.default);
}

/** Zwraca własne zdjęcie o danej nazwie (bez rozszerzenia) albo undefined. */
export const ownPhoto = (name: string) => byName.get(name);

export type Pair = { id: string; before: ImageMetadata; after: ImageMetadata; title: string };

/** Pary przed/po: pp-<nazwa>-przed.jpg + pp-<nazwa>-po.jpg (np. pp-ramie-przed.jpg / pp-ramie-po.jpg). */
export const ownPairs: Pair[] = [...byName.keys()]
  .filter((n) => /^pp-.+-przed$/.test(n))
  .sort()
  .flatMap((n) => {
    const id = n.slice(3, -6);
    const after = byName.get(`pp-${id}-po`);
    if (!after) return [];
    return [{ id, before: byName.get(n)!, after, title: id.replace(/[-_]+/g, ' ') }];
  });

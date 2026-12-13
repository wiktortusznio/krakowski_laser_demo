/** Obliczenia kalkulatora ceny – zgodnie z cennikiem i rabatami pakietów (src/config/site.ts). */

export type Quote =
  | { kind: 'individual' }
  | { kind: 'price'; count: number; base: number; total: number; perTreatment: number; saving: number; firstPromo: number | null };

const r2 = (x: number) => Math.round(x * 100) / 100;

/**
 * @param price  cena jednego zabiegu z cennika (null = ustalana indywidualnie)
 * @param count  liczba zabiegów w pakiecie (1, 3, 5)
 * @param discount rabat pakietu od łącznej sumy (0, 0.2, 0.3)
 * @param promo  rabat promocji „pierwszy zabieg” (np. 0.2) – tylko przy pojedynczym zabiegu, bo promocje nie łączą się
 */
export function quote(price: number | null, count: number, discount: number, promo: number | null = null): Quote {
  if (price == null) return { kind: 'individual' };
  const base = r2(price * count);
  const total = r2(base * (1 - discount));
  return {
    kind: 'price',
    count,
    base,
    total,
    perTreatment: r2(total / count),
    saving: r2(base - total),
    firstPromo: promo && count === 1 ? r2(price * (1 - promo)) : null,
  };
}

const fmt0 = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 0 });
const fmt2 = new Intl.NumberFormat('pl-PL', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
/** 199 → „199 zł”, 477.6 → „477,60 zł”, 1045 → „1045 zł” (separator tysięcy wg pl-PL) */
export const zl = (x: number) => `${Number.isInteger(x) ? fmt0.format(x) : fmt2.format(x)} zł`;

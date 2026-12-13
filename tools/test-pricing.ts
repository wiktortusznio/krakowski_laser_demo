// Test kalkulatora: node tools/test-pricing.ts
import { quote, zl } from '../src/lib/pricing.ts';
import { priceGroups, packages } from '../src/config/site.ts';
let fail = 0;
const eq = (a: unknown, b: unknown, m: string) => { if (JSON.stringify(a) !== JSON.stringify(b)) { fail++; console.error('✗', m, a, '≠', b); } };
const expected: Record<string, number | null> = { s25: 199, s50: 249, s75: 299, m100: 349, m125: 419, m150: 499, xl: null, brwi: 249 };
for (const g of priceGroups) for (const r of g.rows) {
  eq(r.price, expected[r.id], `cena ${r.id}`);
  for (const p of packages) {
    const q = quote(r.price, p.count, p.discount, 0.2);
    if (r.price == null) { eq(q.kind, 'individual', `${r.id} indywidualnie`); continue; }
    if (q.kind !== 'price') { fail++; continue; }
    const total = Math.round(r.price * p.count * (1 - p.discount) * 100) / 100;
    eq(q.total, total, `${r.id} × ${p.count}`);
    eq(q.firstPromo, p.count === 1 ? Math.round(r.price * 0.8 * 100) / 100 : null, `${r.id} promo ×${p.count}`);
  }
}
const q3 = quote(199, 3, 0.2); eq(q3.kind === 'price' && [q3.total, q3.perTreatment, q3.saving], [477.6, 159.2, 119.4], 'pakiet 3 × 199');
const q5 = quote(499, 5, 0.3); eq(q5.kind === 'price' && [q5.total, q5.perTreatment, q5.saving], [1746.5, 349.3, 748.5], 'pakiet 5 × 499');
eq(zl(477.6), '477,60 zł', 'format'); eq(zl(199), '199 zł', 'format int');
console.log(fail ? `BŁĘDY: ${fail}` : 'Kalkulator: wszystkie testy OK');
process.exit(fail ? 1 : 0);

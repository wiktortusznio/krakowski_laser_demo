// Przygotowuje zdjęcia pobrane z krakowskilaser.pl (folder zrodla/) do użycia na stronie.
// Uruchom: node tools/prepare-images.mjs
import sharp from 'sharp';
const Z = 'zrodla/';
const O = 'src/assets/img/';
const q = { quality: 88, mozjpeg: true };

const ex = (f, left, top, width, height) =>
  sharp(Z + f).extract({ left, top, width, height }).flatten({ background: '#000' });

// Zdjęcia ogólne (największe wersje)
await sharp(Z + 'slajd1.jpg').jpeg(q).toFile(O + 'hero-zabieg.jpg');
await sharp(Z + 'slajd2.jpg').jpeg(q).toFile(O + 'zabieg-makijaz.jpg');
await sharp(Z + 'slajd3.jpg').jpeg(q).toFile(O + 'zabieg-przedramie.jpg');
await sharp(Z + 'usuwanie-tatuazu.jpg').jpeg(q).toFile(O + 'kolejne-sesje.jpg');
await sharp(Z + '0c8bcba9e76aa2ccb244abcbc69e3e26_lasersolase.jpg').jpeg(q).toFile(O + 'laser-solase.jpg');
// "Poznaj nas" – dwa czarno-białe zdjęcia z ramki
await ex('650a16daa4e0e757bd6d34d0af697df9_poznajnas.png', 22, 22, 255, 405).jpeg(q).toFile(O + 'poznaj-1.jpg').catch(e => console.warn(e.message));
await ex('650a16daa4e0e757bd6d34d0af697df9_poznajnas.png', 301, 22, 255, 405).jpeg(q).toFile(O + 'poznaj-2.jpg').catch(e => console.warn(e.message));

// Pary przed / po (oryginały to zdjęcia sklejone obok siebie)
// 2.jpg – góra/dół
await ex('2.jpg', 0, 0, 1200, 568).jpeg(q).toFile(O + 'pp-napis-przed.jpg');
await ex('2.jpg', 0, 600, 1200, 568).jpeg(q).toFile(O + 'pp-napis-po.jpg');
// 8.png – lewo/prawo
await ex('8.png', 0, 0, 915, 1920).jpeg(q).toFile(O + 'pp-przedramie-przed.jpg');
await ex('8.png', 960, 0, 915, 1920).jpeg(q).toFile(O + 'pp-przedramie-po.jpg');
// 3.jpg – brwi (makijaż permanentny)
await ex('3.jpg', 0, 0, 537, 1200).jpeg(q).toFile(O + 'pp-brwi-przed.jpg');
await ex('3.jpg', 600, 0, 537, 1200).jpeg(q).toFile(O + 'pp-brwi-po.jpg');
// 1.jpg – dłoń (różne ujęcia, pokazujemy obok siebie)
await ex('1.jpg', 64, 91, 535, 1017).jpeg(q).toFile(O + 'pp-dlon-przed.jpg');
await ex('1.jpg', 665, 91, 535, 1017).jpeg(q).toFile(O + 'pp-dlon-po.jpg');

// Ikony / OG
await sharp(Z + '257211f7bb116a9d1fa2006f04e2025a_logo.png').resize(1200, 630, { fit: 'contain', background: '#06080c' }).jpeg(q).toFile('public/og.jpg');
await sharp(Z + '257211f7bb116a9d1fa2006f04e2025a_logo.png').resize(180).png().toFile('public/apple-touch-icon.png');
console.log('gotowe');

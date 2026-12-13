/**
 * Treści merytoryczne przeniesione z krakowskilaser.pl.
 * FAQ – przeredagowane wyłącznie stylistycznie.
 * Przeciwwskazania – przeniesione WIERNIE (27 pozycji PL + 27 EN), poprawione tylko literówki
 * oryginału: „przeciwzalapne” → „przeciwzapalne”, „organizmnie” → „organizmie”,
 * „Karmienie piersi” → „Karmienie piersią”; EN: „flover” → „flower”,
 * „chemiotherapeutic agent” → „chemotherapeutic agents”, „Active diseases” → „Active skin diseases”
 * (zgodnie z wersją polską). Kolejność w grupach zachowana jak w oryginale.
 */

export const faq: { q: string; a: string[] }[] = [
  {
    q: 'Na czym polega laserowe usuwanie tatuażu?',
    a: [
      'Laser rozbija barwnik zawarty w tuszu na drobne cząsteczki. Pod wpływem impulsu dochodzi do rozerwania błony komórkowej – barwnik przedostaje się do przestrzeni międzykomórkowej i jest wydalany przez układ limfatyczny. Dzięki temu tatuaż stopniowo znika z ciała.',
    ],
  },
  {
    q: 'Jak często należy powtarzać zabieg?',
    a: [
      'Zabiegi powtarza się mniej więcej co 6–8 tygodni, w zależności od reakcji skóry i rodzaju tatuażu.',
      'Kolejny zabieg można wykonać nawet po niecałych 5 tygodniach, ale jego efekt będzie słabszy – skóra nie zdąży w całości pozbyć się pigmentu rozbitego przy poprzedniej sesji.',
    ],
  },
  {
    q: 'Czy o skórę po zabiegu trzeba szczególnie dbać?',
    a: [
      'Tak. Wszystkie informacje przekażemy Ci po zabiegu, a dodatkowo dostaniesz od nas broszurę ze wszystkimi zaleceniami.',
    ],
  },
  {
    q: 'Po jakim czasie można usunąć świeży tatuaż?',
    a: [
      'Usuwanie można rozpocząć po całkowitym wygojeniu się świeżego tatuażu. Zwykle zalecamy odczekać 6 tygodni.',
    ],
  },
  {
    q: 'Czy warto znieczulić obszar zabiegu? Jeśli tak – czym?',
    a: [
      'Znieczulenie stosuje się najczęściej po to, by zmniejszyć dyskomfort, który może towarzyszyć zabiegowi. Bywa szczególnie pomocne przy dużych tatuażach, gdy skóra musi przyjąć odpowiednio więcej impulsów. To jednak bardzo indywidualna kwestia – w praktyce na znieczulenie decyduje się niewielki odsetek osób.',
      'Dobrym środkiem znieczulającym przy laserowym usuwaniu tatuażu są maści na bazie lidokainy, dostępne bez recepty w internecie i w niektórych aptekach. Uchodzą za bardzo bezpieczne, jednak przed użyciem takiej maści zawsze zalecamy konsultację z lekarzem.',
    ],
  },
  {
    q: 'Jak szybko widać efekty po pierwszej sesji?',
    a: [
      'Tuż po pierwszej sesji tatuaż może wydawać się ciemniejszy niż przed nią – warto cierpliwie poczekać, aż skóra wchłonie jak najwięcej pigmentu. Tatuaż zacznie jaśnieć po 2–4 tygodniach, a pełny efekt będzie widoczny po 6–8 tygodniach.',
    ],
  },
  {
    q: 'Ile sesji trzeba wykonać, aby pozbyć się tatuażu?',
    a: [
      'Jeśli tatuaż jest płytko osadzony w skórze, czasem wystarczy jedna wizyta, by przygotować go pod cover, lub dwie, by pozbyć się go na zawsze. To jednak bardzo indywidualna kwestia, zależna m.in. od tego, jak głęboko wprowadzono tusz, jak jest mocny, ile lat ma tatuaż, czy tusz wprowadzono standardową metodą oraz jaki jest jego rodzaj i kolor.',
      'Przy bardzo mocnych tuszach i tatuażach osadzonych głęboko pod skórą zwykle potrzebne są 2–3 sesje, aby dokładniej określić całkowitą liczbę zabiegów potrzebnych do usunięcia tatuażu.',
    ],
  },
];

export type ContraGroup = { id: string; pl: string; en: string; items: { pl: string; en: string }[] };

export const contraindications: ContraGroup[] = [
  {
    id: 'skora',
    pl: 'Skóra',
    en: 'Skin',
    items: [
      { pl: 'Opalenizna (4 tyg. przed zabiegiem)', en: 'Tan (4 weeks before the treatment)' },
      {
        pl: 'Aktywne choroby skóry (np. łuszczyca, liszaj, atopowe zapalenie skóry i inne)',
        en: 'Active skin diseases (e.g., psoriasis, lichen, atopic dermatitis, and others)',
      },
      {
        pl: 'Czynna infekcja skóry (np. opryszczka, liszajec i inne)',
        en: 'Active skin infection (e.g., herpes, impetigo and others)',
      },
      { pl: 'Peelingi (na 4 tyg. przed zabiegiem)', en: 'Peeling (4 weeks before the treatment)' },
      {
        pl: 'Depilacja woskiem lub pęsetą na 2 tyg. przed zabiegiem – w okolicy poddawanej zabiegowi',
        en: 'Epilation with wax or tweezers 2 weeks before the procedure – in the area of the treatment',
      },
      { pl: 'Bardzo sucha i bardzo wrażliwa skóra', en: 'Very dry and very sensitive skin' },
      { pl: 'Bielactwo', en: 'Vitiligo' },
      {
        pl: 'Skłonność do powstawania bliznowców (keloidów), blizn hipertroficznych',
        en: 'Tendency to keloids, hypertrophic scars',
      },
    ],
  },
  {
    id: 'leki',
    pl: 'Leki i zioła',
    en: 'Medicines and herbs',
    items: [
      {
        pl: 'Leki światłouczulające (np. retinoidy, antybiotyki, leki przeciwzapalne, chemioterapeutyki, leki przeciwdepresyjne, leki przeciwgrzybicze i inne)',
        en: 'Light sensitizing drugs (e.g., retinoids, antibiotics, anti-inflammatory drugs, chemotherapeutic agents, antidepressants, antimycotic drugs and others)',
      },
      {
        pl: 'Zioła światłouczulające (np. skrzyp, rumianek, dziurawiec, nagietek, pokrzywa, koper włoski, arcydzięgiel, aminek zwyczajny, ruta, bergamotka, bratek, arnika, bylica pospolita i inne – przestać używać na minimum 3 tygodnie przed zabiegiem)',
        en: 'Light sensitizing herbs (e.g., field horsetail, chamomile, St. John’s wort, calendula, nettle, fennel, angelica, bisnaga, rue, bergamot, love-in-idleness flower, arnica, mugwort, and others – stop using at least 3 weeks before the treatment)',
      },
      { pl: 'Stosowanie sterydów, antybiotyków (krem lub tabletki)', en: 'Steroids, antibiotics (cream or tablets)' },
      {
        pl: 'Stosowanie retinoidów doustnych w ciągu ostatnich 6 miesięcy',
        en: 'Oral retinoids in the last 6 months',
      },
      {
        pl: 'Spożycie lub okres 6 miesięcy od zakończenia przyjmowania leków przeciwtrądzikowych',
        en: 'Anti-acne medicines (6 months after taking anti-acne medicines)',
      },
      {
        pl: 'Antybiotykoterapia (4 tyg. od zakończenia terapii)',
        en: 'Antibiotics (4 weeks after the end of therapy)',
      },
    ],
  },
  {
    id: 'choroby',
    pl: 'Choroby i stan zdrowia',
    en: 'Diseases and health',
    items: [
      {
        pl: 'Stan zapalny w organizmie (np. przeziębienie, grypa, angina itp.)',
        en: 'Inflammation (e.g. cold, flu, tonsillitis and others)',
      },
      {
        pl: 'Zaburzenia krzepnięcia krwi, stosowanie leków zmniejszających krzepliwość krwi',
        en: 'Blood coagulation disorders, anticoagulant drugs',
      },
      { pl: 'Padaczka', en: 'Epilepsy' },
      { pl: 'Choroba nowotworowa', en: 'Cancer' },
      { pl: 'Rozrusznik serca', en: 'Pacemaker' },
      {
        pl: 'Choroby hormonalne oraz endokrynologiczne, takie jak np. zespół policystycznych jajników, cukrzyca i inne',
        en: 'Hormonal and endocrine diseases such as polycystic ovary syndrome, diabetes, and others',
      },
      {
        pl: 'Zakażenia wirusowe: HIV, WZW, HPV (opryszczka) i inne',
        en: 'Viral infections: HIV, hepatitis, HPV (herpes) and others',
      },
      { pl: 'Zakażenia bakteryjne', en: 'Bacterial infections' },
      {
        pl: 'Czynne choroby autoimmunologiczne (np. toczeń układowy, twardzina i inne)',
        en: 'Autoimmune diseases (e.g., systemic lupus, scleroderma, and others)',
      },
    ],
  },
  {
    id: 'inne',
    pl: 'Ciąża i inne',
    en: 'Pregnancy and other',
    items: [
      { pl: 'Ciąża', en: 'Pregnancy' },
      { pl: 'Karmienie piersią', en: 'Breast-feeding' },
      {
        pl: 'Spożywanie alkoholu (24 godziny przed zabiegiem)',
        en: 'Consuming alcohol (24 hours before the treatment)',
      },
      {
        pl: 'Nadmierne oczekiwania wobec efektów zabiegu',
        en: 'Excessive expectations of the effects of the treatment',
      },
    ],
  },
];

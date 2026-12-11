/* Mock data: Krumm, a motion and identity studio in Vienna (Mariahilf). "Today" is late October 2026. */

export const IMG = '/images/krumm';

export const STUDIO = {
  name: 'Krumm',
  full: 'Krumm Studio',
  line: 'Motion & identity studio',
  street: 'Gumpendorfer Straße 81',
  city: '1060 Wien, Austria',
  coords: '48.1946° N  16.3501° E',
  email: 'hello@krumm.example',
  jobs: 'jobs@krumm.example',
  phone: '+43 1 905 21 18',
  phoneHref: '+4319052118',
  est: 2013,
  people: 14,
};

export const NAV = [
  { id: 'work', l: 'Work' },
  { id: 'services', l: 'Services' },
  { id: 'studio', l: 'Studio' },
  { id: 'index', l: 'Index' },
  { id: 'contact', l: 'Contact' },
];

/** Hero type: two long rows on wide screens, four short rows on phones. */
export const HERO_ROWS = {
  wide: ['KRUMM STUDIO', 'BENT ON MOTION'],
  tall: ['KRUMM', 'STUDIO', 'BENT ON', 'MOTION'],
};

export const STATEMENT =
  'Krumm is a motion and identity studio in *Vienna.* We *bend* type, build brands that *move* and cut title sequences for film, stage and screen. Fourteen people, one rule: if it can stand still, it can also *move.*';

export type Tag = 'Identity' | 'Motion' | 'Campaign' | 'Type';
export const TAGS: Tag[] = ['Identity', 'Motion', 'Campaign', 'Type'];

export type Work = {
  id: string;
  a: string;
  b: string;
  client: string;
  year: number;
  tags: Tag[];
  text: string;
  img: string;
  alt: string;
};

export const WORK: Work[] = [
  {
    id: 'halle',
    a: 'Halle',
    b: 'Nord',
    client: 'Halle Nord, Hamburg',
    year: 2026,
    tags: ['Identity', 'Motion'],
    text: 'Identity for a contemporary dance house. The logotype stretches with the tempo of each season’s programme.',
    img: 'work-1.jpg',
    alt: 'A dancer mid-leap in an empty concrete hall',
  },
  {
    id: 'kalte',
    a: 'Kalte',
    b: 'Stadt',
    client: 'Kaltblut Films',
    year: 2025,
    tags: ['Motion'],
    text: 'Main titles for an eight-part Viennese noir. 92 seconds, shot on a wet rooftop and finished in the edit.',
    img: 'work-2.jpg',
    alt: 'A figure with an umbrella on a rainy cobbled street at night',
  },
  {
    id: 'volt',
    a: 'Volt',
    b: 'Radio',
    client: 'Volt Radio, Berlin',
    year: 2025,
    tags: ['Identity', 'Motion'],
    text: 'Rebrand for an independent station. The wordmark compresses with the loudness of whatever is on air.',
    img: 'work-3.jpg',
    alt: 'A radio host’s hands on a mixing desk in front of a microphone',
  },
  {
    id: 'atlas',
    a: 'Atlas',
    b: 'Run',
    client: 'Atlas Running Co.',
    year: 2024,
    tags: ['Campaign', 'Motion'],
    text: 'Launch campaign for a racing shoe: one film shot at 4 a.m. on the Ringstraße, 40 cut-downs, 6 city posters.',
    img: 'work-4.jpg',
    alt: 'A runner on an empty boulevard at dawn, shot from a low angle',
  },
  {
    id: 'sans',
    a: 'Krumm',
    b: 'Sans',
    client: 'In-house typeface',
    year: 2024,
    tags: ['Type'],
    text: 'Our own variable typeface: nine weights, four widths and a curve axis that bends every letter up to 18°.',
    img: 'work-5.jpg',
    alt: 'A designer in front of large type proofs pinned to a studio wall',
  },
  {
    id: 'noise',
    a: 'Noise',
    b: 'Week',
    client: 'Noise Week, Linz',
    year: 2023,
    tags: ['Campaign', 'Identity', 'Type'],
    text: 'Festival campaign: 300 posters pasted across Linz, each one warped by the waveform of a different act.',
    img: 'work-6.jpg',
    alt: 'A crowd with raised hands under strobe light at a concert',
  },
];

export const SERVICES = [
  {
    key: 'Identity',
    name: 'Brand identity',
    line: 'Logotypes, type systems and rules that hold from a favicon to a twelve-metre banner.',
    items: ['Strategy workshop', 'Logotype and wordmark', 'Type and colour system', 'Brand guidelines'],
    time: '8–14 weeks',
    from: 'from €30k',
  },
  {
    key: 'Motion',
    name: 'Motion systems',
    line: 'How a brand moves: easing, rhythm, transitions and templates your own team can use.',
    items: ['Motion principles', 'Logo animation', 'After Effects and Rive templates', 'Social toolkits'],
    time: '4–8 weeks',
    from: 'from €18k',
  },
  {
    key: 'Titles',
    name: 'Title sequences',
    line: 'Main titles, trailers and idents for film, series and stage, from first board to broadcast master.',
    items: ['Concept boards', 'Typography and edit', 'Animation and compositing', 'Broadcast deliverables'],
    time: '6–12 weeks',
    from: 'from €25k',
  },
  {
    key: 'Type',
    name: 'Custom type',
    line: 'Display faces and variable fonts drawn in-house, licensed or made exclusive to one brand.',
    items: ['Display typefaces', 'Variable fonts', 'Lettering', 'Font engineering'],
    time: '3–9 months',
    from: 'from €22k',
  },
  {
    key: 'Campaigns',
    name: 'Campaigns',
    line: 'Posters, films and cut-downs for launches that need to be seen across a whole city.',
    items: ['Key visual', 'Outdoor and print', 'Film and cut-downs', 'Social roll-out'],
    time: '4–10 weeks',
    from: 'from €35k',
  },
  {
    key: 'Spaces',
    name: 'Exhibition & spatial',
    line: 'Exhibition graphics, wayfinding and screen content for rooms people walk through.',
    items: ['Exhibition graphics', 'Wayfinding', 'Projection and LED content', 'Signage'],
    time: '8–16 weeks',
    from: 'from €40k',
  },
];

export const STATS = [
  { n: 13, l: 'Years bending type in Vienna' },
  { n: 212, l: 'Projects shipped since 2013' },
  { n: 41, l: 'Title sequences for film and series' },
  { n: 27, l: 'International design awards' },
];

export const CLIENTS = [
  { name: 'Halle Nord', s: 'Hamburg' },
  { name: 'Kaltblut Films', s: 'Vienna' },
  { name: 'Volt Radio', s: 'Berlin' },
  { name: 'Atlas Running', s: 'Copenhagen' },
  { name: 'Noise Week', s: 'Linz' },
  { name: 'Salon Rouge', s: 'Vienna' },
  { name: 'Mira Optics', s: 'Zurich' },
  { name: 'Verlag Ostwind', s: 'Leipzig' },
  { name: 'Donau Ballet', s: 'Budapest' },
  { name: 'Fabrik 12', s: 'Graz' },
  { name: 'Filmtage Wien', s: 'Vienna' },
  { name: 'Lumen Bank', s: 'Munich' },
];

export const TEAM = [
  { name: 'Lea Hofbauer', role: 'Founder, creative director', since: 2013 },
  { name: 'Jonas Reiter', role: 'Partner, motion director', since: 2014 },
  { name: 'Mirela Kovač', role: 'Type designer', since: 2017 },
  { name: 'Tomás Ferreira', role: '3D and compositing lead', since: 2019 },
  { name: 'Ida Strand', role: 'Design director, identity', since: 2020 },
  { name: 'Paul Wenger', role: 'Executive producer', since: 2021 },
];

export type Entry = { no: number; project: string; client: string; disc: string; city: string; year: number; text: string; credits: string };

export const INDEX: Entry[] = [
  { no: 1, project: 'Halle Nord', client: 'Halle Nord', disc: 'Identity', city: 'Hamburg', year: 2026, text: 'A stretching logotype, a season poster system and 60 trailers cut from rehearsal footage.', credits: 'Lea Hofbauer, Ida Strand, Jonas Reiter' },
  { no: 2, project: 'Kalte Stadt', client: 'Kaltblut Films', disc: 'Title sequence', city: 'Vienna', year: 2025, text: 'Main titles for an eight-part noir series. Practical rain, macro lenses and one custom stencil face.', credits: 'Jonas Reiter, Tomás Ferreira' },
  { no: 3, project: 'Volt Radio', client: 'Volt Radio', disc: 'Identity', city: 'Berlin', year: 2025, text: 'A variable wordmark that reacts to loudness on air, plus on-air idents and a studio signage kit.', credits: 'Ida Strand, Mirela Kovač' },
  { no: 4, project: 'Atlas Run', client: 'Atlas Running Co.', disc: 'Campaign', city: 'Copenhagen', year: 2024, text: 'Launch film, 40 cut-downs and six city posters for a carbon-plate racing shoe.', credits: 'Lea Hofbauer, Jonas Reiter, Paul Wenger' },
  { no: 5, project: 'Krumm Sans', client: 'In-house', disc: 'Type', city: 'Vienna', year: 2024, text: 'A variable grotesk with nine weights, four widths and a curve axis. Free for students.', credits: 'Mirela Kovač' },
  { no: 6, project: 'Salon Rouge', client: 'Salon Rouge', disc: 'Identity', city: 'Vienna', year: 2023, text: 'Identity, menu and neon for a late-night cabaret in the 7th district.', credits: 'Ida Strand' },
  { no: 7, project: 'Noise Week', client: 'Noise Week', disc: 'Campaign', city: 'Linz', year: 2023, text: '300 wheat-pasted posters, each warped by the waveform of a different act on the line-up.', credits: 'Lea Hofbauer, Mirela Kovač' },
  { no: 8, project: 'Clear Sight', client: 'Mira Optics', disc: 'Motion', city: 'Zurich', year: 2022, text: 'Six product films for a lens maker, shot through their own glass.', credits: 'Tomás Ferreira, Paul Wenger' },
  { no: 9, project: 'Ostwind Classics', client: 'Verlag Ostwind', disc: 'Identity', city: 'Leipzig', year: 2022, text: 'Covers and a type system for a 40-title paperback series.', credits: 'Ida Strand' },
  { no: 10, project: 'Season 21/22', client: 'Donau Ballet', disc: 'Campaign', city: 'Budapest', year: 2021, text: 'Season campaign built from long-exposure photographs of the company in rehearsal.', credits: 'Lea Hofbauer, Jonas Reiter' },
  { no: 11, project: 'Fabrik 12', client: 'Fabrik 12', disc: 'Spatial', city: 'Graz', year: 2020, text: 'Exhibition graphics and wayfinding for a converted steelworks, printed straight onto concrete.', credits: 'Ida Strand, Paul Wenger' },
  { no: 12, project: 'Festival Trailer', client: 'Filmtage Wien', disc: 'Motion', city: 'Vienna', year: 2019, text: 'A 45-second festival trailer animated entirely from scanned film leader.', credits: 'Jonas Reiter, Tomás Ferreira' },
];

export const NEEDS = ['Identity', 'Motion', 'Titles', 'Type', 'Campaign', 'Spatial'];
export const BUDGETS = ['Under €25k', '€25–60k', '€60–120k', '€120k+'];
export const WHEN = ['As soon as possible', 'In the next 3 months', 'Later in 2027', 'Just exploring'];

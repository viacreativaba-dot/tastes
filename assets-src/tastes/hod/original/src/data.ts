/* Mock data: hod, an architecture and interior practice in Chicago, founded 1971 in a Fulton Market printworks. */

export const IMG = '/images/hod';

export const FIRM = {
  name: 'hod',
  full: 'hod architecture & interiors',
  founded: 1971,
  street: '1127 W Fulton Market',
  floor: '3rd floor',
  city: 'Chicago, IL 60607',
  phone: '(312) 555-0147',
  tel: '+13125550147',
  studio: 'studio@hod.example',
  budget: 'budget@hod.example',
  press: 'press@hod.example',
  jobs: 'jobs@hod.example',
  hours: 'Mon to Fri, 9:00 to 18:00',
};

export const NAV = [
  { id: 'studio', label: 'Studio' },
  { id: 'works', label: 'Works' },
  { id: 'values', label: 'Values' },
  { id: 'services', label: 'Services' },
  { id: 'team', label: 'Team' },
  { id: 'contact', label: 'Contact' },
] as const;
export type SectionId = (typeof NAV)[number]['id'];

export const SERVICES = [
  { n: 'Architecture', t: 'New buildings and extensions, from the first site week to handover. Eleven projects a year, no hand-offs.', img: 'pine-facade.jpg' },
  { n: 'Interiors', t: 'Rooms, joinery and lighting drawn by the same team that draws the walls around them.', img: 'interior-white.jpg' },
  { n: 'Furniture', t: 'Desks, shelving and handrails drawn at full size and built by Chicago workshops we have known for years.', img: 'cream-stone.jpg' },
  { n: 'Renovation', t: 'Two-flats, foundries and bathhouses given a second life, with their best parts left alone.', img: 'window-cream.jpg' },
  { n: 'Heritage', t: 'Surveys, consents and careful repair for listed and landmark buildings.', img: 'elevations.jpg' },
  { n: 'Site planning', t: 'Trees, light and neighbours counted before a single line goes on paper.', img: 'site-rebar.jpg' },
] as const;

export const VALUE_IMG = ['pine-facade.jpg', 'cream-stone.jpg', 'site-rebar.jpg'];
export const VALUE_WORD = ['Site + light', 'Craft + repair', 'People + time'];

export const QUOTE = {
  text: 'They spent a week on our street with a light meter before drawing a single line. Ten years on, the house still reads the daylight better than we do.',
  who: 'Private client, Kimbark House, 2022',
};

export const SOCIALS = [
  { id: 'instagram', label: 'Instagram', href: '#' },
  { id: 'linkedin', label: 'LinkedIn', href: '#' },
  { id: 'pinterest', label: 'Pinterest', href: '#' },
  { id: 'youtube', label: 'YouTube', href: '#' },
] as const;

export const STATS = [
  { v: '212', l: 'Buildings and interiors completed' },
  { v: '24', l: 'Architects, interior designers and model makers' },
  { v: '9', l: 'AIA Chicago design awards' },
  { v: '48%', l: 'Of our work comes from returning clients' },
];

export const TIMELINE = [
  { y: '1971', t: 'Ruth Hollis and Marten Ode rent the top floor of a printworks on West Fulton Market.' },
  { y: '1984', t: 'First public building: the Austin Branch Library, still open six days a week.' },
  { y: '1997', t: 'The studio moves two floors down. The old press room becomes the model shop.' },
  { y: '2011', t: 'Nora Hollis becomes director after eleven years as a project architect.' },
  { y: '2018', t: 'Daniel Okafor opens the interiors studio. Furniture is now drawn in-house.' },
  { y: '2024', t: 'Lakeview Branch Library wins the AIA Chicago Design Excellence Award.' },
];

export type Kind = 'Residential' | 'Workplace' | 'Cultural' | 'Interiors';
export const KINDS: Kind[] = ['Residential', 'Workplace', 'Cultural', 'Interiors'];

export type Project = {
  id: string;
  no: string;
  name: string;
  place: string;
  kind: Kind;
  year: string;
  status: string;
  client: string;
  area: string;
  lead: string;
  team: string;
  img: string;
  /** focal point for crops */
  pos?: string;
  summary: string;
  body: string[];
  scope: string[];
};

export const PROJECTS: Project[] = [
  {
    id: 'lakeview', no: '01', name: 'Lakeview Branch Library', place: 'Lakeview, Chicago', kind: 'Cultural', year: '2023', status: 'Completed',
    client: 'Chicago Public Library', area: '31,000 sq ft', lead: 'Nora Hollis', team: 'Nora Hollis, Mei Arakawa, Theo Brandt, Priya Raman',
    img: 'library.jpg', pos: '50% 55%',
    summary: 'A neighbourhood library under a sawtooth roof of board-formed concrete, with one reading room for 140 people lit from the north all day.',
    body: [
      'The old branch was a low brick box with blinds drawn on every window. We spent a week on the site with a light meter before drawing anything, and the roof came straight out of that week: six north-facing clerestories, no direct sun on the reading tables, no glare on screens.',
      'The concrete was poured against rough-sawn pine boards so the grain prints into the walls. Shelving, reading tables and the long service desk are white oak, built by a joinery shop on Lake Street. The children’s library opens onto a walled garden on Ashland Avenue that the branch uses for story hour from May to October.',
    ],
    scope: ['Architecture', 'Interiors', 'Furniture', 'Landscape coordination'],
  },
  {
    id: 'kimbark', no: '02', name: 'Kimbark House', place: 'Hyde Park, Chicago', kind: 'Residential', year: '2022', status: 'Completed',
    client: 'Private client', area: '4,200 sq ft', lead: 'Nora Hollis', team: 'Nora Hollis, Jonah Lutz, Elsa Nyberg',
    img: 'kimbark.jpg', pos: '50% 50%',
    summary: 'A 1912 brick two-flat turned into one house for a family of five, with a three-storey stair hall cut through the middle.',
    body: [
      'We kept the street facade exactly as it was and rebuilt the rear wall in reclaimed Chicago common brick, salvaged from a warehouse demolition in Bridgeport. Inside, the two stacked apartments become one house around a new stair hall that pulls daylight down to the kitchen.',
      'Floors are the original maple, sanded and oiled. The new steel windows at the back are set deep in the brick so the summer sun never reaches the glass after 11 a.m.',
    ],
    scope: ['Architecture', 'Interiors', 'Structural coordination'],
  },
  {
    id: 'astor', no: '03', name: 'Astor Street Apartment', place: 'Gold Coast, Chicago', kind: 'Interiors', year: '2021', status: 'Completed',
    client: 'Private client', area: '2,600 sq ft', lead: 'Daniel Okafor', team: 'Daniel Okafor, Ines Kowalczyk',
    img: 'astor.jpg', pos: '50% 50%',
    summary: 'A 1929 co-op apartment for a retired couple and a library of 6,000 books, in white oak, lime plaster and travertine.',
    body: [
      'The brief was one sentence: every book on a shelf, none of them in the bedroom. White oak shelving runs the full length of the gallery, 41 feet, with a rolling ladder on a bronze rail we had cast in Pilsen.',
      'Walls are lime plaster in three coats, left unpainted. The kitchen is a single block of honed travertine. New steel casements sit in the original openings so the building’s board approved them in one meeting.',
    ],
    scope: ['Interiors', 'Joinery', 'Lighting', 'Furniture selection'],
  },
  {
    id: 'foundry', no: '04', name: 'Kinzie Foundry Offices', place: 'River West, Chicago', kind: 'Workplace', year: '2024', status: 'Completed',
    client: 'Northpier Freight', area: '58,000 sq ft', lead: 'Daniel Okafor', team: 'Daniel Okafor, Marcus Bell, Lucía Ferrer, Kofi Mensah',
    img: 'foundry.jpg', pos: '50% 50%',
    summary: 'A 1924 iron foundry converted into one open work hall for 380 people, with the crane rails left overhead.',
    body: [
      'The casting floor is 260 feet long and 48 feet high. Rather than fill it with floors, we kept it as one room and hung a steel mezzanine along the north wall for the meeting rooms, so every desk sees the full length of the hall.',
      'The oak desks were built by a shop in Pilsen in four sizes. Acoustic panels sit behind the original timber roof boards, which were lifted, cleaned and put back in their numbered order.',
    ],
    scope: ['Architecture', 'Workplace strategy', 'Interiors', 'Furniture'],
  },
  {
    id: 'pilsen', no: '05', name: 'Pilsen School of Music', place: 'Pilsen, Chicago', kind: 'Cultural', year: '2025', status: 'Completed',
    client: 'Pilsen Community Music Trust', area: '22,500 sq ft', lead: 'Mei Arakawa', team: 'Mei Arakawa, Theo Brandt, Sam Whitfield',
    img: 'pilsen.jpg', pos: '50% 50%',
    summary: 'A community music school in an 1896 public bathhouse: 22 practice rooms and a 180-seat recital hall where the pool used to be.',
    body: [
      'The bathhouse sat empty for thirty years. We kept the glazed brick, the clerestory and the tiled pool basin, and built the recital hall inside the basin so the audience sits on raked oak benches below street level.',
      'Practice rooms are boxes within boxes, isolated on rubber pads, so a drum kit and a cello can play next to each other. The courtyard hosts free concerts every Thursday in summer.',
    ],
    scope: ['Architecture', 'Acoustic coordination', 'Interiors', 'Heritage consent'],
  },
  {
    id: 'geneva', no: '06', name: 'Lake Geneva Cabin', place: 'Lake Geneva, Wisconsin', kind: 'Residential', year: '2020', status: 'Completed',
    client: 'Private client', area: '1,450 sq ft', lead: 'Jonah Lutz', team: 'Jonah Lutz, Nora Hollis',
    img: 'cabin.jpg', pos: '50% 60%',
    summary: 'A weekend cabin on a wooded lot above the lake: one long room in charred cedar under a single pitched roof.',
    body: [
      'The lot slopes 30 feet to the water through old oaks, and we moved the cabin twice on paper to keep every one of them. It sits on twelve steel piers, so the roots and the ground cover run underneath.',
      'One long room holds the kitchen, the table and the fire. A sleeping loft sits under the ridge, and a screened porch at the west end faces the sunset over the lake.',
    ],
    scope: ['Architecture', 'Interiors', 'Site planning'],
  },
];

export const PARTNERS = [
  { name: 'Nora Hollis', role: 'Director, lead architect', mail: 'nora@hod.example', img: 'team-nora.jpg', since: 'At hod since 2000', note: 'Leads the public buildings. Grew up in the studio and still keeps her mother’s drafting stool.' },
  { name: 'Daniel Okafor', role: 'Partner, interiors', mail: 'daniel@hod.example', img: 'team-daniel.jpg', since: 'At hod since 2012', note: 'Runs the interiors studio and the furniture shop. Draws every handrail at full size.' },
  { name: 'Mei Arakawa', role: 'Senior architect', mail: 'mei@hod.example', img: 'team-mei.jpg', since: 'At hod since 2015', note: 'Heritage buildings and acoustics. Led the Pilsen School of Music from survey to opening night.' },
];

export const ROSTER = [
  { name: 'Theo Brandt', role: 'Project architect' },
  { name: 'Lucía Ferrer', role: 'Project architect' },
  { name: 'Marcus Bell', role: 'Technical lead' },
  { name: 'Priya Raman', role: 'Architect' },
  { name: 'Jonah Lutz', role: 'Architect' },
  { name: 'Kofi Mensah', role: 'Architect' },
  { name: 'Ines Kowalczyk', role: 'Interior designer' },
  { name: 'Elsa Nyberg', role: 'Interior designer' },
  { name: 'Sam Whitfield', role: 'Model shop' },
  { name: 'Hannah Ostrowski', role: 'Studio manager' },
  { name: 'Ruth Hollis', role: 'Founder, Fridays only' },
  { name: 'Marten Ode', role: 'Founder, 1936 to 2019' },
];

export const VALUES = [
  {
    k: 'site + light',
    lead: 'Every building starts with a week on the site, not a week at a desk.',
    body: 'Before we draw anything we measure the light at four times of day, count the trees worth keeping and knock on the neighbours’ doors. The sawtooth roof at Lakeview came out of that week.',
  },
  {
    k: 'craft + repair',
    lead: 'We choose materials that age well and that a local trade can fix.',
    body: 'Brick, oak, lime plaster, steel windows with replaceable seals. We keep a list of forty Chicago fabricators we have worked with for over ten years, and we visit the shop before anything is made.',
  },
  {
    k: 'people + time',
    lead: 'The partner at your first meeting is the one on site at handover.',
    body: 'No hand-offs to a delivery team. We take on eleven projects a year so the person who sketched your building is the one who answers the phone ten years later.',
  },
];

export const AWARDS = [
  { y: '2024', a: 'Design Excellence Award, AIA Chicago', p: 'Lakeview Branch Library' },
  { y: '2024', a: 'Adaptive Reuse Award, Landmarks Illinois', p: 'Kinzie Foundry Offices' },
  { y: '2023', a: 'Best Public Building, Chicago Architecture Biennial', p: 'Lakeview Branch Library' },
  { y: '2022', a: 'Residential Honor Award, AIA Illinois', p: 'Kimbark House' },
  { y: '2021', a: 'Interiors Honoree, Best of Year', p: 'Astor Street Apartment' },
];

export const SUBJECTS = ['New building', 'Renovation', 'Interiors only', 'Press', 'Careers'] as const;
export type Subject = (typeof SUBJECTS)[number];
export const BUDGETS = ['Under $500k', '$500k to $2M', '$2M to $10M', 'Over $10M', 'Not sure yet'];

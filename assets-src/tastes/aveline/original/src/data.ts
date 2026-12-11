/** Vedra: small lodges, cabins and rooms from the Alps to the Adriatic. All photos are from Unsplash (see sandbox/aveline/credits.md). */

export const IMG = '/images/aveline';
export const img = (n: string) => `${IMG}/${n}.jpg`;

export const BRAND = {
  name: 'Vedra',
  tag: 'Lodges & rooms from the Alps to the Adriatic',
  email: 'stay@vedra.example',
  phone: '+386 4 555 01 20',
  address: 'Cesta svobode 14, 4260 Bled, Slovenia',
};

export const NAV = [
  { label: 'Stays', href: '#stays' },
  { label: 'Our story', href: '#story' },
  { label: 'Journal', href: '#community' },
  { label: 'Questions', href: '#faq' },
];

export type RoomType = {
  id: string;
  name: string;
  size: number;
  sleeps: number;
  bed: string;
  mult: number;
  blurb: string;
  amenities: string[];
  gallery: string[];
};

export type Property = {
  id: string;
  name: string;
  place: string;
  country: string;
  rating: number;
  reviews: number;
  from: number;
  img: string;
  alt: string;
  pitch: string;
  tags: string[];
  rooms: RoomType[];
};

const ROOM_SETS: Record<string, { name: string; blurb: string; bed: string }[]> = {
  default: [
    { name: 'Cosy room', bed: 'Queen bed', blurb: 'Warm wood, a deep bed and a window that opens onto the view.' },
    { name: 'View suite', bed: 'King bed + sofa', blurb: 'A separate lounge, a floor-to-ceiling window and a private terrace.' },
    { name: 'Family loft', bed: 'Queen bed + 2 singles', blurb: 'A two-level loft with room to spread out, breakfast table included.' },
  ],
};

const A_COSY = ['Free Wi-Fi', 'Rain shower', 'Local breakfast basket', 'Heated floors'];
const A_SUITE = ['Private terrace', 'Wood stove', 'Free Wi-Fi', 'Rain shower', 'Coffee station', 'Late check-out'];
const A_LOFT = ['Two bedrooms', 'Kitchenette', 'Free Wi-Fi', 'Board games', 'Cot on request', 'Dog friendly'];

function rooms(prop: string, hero: string, g: [string, string, string, string, string, string]): RoomType[] {
  const base = ROOM_SETS.default;
  const dims = [
    { id: 'cosy', size: 24, sleeps: 2, mult: 1, am: A_COSY, gal: [hero, g[0], g[1]] },
    { id: 'suite', size: 38, sleeps: 3, mult: 1.45, am: A_SUITE, gal: [g[2], hero, g[3]] },
    { id: 'loft', size: 52, sleeps: 5, mult: 1.9, am: A_LOFT, gal: [g[4], g[5], hero] },
  ];
  return dims.map((d, i) => ({
    id: `${prop}-${d.id}`,
    name: base[i].name,
    size: d.size,
    sleeps: d.sleeps,
    bed: base[i].bed,
    mult: d.mult,
    blurb: base[i].blurb,
    amenities: d.am,
    gallery: d.gal,
  }));
}

export const PROPERTIES: Property[] = [
  {
    id: 'jezero', name: 'Jezero Lodge', place: 'Lake Bled', country: 'Slovenia', rating: 4.9, reviews: 412, from: 210, img: img('bled'),
    alt: 'A wooden lodge with a long jetty on a turquoise alpine lake',
    pitch: 'Twelve rooms on a turquoise lake, a jetty for the first swim and breakfast in the boathouse.',
    tags: ['Lake', 'Sauna', 'Boats'],
    rooms: rooms('jezero', img('bled'), [img('room-1'), img('breakfast'), img('room-2'), img('balcony'), img('living'), img('room-4')]),
  },
  {
    id: 'braies', name: 'Boathouse Braies', place: 'Dolomites', country: 'Italy', rating: 4.8, reviews: 268, from: 245, img: img('braies'),
    alt: 'A timber boathouse on a mirror-still Dolomites lake with limestone peaks behind',
    pitch: 'Six rooms in a timber boathouse at the water, with the peaks doubled in the lake at dawn.',
    tags: ['Lake', 'Hiking', 'Quiet'],
    rooms: rooms('braies', img('braies'), [img('room-2'), img('window'), img('room-1'), img('breakfast'), img('stove'), img('room-5')]),
  },
  {
    id: 'vrelo', name: 'Vrelo Cabin', place: 'Una valley', country: 'Bosnia & Herzegovina', rating: 4.8, reviews: 187, from: 118, img: img('house'),
    alt: 'A lit timber cabin among reeds beside a green river at dusk',
    pitch: 'Four cabins beside the emerald Una, string lights on the porch and the river for company.',
    tags: ['River', 'Kayaks', 'Dogs welcome'],
    rooms: rooms('vrelo', img('house'), [img('room-3'), img('stove'), img('room-5'), img('window'), img('living'), img('room-1')]),
  },
  {
    id: 'krosnja', name: 'Krošnja Treehouse', place: 'Fruška Gora', country: 'Serbia', rating: 4.9, reviews: 143, from: 155, img: img('treehouse'),
    alt: 'A small timber treehouse built among tall trees above a quiet forest stream',
    pitch: 'Three treehouses in the oak canopy: a rope bridge, a hot tub below and nothing to do until noon.',
    tags: ['Forest', 'Hot tub', 'Adults only'],
    rooms: rooms('krosnja', img('treehouse'), [img('room-5'), img('window'), img('room-3'), img('balcony'), img('stove'), img('room-4')]),
  },
  {
    id: 'kamen', name: 'Kamen A-frame', place: 'Durmitor', country: 'Montenegro', rating: 4.7, reviews: 96, from: 134, img: img('aframe'),
    alt: 'An A-frame cabin with a glowing glass front in an autumn forest clearing',
    pitch: 'A glass-fronted A-frame at the edge of the national park, with a fire pit and a night sky to match.',
    tags: ['Forest', 'Fire pit', 'Stargazing'],
    rooms: rooms('kamen', img('aframe'), [img('living'), img('room-5'), img('stove'), img('window'), img('room-3'), img('breakfast')]),
  },
  {
    id: 'crvena', name: 'Chalet Crvena', place: 'Bohinj', country: 'Slovenia', rating: 4.8, reviews: 224, from: 172, img: img('chalet'),
    alt: 'A dark timber chalet with red shutters under a rocky Alpine cliff',
    pitch: 'A family-run chalet with red shutters, a wood sauna and the Triglav trails starting at the gate.',
    tags: ['Mountains', 'Sauna', 'Family'],
    rooms: rooms('crvena', img('chalet'), [img('room-4'), img('stove'), img('room-1'), img('breakfast'), img('living'), img('room-2')]),
  },
  {
    id: 'marea', name: 'Marea Rooms', place: 'Hvar', country: 'Croatia', rating: 4.8, reviews: 305, from: 189, img: img('pool'),
    alt: 'Sun loungers and parasols beside an infinity pool at sunset over the sea',
    pitch: 'Nine whitewashed rooms above the harbour with an infinity pool that faces the sunset.',
    tags: ['Sea', 'Pool', 'Sunset'],
    rooms: rooms('marea', img('pool'), [img('room-2'), img('balcony'), img('room-1'), img('breakfast'), img('room-4'), img('window')]),
  },
];

export const FEATURED = ['jezero', 'vrelo', 'krosnja'];

export const STORY = {
  label: 'Our story',
  statement: [
    { t: 'From lakeside boathouses to forest treehouses, we open', dim: false },
    { t: 'a few doors, and keep them small, so every stay feels like a place you were let in on.', dim: true },
  ],
  body: 'Trusted by over <b>38,000 guests</b> since 2019, with an average <b>rating of 4.9★</b>. Seven properties, never more than twelve rooms each, always run by someone who lives nearby.',
  stats: [
    { v: '38k', l: 'Guests hosted' },
    { v: '4.9', l: 'Average rating' },
    { v: '7', l: 'Small properties' },
  ],
};

export const PARTNERS = ['Alpenpost', 'Nordkapp', 'Terraverde', 'Kolibri Air', 'Lagune & Co', 'Sentier'];

export const STRIP = ['Free cancellation up to 7 days before', 'Breakfast from the local bakery', 'Dogs welcome in most cabins', 'No booking fees, ever', 'Rooms from €118 a night'];

export const QUOTES = [
  { q: 'Exactly what we needed, smooth and stress-free!', body: 'We booked a treehouse for our anniversary in three minutes and everything after that was just as easy. Someone left a fire laid and a bottle of local wine at the door. We did not check our phones once.', name: 'Maja Kovač', where: 'Stayed at Krošnja Treehouse', ini: 'MK' },
  { q: 'The quietest sleep we have had in years.', body: 'Jezero Lodge is the rare place that looks like its photos. We swam off the jetty at seven, had breakfast in the boathouse and left with a loaf of bread from the village bakery.', name: 'Daniel Reiter', where: 'Stayed at Jezero Lodge', ini: 'DR' },
  { q: 'Our dog got a better welcome than we did.', body: 'Vrelo Cabin has a towel and a bowl waiting for the dog, kayaks in the shed and a host who texted us the best swimming spot. We are already planning a return in the autumn.', name: 'Amra Hodžić', where: 'Stayed at Vrelo Cabin', ini: 'AH' },
];

export const FAQ = [
  { q: 'How do I book a stay with Vedra?', a: 'Pick a property, choose a room type, set your dates and guests and confirm. You get a reference straight away and a confirmation email within a minute.' },
  { q: 'Can I cancel or change my reservation?', a: 'Yes. Cancel free of charge up to 7 days before arrival. Inside 7 days we keep the first night. Date changes are free whenever the room is open.' },
  { q: 'Do I pay when I book?', a: 'No. You reserve with a card and pay at the property. A first-night deposit is only taken on stays of seven nights or more.' },
  { q: 'Are taxes and fees included in the price?', a: 'Prices are per room per night and include breakfast on request. Local tourist tax (about €2.50 per adult per night) is added on the summary before you confirm.' },
  { q: 'Are dogs and children welcome?', a: 'Children are welcome everywhere except the Krošnja treehouses, which are adults only. Dogs stay free in most cabins; tick the option in the booking.' },
  { q: 'How do I get to the properties without a car?', a: 'Every property page lists the nearest station and a taxi that the host can arrange. Vrelo Cabin and Jezero Lodge both offer a pick-up from the town for €15.' },
];

export const FOOT = {
  cols: [
    { h: 'Stays', l: [['Jezero Lodge', '#stays'], ['Boathouse Braies', '#stays'], ['Krošnja Treehouse', '#stays'], ['All properties', '#stays']] },
    { h: 'Vedra', l: [['Our story', '#story'], ['Guest stories', '#community'], ['Questions', '#faq']] },
    { h: 'Legal', l: [['Privacy', '#'], ['Terms', '#'], ['Cancellation policy', '#']] },
  ],
};

export const PHOTOS = {
  hero: img('dock'),
  night: img('night'),
  fjord: img('fjord'),
  cabin: img('hero'),
  island: img('island'),
  infinity: img('infinity'),
  boat: img('boat'),
  hiker: img('hiker-2'),
  hiker2: img('hiker-1'),
  balcony: img('balcony'),
};

export const TAX_PER_ADULT_NIGHT = 2.5;
export const BREAKFAST_PP = 14;

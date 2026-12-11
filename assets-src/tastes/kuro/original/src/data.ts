export type Taste = 'Fruity' | 'Floral' | 'Chocolate' | 'Nutty' | 'Caramel' | 'Spice';
export const TASTES: Taste[] = ['Fruity', 'Floral', 'Chocolate', 'Nutty', 'Caramel', 'Spice'];
export const ROASTS = ['Light', 'Light-medium', 'Medium', 'Medium-dark', 'Dark'] as const;
export const ROAST_COLOR = ['#c9a36b', '#a97c47', '#7e5430', '#54351f', '#2b1b12'];

export type Coffee = {
  id: string; name: string; origin: string; farm: string; process: 'Washed' | 'Natural' | 'Honey';
  roast: number; // 0..4
  tastes: Taste[]; notes: string; alt: string; price: number; bag: 'light' | 'medium' | 'dark' | 'blend'; tag?: string;
};

export const COFFEES: Coffee[] = [
  { id: 'yirgacheffe', name: 'Yirgacheffe', origin: 'Ethiopia', farm: 'Worka Cooperative, Gedeb', process: 'Washed', roast: 0, tastes: ['Floral', 'Fruity'], notes: 'Bergamot, jasmine, lime', alt: '2,050 m', price: 14.5, bag: 'light', tag: 'Bestseller' },
  { id: 'nyeri', name: 'Nyeri AA', origin: 'Kenya', farm: 'Gatomboya Factory, Nyeri', process: 'Washed', roast: 0, tastes: ['Fruity'], notes: 'Blackcurrant, tomato, cane sugar', alt: '1,800 m', price: 15, bag: 'light', tag: 'New' },
  { id: 'rugali', name: 'Rugali', origin: 'Rwanda', farm: 'Rugali Washing Station', process: 'Natural', roast: 1, tastes: ['Fruity', 'Floral'], notes: 'Strawberry, hibiscus, honey', alt: '1,950 m', price: 15, bag: 'light' },
  { id: 'huila', name: 'Huila', origin: 'Colombia', farm: 'Finca El Diviso, Pitalito', process: 'Washed', roast: 2, tastes: ['Caramel', 'Fruity'], notes: 'Red apple, caramel, cocoa', alt: '1,750 m', price: 13, bag: 'medium' },
  { id: 'cerrado', name: 'Cerrado', origin: 'Brazil', farm: 'Fazenda Santa Inês, Cerrado', process: 'Natural', roast: 2, tastes: ['Nutty', 'Chocolate'], notes: 'Hazelnut, milk chocolate', alt: '1,100 m', price: 12, bag: 'medium' },
  { id: 'antigua', name: 'Antigua', origin: 'Guatemala', farm: 'Finca San Miguel, Antigua', process: 'Washed', roast: 3, tastes: ['Chocolate', 'Caramel', 'Spice'], notes: 'Toffee, orange peel, clean finish', alt: '1,600 m', price: 13, bag: 'medium', tag: 'Staff pick' },
  { id: 'gayo', name: 'Gayo', origin: 'Sumatra', farm: 'Gayo Highlands Cooperative', process: 'Honey', roast: 4, tastes: ['Spice', 'Chocolate'], notes: 'Cedar, dark chocolate, earth', alt: '1,400 m', price: 13, bag: 'dark' },
  { id: 'bosnian', name: 'Bosnian Kafa', origin: 'House blend', farm: 'Ethiopia and Brazil', process: 'Natural', roast: 4, tastes: ['Nutty', 'Chocolate', 'Spice'], notes: 'Dark cocoa, walnut, a hint of smoke', alt: 'Blend', price: 11, bag: 'blend', tag: 'For džezva' },
];

export const SIZES = [{ id: '250', label: '250 g', mult: 1 }, { id: '500', label: '500 g', mult: 1.9 }, { id: '1000', label: '1 kg', mult: 3.6 }] as const;
export const GRINDS = [
  { id: 'bean', label: 'Whole bean', hint: 'Grind at home' },
  { id: 'espresso', label: 'Espresso', hint: 'Fine, for machines' },
  { id: 'moka', label: 'Moka and džezva', hint: 'Extra fine to fine' },
  { id: 'filter', label: 'Filter', hint: 'Medium, V60 or batch' },
  { id: 'press', label: 'French press', hint: 'Coarse' },
] as const;
export const FREQ = [
  { id: 'w', label: 'Every week', days: 7, off: 0.15 },
  { id: 'b', label: 'Every 2 weeks', days: 14, off: 0.12 },
  { id: 'm', label: 'Every 4 weeks', days: 28, off: 0.1 },
] as const;
export const SHIP = 4.5;
export const FREE_FROM = 30;

export const CAFES = [
  { id: 'rostery', name: 'Roastery and bar', area: 'Mula Mustafe Bašeskije 21, Sarajevo', phone: '+387 33 444 210', note: 'Watch the Probat roast on Tue and Fri. Public cupping every Saturday at 10:00.', hours: ['07:30–18:00', '07:30–18:00', '07:30–18:00', '07:30–18:00', '07:30–18:00', '08:00–16:00', 'Closed'] },
  { id: 'marijin', name: 'Marijin Dvor', area: 'Zmaja od Bosne 12, Sarajevo', phone: '+387 33 444 215', note: 'Espresso bar and filter flights, ten steps from the tram stop. Beans to take away.', hours: ['07:00–19:00', '07:00–19:00', '07:00–19:00', '07:00–19:00', '07:00–19:00', '08:00–17:00', '09:00–15:00'] },
  { id: 'mostar', name: 'Stari Grad, Mostar', area: 'Kujundžiluk 4, Mostar', phone: '+387 36 555 120', note: 'Our small terrace café by the old bazaar. Džezva and pour-over side by side.', hours: ['08:00–20:00', '08:00–20:00', '08:00–20:00', '08:00–20:00', '08:00–22:00', '08:00–22:00', '09:00–20:00'] },
];
export const DAY_NAMES = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export const GUIDES = [
  { id: 'v60', name: 'V60', blurb: 'Clean and bright. Best with light roasts.', ratio: 16, grind: 'Medium-fine, like table salt', temp: '94 C', time: 180, steps: ['Rinse the filter and discard the water.', 'Add coffee, pour 2x its weight in water and wait 30 seconds to bloom.', 'Pour in slow circles up to half the water by 1:15.', 'Pour the rest by 2:00 and let it drain.', 'Done at about 3:00. Swirl and serve.'] },
  { id: 'moka', name: 'Moka pot', blurb: 'Dense and sweet. Our medium roasts shine here.', ratio: 10, grind: 'Fine, a little coarser than espresso', temp: 'Hot tap water', time: 300, steps: ['Fill the base with hot water just below the valve.', 'Fill the basket with coffee, level it and do not tamp.', 'Close and heat on low with the lid open.', 'Take it off the heat when it starts to sputter.', 'Run the base under cold water and pour at once.'] },
  { id: 'press', name: 'French press', blurb: 'Round and full. Forgiving for every roast.', ratio: 15, grind: 'Coarse, like sea salt', temp: '95 C', time: 240, steps: ['Add coffee and pour all the water in one go.', 'Stir once, put the lid on without pressing.', 'Wait four minutes.', 'Break the crust, spoon off the foam.', 'Press gently and pour straight away.'] },
  { id: 'dzezva', name: 'Džezva', blurb: 'Bosnian coffee, the way it is made at home.', ratio: 12, grind: 'Powder fine', temp: 'Cold water, slow heat', time: 150, steps: ['Add cold water and the coffee, no stirring yet.', 'Heat slowly. Stir once when it warms.', 'When the foam rises, pour off a spoonful of kafa foam into each cup.', 'Return to the heat until it rises again, then pour.', 'Let it settle for a minute. Serve with a sugar cube.'] },
];

export const STATS = [
  ['12 kg', 'per batch, Probat 1974'],
  ['8', 'farms we know by name'],
  ['21 days', 'max. from roast to your door'],
  ['3', 'cafés in Bosnia'],
];

/* ───────── redesign additions ───────── */
export const DRINKS = [
  { id: 'latte', name: 'Latte', cup: 'cup-latte', tint: '#d6d0c8', dot: '#d9d2c8', scale: 0.86, coffee: 'huila', bar: 3.6, text: 'Silky milk over a double shot of Huila. Red apple and caramel, round and quiet.' },
  { id: 'macchiato', name: 'Macchiato', cup: 'cup-macchiato', tint: '#d3bb9b', dot: '#c9ad88', scale: 0.8, coffee: 'antigua', bar: 2.6, text: 'One short shot of Antigua marked with a spoon of foam. Toffee and orange peel.' },
  { id: 'black', name: 'Black Coffee', cup: 'cup-black', tint: '#a3ab9f', dot: '#151311', scale: 0.8, coffee: 'yirgacheffe', bar: 3, text: 'Batch-brewed Yirgacheffe, clean and bright. Bergamot, jasmine and a squeeze of lime.' },
  { id: 'espresso', name: 'Espresso', cup: 'cup-espresso', tint: '#c8a98f', dot: '#a86f3f', scale: 0.8, coffee: 'cerrado', bar: 2.2, text: 'Cerrado pulled at 9 bar for 28 seconds. Hazelnut, milk chocolate and a thick crema.' },
  { id: 'mocha', name: 'Mocha', cup: 'cup-mocha', tint: '#9b735c', dot: '#6e4330', scale: 0.84, coffee: 'gayo', bar: 4, text: 'Gayo espresso, dark chocolate and steamed milk. Cedar, cocoa and a little smoke.' },
] as const;

/** props floating around the hero panel: [x %, y %, rotation] for each of the five coffees */
export const HERO_PROPS: { src: string; w: number; pos: [number, number, number][] }[] = [
  { src: 'bean-0', w: 6.5, pos: [[12, 22, 20], [20, 72, 100], [82, 18, 200], [14, 82, 40], [86, 72, 300]] },
  { src: 'bean-2', w: 6, pos: [[78, 78, 10], [86, 40, 80], [18, 28, 120], [70, 88, 30], [14, 20, 200]] },
  { src: 'bean-3', w: 5.6, pos: [[28, 88, 50], [10, 56, 160], [72, 84, 20], [88, 52, 90], [40, 10, 10]] },
  { src: 'bean-4', w: 5, pos: [[88, 56, 10], [26, 10, 90], [88, 86, 100], [8, 38, 200], [76, 10, 40]] },
  { src: 'bean-8', w: 4.6, pos: [[10, 44, 40], [88, 26, 10], [32, 92, 200], [82, 12, 60], [10, 90, 110]] },
  { src: 'ground', w: 12, pos: [[10, 64, 0], [86, 64, 40], [10, 22, 90], [88, 86, 10], [86, 20, 200]] },
  { src: 'cinnamon-a', w: 22, pos: [[88, 92, 20], [8, 90, 70], [86, 6, -30], [12, 12, 10], [10, 86, 100]] },
  { src: 'leaf-fern', w: 13, pos: [[84, 12, 20], [88, 88, -20], [8, 10, 40], [86, 14, -10], [10, 88, 25]] },
  { src: 'leaf-green', w: 17, pos: [[8, 92, -30], [90, 10, 40], [88, 88, -60], [8, 90, 10], [90, 12, -30]] },
];

export const BAR_TABS = ['Espresso', 'Filter', 'Milk'] as const;
export const BAR: Record<(typeof BAR_TABS)[number], { name: string; cup: string; price: number; note: string }[]> = {
  Espresso: [
    { name: 'Espresso', cup: 'cup-espresso', price: 2.2, note: 'Cerrado, 28 seconds, thick crema' },
    { name: 'Macchiato', cup: 'cup-macchiato', price: 2.6, note: 'Antigua with a spoon of foam' },
    { name: 'Doppio', cup: 'cup-big', price: 3.4, note: 'Double shot, Huila, caramel finish' },
  ],
  Filter: [
    { name: 'V60 Yirgacheffe', cup: 'cup-black', price: 3.8, note: 'Bergamot, jasmine, lime' },
    { name: 'Bosnian kafa', cup: 'cup-big', price: 2, note: 'Džezva, fine grind, a sugar cube' },
    { name: 'Moka Antigua', cup: 'cup-macchiato', price: 3, note: 'Dense and sweet, toffee' },
  ],
  Milk: [
    { name: 'Latte', cup: 'cup-latte', price: 3.6, note: 'Huila with silky milk' },
    { name: 'Flat white', cup: 'cup-mocha', price: 3.8, note: 'Double ristretto, thin microfoam' },
    { name: 'Mocha', cup: 'cup-big', price: 4, note: 'Gayo, dark chocolate, milk' },
  ],
};

export const QUOTES = [
  { who: 'Amra H.', role: 'Sarajevo, subscriber since 2024', av: 'av3', text: 'The Yirgacheffe arrives with a roast date I can read and a smell I can place in the next room. I stopped buying coffee anywhere else.' },
  { who: 'Jasmin K.', role: 'Mostar, café owner', av: 'av2', text: 'We switched our house espresso to Cerrado two seasons ago. Guests ask what changed. Nothing changed but the roast date.' },
  { who: 'Selma D.', role: 'Zenica, home brewer', av: 'av1', text: 'The brew guides are the first ones that worked for my moka pot. Ratio, grind and a timer on one page.' },
];

export const FAQ = [
  ['How fresh is the coffee?', 'We roast on Tuesday and Friday and ship Monday to Saturday. Every bag carries its roast date and nothing leaves later than 21 days after roasting.'],
  ['Can I get it ground?', 'Yes. Pick whole bean, espresso, moka and džezva, filter or French press when you add to bag or build a subscription.'],
  ['How does the subscription work?', 'Choose a coffee, a grind, a bag size and how often. You save 10 to 15% on every bag. Skip, pause or cancel from one email.'],
  ['Do you ship outside Bosnia?', 'We ship across Europe Monday to Saturday. Delivery is free over €30, otherwise €4.50.'],
  ['Do you sell to cafés and offices?', 'We supply about forty cafés with roasted-to-order coffee and a free machine check. Write to hello@kuro.example for wholesale.'],
  ['Can I visit the roastery?', 'Come by Mula Mustafe Bašeskije 21 on a Tuesday or Friday to watch the Probat. Public cupping is every Saturday at 10:00, no booking.'],
];

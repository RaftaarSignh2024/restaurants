export type MenuCategory = 'All' | 'Matcha & Espresso' | 'All-Day Plates' | 'Sweet Drops';
export type DietaryTag = 'Vegan' | 'Spicy' | 'Caffeine-Free' | 'Bestseller';

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategory, 'All'>;
  price: number;
  description: string;
  tags: DietaryTag[];
  calories: string;
}

export interface VinylTrack {
  id: string;
  title: string;
  artist: string;
  bpm: number;
  mood: string;
}

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'dirty-uji',
    name: 'Dirty Uji Matcha Cloud',
    category: 'Matcha & Espresso',
    price: 7.5,
    description: 'First-harvest Uji matcha over oat milk, topped with double ristretto & salted vanilla foam.',
    tags: ['Bestseller'],
    calories: '180 kcal'
  },
  {
    id: 'yuzu-tonic',
    name: 'Yuzu Espresso Tonic',
    category: 'Matcha & Espresso',
    price: 6.8,
    description: 'Washed Ethiopian espresso, cold-pressed yuzu juice, Fever-Tree tonic & charred rosemary.',
    tags: ['Vegan'],
    calories: '95 kcal'
  },
  {
    id: 'pistachio-hojicha',
    name: 'Roasted Hojicha Pistachio',
    category: 'Matcha & Espresso',
    price: 7.2,
    description: 'Slow-roasted Kyoto green tea whisked with house pistachio butter and oat milk.',
    tags: ['Vegan', 'Bestseller'],
    calories: '210 kcal'
  },
  {
    id: 'hibiscus-fizz',
    name: 'Blood Orange Hibiscus Spritz',
    category: 'Matcha & Espresso',
    price: 6.0,
    description: 'Zero-proof botanical spritz with steeped hibiscus, blood orange oil, and sea salt.',
    tags: ['Vegan', 'Caffeine-Free'],
    calories: '70 kcal'
  },
  {
    id: 'kissa-smash',
    name: '808 Wagyu Smash Brioche',
    category: 'All-Day Plates',
    price: 15.5,
    description: 'Double lacy-edge smashed patties, aged white cheddar, yuzu kosho mayo, pickled shallots on milk brioche.',
    tags: ['Bestseller'],
    calories: '640 kcal'
  },
  {
    id: 'chili-dan-dan',
    name: 'Crispy Tofu Chili Crunch Bowl',
    category: 'All-Day Plates',
    price: 13.5,
    description: 'Shatter-crisp organic tofu, sesame tare, charred broccolini, jasmine rice & house chili crisp.',
    tags: ['Vegan', 'Spicy'],
    calories: '520 kcal'
  },
  {
    id: 'truffle-katsu',
    name: 'Hot Honey Chicken Sando',
    category: 'All-Day Plates',
    price: 14.5,
    description: 'Buttermilk-brined thigh, gochujang wildflower honey, kewpie slaw, toasted shokupan.',
    tags: ['Spicy', 'Bestseller'],
    calories: '610 kcal'
  },
  {
    id: 'yuzu-fries',
    name: 'Nori & Yuzu Shoestring Fries',
    category: 'All-Day Plates',
    price: 7.5,
    description: 'Triple-cooked fries tossed in toasted nori dust, yuzu zest, and black garlic aioli.',
    tags: ['Vegan'],
    calories: '380 kcal'
  },
  {
    id: 'black-sesame-basque',
    name: 'Black Sesame Basque Slice',
    category: 'Sweet Drops',
    price: 8.5,
    description: 'Caramelized-top roasted black sesame cheesecake with molten center and flaky Maldon salt.',
    tags: ['Bestseller', 'Caffeine-Free'],
    calories: '390 kcal'
  },
  {
    id: 'matcha-croissant',
    name: 'Pistachio Matcha Cube Croissant',
    category: 'Sweet Drops',
    price: 6.9,
    description: 'Laminated 27-layer pastry filled with ceremonial matcha custard and crushed Bronte pistachios.',
    tags: [],
    calories: '410 kcal'
  }
];

export const VINYL_TRACKS: VinylTrack[] = [
  { id: 't1', title: 'Midnight Shibuya', artist: 'Lamp & Beats', bpm: 92, mood: 'LO-FI JAZZ' },
  { id: 't2', title: 'Velvet Espresso', artist: 'Nujabes Tribute', bpm: 88, mood: 'WARM SOUL' },
  { id: 't3', title: 'Matcha Sunset', artist: 'Kissa House Collective', bpm: 104, mood: 'NU-DISCO' }
];

export const DRINK_BASES = [
  { id: 'matcha', label: 'Ceremonial Uji Matcha', price: 5.5 },
  { id: 'espresso', label: 'Double Ristretto', price: 4.5 },
  { id: 'hojicha', label: 'Roasted Hojicha', price: 5.2 },
  { id: 'coldbrew', label: '18h Cold Brew', price: 4.8 }
];

export const DRINK_MILKS = [
  { id: 'oat', label: 'Barista Oat', price: 0.75 },
  { id: 'almond', label: 'Toasted Almond', price: 0.75 },
  { id: 'coconut', label: 'Young Coconut', price: 0.85 },
  { id: 'whole', label: 'Organic Whole', price: 0 }
];

export const DRINK_TOPPERS = [
  { id: 'yuzu-foam', label: 'Yuzu Cloud Foam', price: 1.2 },
  { id: 'pistachio', label: 'Pistachio Cream', price: 1.5 },
  { id: 'boba', label: 'Brown Sugar Boba', price: 1.25 },
  { id: 'lavender', label: 'Lavender Cold Foam', price: 1.2 },
  { id: 'none', label: 'Keep It Clean', price: 0 }
];

export type MenuCategory =
  | 'Espresso'
  | 'Americano'
  | 'Cappuccino'
  | 'Latte'
  | 'Cold Coffee'
  | 'Signature Coffee'
  | 'Matcha and Tea'
  | 'Frappes'
  | 'Bakery'
  | 'Desserts'
  | 'Sandwiches'
  | 'Snacks';

export const MENU_CATEGORIES: MenuCategory[] = [
  'Espresso',
  'Americano',
  'Cappuccino',
  'Latte',
  'Cold Coffee',
  'Signature Coffee',
  'Matcha and Tea',
  'Frappes',
  'Bakery',
  'Desserts',
  'Sandwiches',
  'Snacks'
];

export interface SizeOption {
  label: string;
  delta: number;
}

export interface AddonOption {
  id: string;
  label: string;
  price: number;
}

export interface ProductCustomizationConfig {
  sizes?: SizeOption[];
  temperatures?: ('Hot' | 'Iced')[];
  milkOptions?: { label: string; delta: number }[];
  addons?: AddonOption[];
}

export interface MenuProduct {
  id: string;
  slug: string;
  name: string;
  category: MenuCategory;
  price: number;
  description: string;
  ingredients: string[];
  images: string[];
  available: boolean;
  isBestseller?: boolean;
  isNew?: boolean;
  isSeasonal?: boolean;
  isSignature?: boolean;
  tastingNotes?: string;
  customization: ProductCustomizationConfig;
}

const COFFEE_MILKS = [
  { label: 'Whole Organic', delta: 0 },
  { label: 'Oat Barista', delta: 0.75 },
  { label: 'Almond', delta: 0.75 },
  { label: 'Soy', delta: 0.5 }
];

const COFFEE_ADDONS: AddonOption[] = [
  { id: 'extra-shot', label: 'Extra Espresso Shot', price: 1.5 },
  { id: 'vanilla-bean', label: 'Madagascar Vanilla Syrup', price: 0.8 },
  { id: 'caramel-drizzle', label: 'Salted Caramel Drizzle', price: 0.8 },
  { id: 'decaf', label: 'Swiss Water Decaf', price: 0 }
];

const STANDARD_SIZES: SizeOption[] = [
  { label: 'Regular (8 oz)', delta: 0 },
  { label: 'Large (12 oz)', delta: 1.25 }
];

export const MENU_PRODUCTS: MenuProduct[] = [
  {
    id: 'solis-single-espresso',
    slug: 'single-origin-espresso',
    name: 'Single-Origin Double Espresso',
    category: 'Espresso',
    price: 4.25,
    description: 'Dialed daily from washed Ethiopian Yirgacheffe beans with bergamot, dark cacao, and velvety crema.',
    ingredients: ['Ethiopian Yirgacheffe Arabica', 'Filtered remineralized water'],
    images: ['/images/craft.jpg', '/images/hero.jpg'],
    available: true,
    tastingNotes: 'Bergamot · Dark Cacao · Jasmine',
    customization: {
      sizes: [
        { label: 'Double (2 oz)', delta: 0 },
        { label: 'Triple (3 oz)', delta: 1.5 }
      ],
      temperatures: ['Hot'],
      addons: [{ id: 'decaf', label: 'Swiss Water Decaf', price: 0 }]
    }
  },
  {
    id: 'velvet-americano',
    slug: 'velvet-americano',
    name: 'Velvet Long Americano',
    category: 'Americano',
    price: 4.75,
    description: 'Double ristretto pulled gently over crisp spring water for a clean, aromatic cup.',
    ingredients: ['Double Ristretto', 'Spring Water'],
    images: ['/images/craft.jpg', '/images/hero.jpg'],
    available: true,
    tastingNotes: 'Roasted Almond · Cocoa Nib',
    customization: {
      sizes: STANDARD_SIZES,
      temperatures: ['Hot', 'Iced'],
      addons: [{ id: 'extra-shot', label: 'Extra Espresso Shot', price: 1.5 }]
    }
  },
  {
    id: 'nordic-cappuccino',
    slug: 'nordic-cappuccino',
    name: 'Nordic Microfoam Cappuccino',
    category: 'Cappuccino',
    price: 5.5,
    description: 'Balanced 1:1:1 espresso, warm milk, and glossy microfoam dusted with raw Valrhona cocoa.',
    ingredients: ['House Espresso Blend', 'Steamed Organic Milk', 'Valrhona Cocoa'],
    images: ['/images/hero.jpg', '/images/craft.jpg'],
    available: true,
    isBestseller: true,
    tastingNotes: 'Hazelnut · Milk Chocolate',
    customization: {
      sizes: [
        { label: 'Traditional (6 oz)', delta: 0 },
        { label: 'Large (10 oz)', delta: 1.0 }
      ],
      temperatures: ['Hot'],
      milkOptions: COFFEE_MILKS,
      addons: COFFEE_ADDONS
    }
  },
  {
    id: 'caramel-oat-latte',
    slug: 'salted-caramel-latte',
    name: 'Burnt Caramel Velvet Latte',
    category: 'Latte',
    price: 6.25,
    description: 'Silky espresso folded into steamed milk with house-simmered sea-salt caramel.',
    ingredients: ['Double Espresso', 'Steamed Milk', 'House Burnt Caramel', 'Maldon Sea Salt'],
    images: ['/images/hero.jpg', '/images/bakery.jpg'],
    available: true,
    isBestseller: true,
    isSignature: true,
    tastingNotes: 'Toffee · Sweet Cream · Sea Salt',
    customization: {
      sizes: STANDARD_SIZES,
      temperatures: ['Hot', 'Iced'],
      milkOptions: COFFEE_MILKS,
      addons: COFFEE_ADDONS
    }
  },
  {
    id: 'kyoto-cold-brew',
    slug: 'kyoto-slow-drip-cold-brew',
    name: '18-Hour Kyoto Cold Brew',
    category: 'Cold Coffee',
    price: 5.75,
    description: 'Slow-dripped over eighteen hours for syrupy body, zero bitterness, and dark berry finish.',
    ingredients: ['Colombian Huila Single Origin', 'Filtered Ice'],
    images: ['/images/bakery.jpg', '/images/craft.jpg'],
    available: true,
    tastingNotes: 'Black Cherry · Molasses',
    customization: {
      sizes: [
        { label: '12 oz', delta: 0 },
        { label: '16 oz', delta: 1.25 }
      ],
      temperatures: ['Iced'],
      milkOptions: [{ label: 'Black (No Milk)', delta: 0 }, ...COFFEE_MILKS],
      addons: COFFEE_ADDONS
    }
  },
  {
    id: 'cardamom-honey-cortado',
    slug: 'cardamom-wildflower-signature',
    name: 'Solis Cardamom Honey Latte',
    category: 'Signature Coffee',
    price: 6.75,
    description: 'Our signature espresso infused with freshly crushed green cardamom pods and raw wildflower honey.',
    ingredients: ['Single-Origin Espresso', 'Green Cardamom', 'Wildflower Honey', 'Microfoam Milk'],
    images: ['/images/hero.jpg', '/images/interior.jpg'],
    available: true,
    isSignature: true,
    isBestseller: true,
    tastingNotes: 'Spiced Cardamom · Warm Honey · Brioche',
    customization: {
      sizes: STANDARD_SIZES,
      temperatures: ['Hot', 'Iced'],
      milkOptions: COFFEE_MILKS,
      addons: COFFEE_ADDONS
    }
  },
  {
    id: 'spiced-maple-cortado',
    slug: 'autumn-maple-pecan-latte',
    name: 'Roasted Pecan Maple Reserve',
    category: 'Signature Coffee',
    price: 7.0,
    description: 'Limited-harvest seasonal roast layered with smoked Vermont maple and toasted pecan butter.',
    ingredients: ['Seasonal Reserve Espresso', 'Smoked Maple', 'Toasted Pecan Cream'],
    images: ['/images/craft.jpg', '/images/hero.jpg'],
    available: true,
    isSeasonal: true,
    isNew: true,
    isSignature: true,
    tastingNotes: 'Toasted Pecan · Maple · Cinnamon',
    customization: {
      sizes: STANDARD_SIZES,
      temperatures: ['Hot', 'Iced'],
      milkOptions: COFFEE_MILKS,
      addons: COFFEE_ADDONS
    }
  },
  {
    id: 'ceremonial-uji-matcha',
    slug: 'ceremonial-uji-matcha-latte',
    name: 'First-Harvest Uji Matcha',
    category: 'Matcha and Tea',
    price: 6.5,
    description: 'Stone-milled Kyoto ceremonial matcha hand-whisked with bamboo chasen over silky milk.',
    ingredients: ['Uji Ceremonial Matcha', 'Filtered Water', 'Choice of Milk'],
    images: ['/images/bakery.jpg', '/images/interior.jpg'],
    available: true,
    isBestseller: true,
    isSeasonal: true,
    tastingNotes: 'Umami · Sweet Cream · Fresh Grass',
    customization: {
      sizes: STANDARD_SIZES,
      temperatures: ['Hot', 'Iced'],
      milkOptions: COFFEE_MILKS,
      addons: [
        { id: 'vanilla-bean', label: 'Madagascar Vanilla Syrup', price: 0.8 },
        { id: 'extra-matcha', label: 'Double Matcha Whisk', price: 1.75 }
      ]
    }
  },
  {
    id: 'mocha-espresso-frappe',
    slug: 'velvet-mocha-frappe',
    name: 'Dark Mocha Espresso Frappe',
    category: 'Frappes',
    price: 6.95,
    description: 'Blended double espresso, 70% Belgian dark chocolate ganache, and salted whipped cream.',
    ingredients: ['Double Espresso', '70% Belgian Chocolate', 'Milk', 'Ice'],
    images: ['/images/bakery.jpg', '/images/hero.jpg'],
    available: true,
    isNew: true,
    customization: {
      sizes: [
        { label: '12 oz', delta: 0 },
        { label: '16 oz', delta: 1.25 }
      ],
      temperatures: ['Iced'],
      milkOptions: COFFEE_MILKS,
      addons: [
        { id: 'extra-shot', label: 'Extra Espresso Shot', price: 1.5 },
        { id: 'caramel-drizzle', label: 'Salted Caramel Drizzle', price: 0.8 }
      ]
    }
  },
  {
    id: 'cultured-butter-croissant',
    slug: 'cultured-butter-croissant',
    name: 'Normandy Butter Croissant',
    category: 'Bakery',
    price: 4.95,
    description: '27-layer laminated sourdough pastry baked to a shattering honeycomb crumb every morning.',
    ingredients: ['French Cultured Butter', 'Stone-Ground Flour', 'Wild Levain'],
    images: ['/images/bakery.jpg', '/images/interior.jpg'],
    available: true,
    isBestseller: true,
    customization: {
      addons: [{ id: 'warm-up', label: 'Warm in Oven', price: 0 }]
    }
  },
  {
    id: 'espresso-tiramisu-tart',
    slug: 'espresso-mascarpone-tart',
    name: 'Espresso Mascarpone Tart',
    category: 'Desserts',
    price: 7.95,
    description: 'Crisp cacao pâte sucrée filled with whipped mascarpone and Solis espresso-soaked sponge.',
    ingredients: ['Mascarpone', 'Solis Espresso', 'Dark Cacao Crust', 'Cane Sugar'],
    images: ['/images/bakery.jpg', '/images/craft.jpg'],
    available: true,
    isSeasonal: true,
    customization: {}
  },
  {
    id: 'truffle-brioche-melt',
    slug: 'gruyere-brioche-panini',
    name: 'Aged Gruyère & Herb Brioche',
    category: 'Sandwiches',
    price: 11.5,
    description: 'Cave-aged Gruyère, caramelized shallots, and rosemary aioli pressed on toasted milk brioche.',
    ingredients: ['Milk Brioche', 'Aged Gruyère', 'Caramelized Shallots', 'Rosemary Aioli'],
    images: ['/images/bakery.jpg', '/images/interior.jpg'],
    available: true,
    customization: {
      addons: [{ id: 'truffle-oil', label: 'Black Truffle Drizzle', price: 2.0 }]
    }
  },
  {
    id: 'rosemary-marcona-almonds',
    slug: 'spiced-pecan-almond-medley',
    name: 'Roasted Rosemary Marcona Almonds',
    category: 'Snacks',
    price: 5.25,
    description: 'Spanish Marcona almonds roasted in brown butter with crispy rosemary and flaky sea salt.',
    ingredients: ['Marcona Almonds', 'Brown Butter', 'Fresh Rosemary', 'Sea Salt'],
    images: ['/images/craft.jpg', '/images/bakery.jpg'],
    available: true,
    customization: {}
  }
];

export const REVIEWS = [
  {
    id: 'r1',
    name: 'Clara Lindqvist',
    role: 'Architectural Designer',
    rating: 5,
    quote:
      'The Cardamom Honey Latte and morning light at Solis feel like stepping into a Copenhagen gallery. Easily the cleanest pour-over in the city.'
  },
  {
    id: 'r2',
    name: 'Julian Vance',
    role: 'Specialty Coffee Enthusiast',
    rating: 5,
    quote:
      'You can taste the precision in every roast. Their 18-hour Kyoto cold brew has zero harshness—just pure dark cherry and cocoa.'
  },
  {
    id: 'r3',
    name: 'Sienna Takahashi',
    role: 'Creative Director',
    rating: 5,
    quote:
      'From the stoneware cups to the flaky Normandy croissants, every detail is intentional. Online pickup ordering is effortless before studio hours.'
  }
];

export const GALLERY_ITEMS = [
  { src: '/images/hero.jpg', title: 'Morning Microfoam Pour', category: 'Craft' },
  { src: '/images/interior.jpg', title: 'Scandinavian Oak & Travertine', category: 'Space' },
  { src: '/images/craft.jpg', title: 'Single-Origin V60 Brewing', category: 'Roastery' },
  { src: '/images/bakery.jpg', title: 'Artisanal Pastry & Cold Brew', category: 'Kitchen' },
  { src: '/images/hero.jpg', title: 'Stoneware Espresso Service', category: 'Craft' },
  { src: '/images/interior.jpg', title: 'Sunlit Morning Seating', category: 'Space' }
];

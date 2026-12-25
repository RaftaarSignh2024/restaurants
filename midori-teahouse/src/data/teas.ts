export type TeaCategory = 'Ceremonial Matcha' | 'Hojicha & Roasted' | 'Loose Leaf' | 'Wagashi & Sweets';

export interface TeaProduct {
  id: string;
  slug: string;
  name: string;
  category: TeaCategory;
  price: number;
  origin: string;
  description: string;
  image: string;
  isBestseller?: boolean;
  isSeasonal?: boolean;
  milks?: string[];
  temps?: ('Hot' | 'Iced')[];
}

export const TEA_PRODUCTS: TeaProduct[] = [
  {
    id: 'uji-koicha',
    slug: 'uji-koicha',
    name: 'Uji Samidori Ceremonial Matcha',
    category: 'Ceremonial Matcha',
    price: 8.5,
    origin: 'Uji, Kyoto Prefecture',
    description: 'First-flush shade-grown cultivar hand-whisked at 78°C with bamboo chasen. Sweet umami, zero astringency.',
    image: '/images/hero.jpg',
    isBestseller: true,
    milks: ['Straight Water (Usucha)', 'Barista Oat', 'Almond'],
    temps: ['Hot', 'Iced']
  },
  {
    id: 'yame-matcha-latte',
    slug: 'yame-matcha-latte',
    name: 'Yame Cloud Matcha Latte',
    category: 'Ceremonial Matcha',
    price: 7.75,
    origin: 'Yame, Fukuoka',
    description: 'Nutty, creamy Fukuoka matcha layered over chilled oat milk and salted kuromitsu foam.',
    image: '/images/bakery.jpg',
    isBestseller: true,
    isSeasonal: true,
    milks: ['Barista Oat', 'Organic Whole', 'Coconut'],
    temps: ['Iced', 'Hot']
  },
  {
    id: 'karigane-hojicha',
    slug: 'karigane-hojicha',
    name: 'Charcoal-Roasted Karigane Hojicha',
    category: 'Hojicha & Roasted',
    price: 6.75,
    origin: 'Kyoto',
    description: 'Toasted stem tea with warm notes of roasted hazelnut, dark cacao, and cedarwood.',
    image: '/images/craft.jpg',
    isBestseller: true,
    milks: ['Barista Oat', 'Organic Whole', 'Straight'],
    temps: ['Hot', 'Iced']
  },
  {
    id: 'gyokuro-imperial',
    slug: 'gyokuro-imperial',
    name: '21-Day Shaded Gyokuro',
    category: 'Loose Leaf',
    price: 11.0,
    origin: 'Uji, Kyoto',
    description: 'Three-infusion table service brewed at 55°C in a tokoname kyusu teapot.',
    image: '/images/craft.jpg',
    temps: ['Hot']
  },
  {
    id: 'yuzu-sencha-sparkling',
    slug: 'yuzu-sencha-sparkling',
    name: 'Cold-Brewed Yuzu Sencha',
    category: 'Loose Leaf',
    price: 7.25,
    origin: 'Shizuoka',
    description: '12-hour cold extraction infused with Kochi yuzu peel and wildflower honey.',
    image: '/images/craft.jpg',
    isSeasonal: true,
    temps: ['Iced']
  },
  {
    id: 'black-sesame-mochi',
    slug: 'black-sesame-mochi',
    name: 'Black Sesame & Matcha Daifuku',
    category: 'Wagashi & Sweets',
    price: 6.5,
    origin: 'House-Made Daily',
    description: 'Hand-pounded habutae mochi filled with roasted black sesame paste and Uji matcha cream.',
    image: '/images/bakery.jpg',
    isBestseller: true
  }
];

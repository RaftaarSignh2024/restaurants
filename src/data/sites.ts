export interface SiteEntry {
  id: string;
  name: string;
  category: 'Hospitality' | 'Lifestyle' | 'Fitness';
  tagline: string;
  description: string;
  image: string;
  palette: string[];
  liveUrl: string;
  localUrl: string;
  repoFolder: string;
}

export const MASTER_SITES: SiteEntry[] = [
  {
    id: 'solis-roastery',
    name: 'Solis Roastery',
    category: 'Hospitality',
    tagline: 'Specialty Coffee & Artisanal Bakery',
    description:
      '11-section editorial homepage, 12-category menu, product customization, cart, checkout, order tracking & reservations.',
    image: '/assets/hero.jpg',
    palette: ['#2C1D17', '#B77D4E', '#FAF7F1'],
    liveUrl: process.env.NEXT_PUBLIC_URL_SOLIS || 'https://solis-roastery.vercel.app',
    localUrl: 'http://localhost:3001',
    repoFolder: 'solis-roastery'
  },
  {
    id: 'kissa-808',
    name: 'KISSA 808',
    category: 'Hospitality',
    tagline: 'Gen-Z Matcha, Smash Plates & Vinyl Bar',
    description:
      'AM Matcha / PM Vinyl lighting switcher, live layered drink cup visualizer, vinyl player & pickup bag.',
    image: '/assets/kissa.jpg',
    palette: ['#F5EFE6', '#3D6B35', '#E85527'],
    liveUrl: process.env.NEXT_PUBLIC_URL_KISSA || 'https://kissa-808.vercel.app',
    localUrl: 'http://localhost:3002',
    repoFolder: 'kissa-808'
  },
  {
    id: 'midori-teahouse',
    name: 'Midori Tea House',
    category: 'Hospitality',
    tagline: 'Kyoto Matcha & Ceremonial Tea House',
    description:
      'Stone-milled Uji matcha catalog, milk & temperature customization, tatami room reservations & checkout.',
    image: '/assets/craft.jpg',
    palette: ['#213325', '#5A7D4C', '#F7F5EF'],
    liveUrl: process.env.NEXT_PUBLIC_URL_MIDORI || 'https://midori-teahouse.vercel.app',
    localUrl: 'http://localhost:3003',
    repoFolder: 'midori-teahouse'
  },
  {
    id: 'atelier-vesper',
    name: 'Atelier Vesper',
    category: 'Hospitality',
    tagline: 'Fine Dining Bistro & Natural Wine Bar',
    description:
      'Evening tasting menu, natural cellar pairings, candlelit editorial aesthetic & table booking.',
    image: '/assets/interior.jpg',
    palette: ['#3B151E', '#C5A059', '#F6F2EB'],
    liveUrl: process.env.NEXT_PUBLIC_URL_VESPER || 'https://atelier-vesper.vercel.app',
    localUrl: 'http://localhost:3004',
    repoFolder: 'atelier-vesper'
  },
  {
    id: 'maison-levain',
    name: 'Maison Levain',
    category: 'Hospitality',
    tagline: 'Artisanal Patisserie & Custom Cake Studio',
    description:
      'Sourdough viennoiserie & interactive custom celebration cake configurator with pre-order API.',
    image: '/assets/bakery.jpg',
    palette: ['#B35C3E', '#DFB65F', '#FBF8F1'],
    liveUrl: process.env.NEXT_PUBLIC_URL_LEVAIN || 'https://maison-levain.vercel.app',
    localUrl: 'http://localhost:3005',
    repoFolder: 'maison-levain'
  },
  {
    id: 'aura-botanicals',
    name: 'Aura Botanicals',
    category: 'Lifestyle',
    tagline: 'Skincare & Fragrance Apothecary',
    description:
      'Minimalist botanical formulation catalog, interactive daily routine builder & shopping bag.',
    image: '/assets/craft.jpg',
    palette: ['#5A6655', '#1C1B19', '#F4F1EA'],
    liveUrl: process.env.NEXT_PUBLIC_URL_AURA || 'https://aura-botanicals.vercel.app',
    localUrl: 'http://localhost:3006',
    repoFolder: 'aura-botanicals'
  },
  {
    id: 'forge-gym',
    name: 'FORGE Athletic Club',
    category: 'Fitness',
    tagline: 'Architectural Strength & Conditioning Club',
    description:
      'Filterable class timetable, 1RM & daily macro calculators, membership billing toggle & trial pass modal.',
    image: '/assets/gym.jpg',
    palette: ['#09090B', '#D4FF00', '#F4F2ED'],
    liveUrl: process.env.NEXT_PUBLIC_URL_FORGE || 'https://forge-gym.vercel.app',
    localUrl: 'http://localhost:3007',
    repoFolder: 'forge-gym'
  },
  {
    id: 'trattoria-faro',
    name: 'Trattoria Faro',
    category: 'Hospitality',
    tagline: 'Coastal Italian Wood-Fired Pizza & Pasta',
    description:
      '48h sourdough Neapolitan pizza studio, seasonal pasta menu, order bag & table reservation modal.',
    image: '/assets/bakery.jpg',
    palette: ['#B6462B', '#4F6238', '#F8F3EA'],
    liveUrl: process.env.NEXT_PUBLIC_URL_FARO || 'https://trattoria-faro.vercel.app',
    localUrl: 'http://localhost:3008',
    repoFolder: 'trattoria-faro'
  },
  {
    id: 'nori-izakaya',
    name: 'NORI // IZAKAYA',
    category: 'Hospitality',
    tagline: 'Tokyo Ramen, Yakitori & Highball Bar',
    description:
      '18h broth & noodle Ramen Lab customizer, binchotan skewers, highballs & counter booking.',
    image: '/assets/craft.jpg',
    palette: ['#141312', '#E5A93C', '#F5F0E6'],
    liveUrl: process.env.NEXT_PUBLIC_URL_NORI || 'https://nori-izakaya.vercel.app',
    localUrl: 'http://localhost:3009',
    repoFolder: 'nori-izakaya'
  },
  {
    id: 'alba-brunch',
    name: 'Alba Brunch Club',
    category: 'Hospitality',
    tagline: 'Mediterranean All-Day Brunch & Juice Bar',
    description:
      'Shakshuka, whipped feta tartines, cold-pressed botanicals & courtyard patio reservations.',
    image: '/assets/hero.jpg',
    palette: ['#2B5B75', '#D48C3B', '#FAF6EE'],
    liveUrl: process.env.NEXT_PUBLIC_URL_ALBA || 'https://alba-brunch.vercel.app',
    localUrl: 'http://localhost:3010',
    repoFolder: 'alba-brunch'
  }
];

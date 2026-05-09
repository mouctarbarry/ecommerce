export interface Product {
  slug: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  badge?: string;
  features: string[];
}

export const PRODUCTS: Product[] = [
  {
    slug: 'mechanical-keyboard',
    name: 'Clavier Mecanique Pro',
    description: 'Clavier mecanique RGB avec switches Cherry MX Brown, ideal pour le developpement et le gaming.',
    price: 149.99,
    category: 'Peripheriques',
    image: '⌨️',
    badge: 'Populaire',
    features: ['Switches Cherry MX Brown', 'Retroeclairage RGB', 'USB-C detachable', 'Repose-poignets magnetique'],
  },
  {
    slug: 'ultrawide-monitor',
    name: 'Ecran Ultrawide 34"',
    description: 'Moniteur IPS 34 pouces 3440x1440, parfait pour le multitache et le code.',
    price: 499.99,
    category: 'Ecrans',
    image: '🖥️',
    badge: 'Nouveau',
    features: ['Resolution 3440x1440', 'Panel IPS 144Hz', 'USB-C 90W', 'Mode picture-by-picture'],
  },
  {
    slug: 'ergonomic-mouse',
    name: 'Souris Ergonomique',
    description: 'Souris verticale sans fil avec capteur 4000 DPI et autonomie de 3 mois.',
    price: 79.99,
    category: 'Peripheriques',
    image: '🖱️',
    features: ['Design vertical ergonomique', 'Capteur 4000 DPI', 'Bluetooth + USB', 'Autonomie 3 mois'],
  },
  {
    slug: 'standing-desk',
    name: 'Bureau Assis-Debout',
    description: 'Bureau motorise reglable en hauteur avec plateau en bambou 160x80cm.',
    price: 599.99,
    category: 'Mobilier',
    image: '🪑',
    badge: 'Best-seller',
    features: ['Motorise dual-motor', 'Plateau bambou 160x80', '4 positions memorisees', 'Anti-collision'],
  },
  {
    slug: 'usb-c-hub',
    name: 'Hub USB-C 12-en-1',
    description: 'Station d\'accueil USB-C avec HDMI 4K, Ethernet, lecteur SD et charge 100W.',
    price: 89.99,
    category: 'Accessoires',
    image: '🔌',
    features: ['HDMI 4K@60Hz', 'Ethernet Gigabit', 'Lecteur SD/microSD', 'Charge USB-C 100W'],
  },
  {
    slug: 'noise-cancelling-headphones',
    name: 'Casque ANC Pro',
    description: 'Casque a reduction de bruit active avec audio Hi-Res et 30h d\'autonomie.',
    price: 299.99,
    category: 'Audio',
    image: '🎧',
    badge: 'Populaire',
    features: ['ANC adaptative', 'Audio Hi-Res LDAC', 'Autonomie 30h', 'Multipoint Bluetooth'],
  },
  {
    slug: 'webcam-4k',
    name: 'Webcam 4K HDR',
    description: 'Webcam professionnelle 4K avec autofocus, HDR et micro integre.',
    price: 199.99,
    category: 'Peripheriques',
    image: '📷',
    features: ['Resolution 4K HDR', 'Autofocus rapide', 'Champ de vision 90°', 'Compatible Windows/Mac/Linux'],
  },
  {
    slug: 'laptop-stand',
    name: 'Support Laptop Aluminium',
    description: 'Support reglable en aluminium pour ordinateur portable, ameliore le refroidissement.',
    price: 49.99,
    category: 'Accessoires',
    image: '💻',
    features: ['Aluminium anodise', 'Hauteur reglable', 'Compatible 10-17"', 'Antiderapant'],
  },
];

export const CATEGORIES = [...new Set(PRODUCTS.map((p) => p.category))];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: string): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' }).format(price);
}

import { MEDIA_ASSETS } from '@/config/media';
import type { Category } from '@/types/store';

export const CATEGORIES: Category[] = [
  {
    id: 'cat-hoodies',
    slug: 'hoodies-sweatshirts',
    name: 'Hoodies & Sweatshirts',
    subtitle: '380–420 GSM Brushed Fleece',
    description: 'Structured shoulders and brushed cotton interiors engineered for Indore evenings and effortless daily layering.',
    image: MEDIA_ASSETS.products.hoodieCharcoal,
    imageAlt: 'Model wearing Madhuri Garments heavyweight charcoal hoodie',
    itemCountLabel: 'Demo Series · 03 Styles',
  },
  {
    id: 'cat-joggers',
    slug: 'joggers-trackpants',
    name: 'Tailored Joggers',
    subtitle: '4-Way Stretch Interlock',
    description: 'Clean tapered profiles with concealed drawcords and reinforced seams that transition from training to transit.',
    image: MEDIA_ASSETS.products.joggersStone,
    imageAlt: 'Model wearing Madhuri Garments stone tailored joggers',
    itemCountLabel: 'Demo Series · 03 Styles',
  },
  {
    id: 'cat-tees',
    slug: 'oversized-tees',
    name: 'Heavyweight Tees',
    subtitle: '240 GSM Combed Cotton',
    description: 'Boxy, breathable silhouettes with high-density rib collars designed to hold drape all day.',
    image: MEDIA_ASSETS.products.teeIvory,
    imageAlt: 'Model wearing Madhuri Garments ivory heavyweight tee',
    itemCountLabel: 'Demo Series · 02 Styles',
  },
  {
    id: 'cat-jackets',
    slug: 'track-jackets',
    name: 'Track Outerwear',
    subtitle: 'Structured Technical Knit',
    description: 'Minimalist zip layers balancing wind resistance, mobility, and clean architectural lines.',
    image: MEDIA_ASSETS.products.trackOlive,
    imageAlt: 'Model wearing Madhuri Garments muted olive track jacket',
    itemCountLabel: 'Demo Series · 02 Styles',
  },
];

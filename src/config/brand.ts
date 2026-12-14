import { MEDIA_ASSETS } from '@/config/media';

export interface NavItem {
  label: string;
  to: string;
  matchExact?: boolean;
}

export interface BrandContactConfig {
  showroomName: string;
  addressLine1: string;
  addressLine2: string;
  cityStatePin: string;
  country: string;
  phoneDisplay: string;
  phoneHref: string;
  wholesalePhoneDisplay: string;
  email: string;
  wholesaleEmail: string;
  businessHours: string;
  instagramHandle: string;
  instagramUrl: string;
  isPlaceholderNotice: string;
}

export interface BrandConfig {
  name: string;
  shortMark: string;
  tagline: string;
  heroHeadline: string;
  heroDescription: string;
  locationLabel: string;
  businessModel: string;
  currencySymbol: string;
  currencyCode: string;
  logoPath: string;
  logoAlt: string;
  freeShippingThresholdInr: number;
  wholesaleMinOrderUnits: number;
  contact: BrandContactConfig;
  navigation: NavItem[];
}

export const BRAND_CONFIG: BrandConfig = {
  name: 'Madhuri Garments',
  shortMark: 'MG',
  tagline: 'Style that fits your budget.',
  heroHeadline: 'Move Freely. Dress Better.',
  heroDescription: 'Everyday essentials. Elevated comfort. Style that fits your budget.',
  locationLabel: 'Indore, Madhya Pradesh, India',
  businessModel: 'Retail & Wholesale',
  currencySymbol: '₹',
  currencyCode: 'INR',
  logoPath: MEDIA_ASSETS.brand.logoMark,
  logoAlt: 'Madhuri Garments Emblem',
  freeShippingThresholdInr: 1999,
  wholesaleMinOrderUnits: 30,
  contact: {
    showroomName: 'Madhuri Garments — Flagship & Wholesale Studio (Demo Details)',
    addressLine1: '14, Textile & Apparel Arcade, Rajwada Ring Road',
    addressLine2: 'Near Readymade Garment Complex, Pardeshipura',
    cityStatePin: 'Indore, Madhya Pradesh 452010',
    country: 'India',
    phoneDisplay: '+91 731 000 4820 (Demo)',
    phoneHref: 'tel:+917310004820',
    wholesalePhoneDisplay: '+91 98260 00482 (Demo)',
    email: 'care@madhurigarments.example',
    wholesaleEmail: 'wholesale@madhurigarments.example',
    businessHours: 'Monday – Saturday, 10:30 AM – 8:00 PM IST',
    instagramHandle: '@madhurigarments.indore',
    instagramUrl: '#instagram-placeholder',
    isPlaceholderNotice:
      'Foundation demo contact details shown above. Replace these values in src/config/brand.ts before production launch.',
  },
  navigation: [
    { label: 'Home', to: '/', matchExact: true },
    { label: 'Shop', to: '/shop' },
    { label: 'New Arrivals', to: '/shop?filter=new-arrivals' },
    { label: 'Wholesale', to: '/wholesale' },
    { label: 'About', to: '/about' },
  ],
};

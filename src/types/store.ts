export type ProductSize = 'S' | 'M' | 'L' | 'XL' | 'XXL';

export type CategorySlug =
  | 'hoodies-sweatshirts'
  | 'joggers-trackpants'
  | 'oversized-tees'
  | 'track-jackets'
  | 'pleated-trousers'
  | 'co-ord-sets';

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  itemCountLabel: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  priceInr: number;
  compareAtPriceInr?: number;
  badge?: 'New Arrival' | 'Bestseller' | 'Core Essential';
  isNewArrival: boolean;
  isBestseller: boolean;
  availableSizes: ProductSize[];
  colorName: string;
  colorHex: string;
  fabricWeight: string;
  fit: string;
  shortDescription: string;
  description: string;
  careInstructions: string[];
  images: string[];
  imageAlt: string;
  /** Clearly marks sample catalog entries in the foundation phase */
  isDemoData: true;
}

export interface CartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  colorName: string;
  size: ProductSize;
  priceInr: number;
  quantity: number;
  image: string;
}

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'newest';

export interface ProductFilterState {
  category: CategorySlug | 'all';
  size: ProductSize | 'all';
  sort: SortOption;
  searchQuery: string;
  onlyNewArrivals?: boolean;
}

export interface WholesaleEnquiryPayload {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  city: string;
  estimatedQuantity: string;
  categoriesOfInterest: string;
  message: string;
}

export interface ContactEnquiryPayload {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

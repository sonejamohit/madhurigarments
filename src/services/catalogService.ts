import { CATEGORIES } from '@/data/categories';
import { DEMO_PRODUCTS } from '@/data/products';
import type { Category, Product, ProductFilterState } from '@/types/store';

/**
 * Catalog service abstraction.
 * Currently backed by local DEMO_PRODUCTS; swap implementations for Supabase queries in Phase 2.
 */
export const catalogService = {
  getCategories(): Category[] {
    return CATEGORIES;
  },

  getAllProducts(): Product[] {
    return DEMO_PRODUCTS;
  },

  getNewArrivals(limit = 4): Product[] {
    return DEMO_PRODUCTS.filter((product) => product.isNewArrival).slice(0, limit);
  },

  getBestsellers(limit = 4): Product[] {
    return DEMO_PRODUCTS.filter((product) => product.isBestseller).slice(0, limit);
  },

  getProductBySlug(slug: string): Product | undefined {
    return DEMO_PRODUCTS.find((product) => product.slug === slug);
  },

  getRelatedProducts(product: Product, limit = 4): Product[] {
    return DEMO_PRODUCTS.filter((item) => item.id !== product.id).slice(0, limit);
  },

  filterProducts(filters: ProductFilterState): Product[] {
    const query = filters.searchQuery.trim().toLowerCase();

    const filtered = DEMO_PRODUCTS.filter((product) => {
      if (filters.onlyNewArrivals && !product.isNewArrival) {
        return false;
      }
      if (filters.category !== 'all' && product.category !== filters.category) {
        return false;
      }
      if (filters.size !== 'all' && !product.availableSizes.includes(filters.size)) {
        return false;
      }
      if (query) {
        const haystack = [
          product.name,
          product.categoryLabel,
          product.colorName,
          product.shortDescription,
          product.sku,
        ]
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(query)) {
          return false;
        }
      }
      return true;
    });

    const sorted = [...filtered];
    switch (filters.sort) {
      case 'price-asc':
        sorted.sort((a, b) => a.priceInr - b.priceInr);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.priceInr - a.priceInr);
        break;
      case 'newest':
        sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
        break;
      case 'featured':
      default:
        sorted.sort((a, b) => Number(b.isBestseller) - Number(a.isBestseller));
        break;
    }

    return sorted;
  },
};

import { useMemo } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { DemoBadge } from '@/components/DemoBadge';
import { ProductGrid } from '@/components/ProductGrid';
import { catalogService } from '@/services/catalogService';
import type { CategorySlug, ProductSize, SortOption } from '@/types/store';
import { cn } from '@/utils/format';

const SIZES: Array<ProductSize | 'all'> = ['all', 'S', 'M', 'L', 'XL', 'XXL'];

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'New Arrivals First' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categories = catalogService.getCategories();

  const categoryParam = (searchParams.get('category') as CategorySlug | 'all') || 'all';
  const sizeParam = (searchParams.get('size') as ProductSize | 'all') || 'all';
  const sortParam = (searchParams.get('sort') as SortOption) || 'featured';
  const searchQuery = searchParams.get('q') || '';
  const onlyNewArrivals = searchParams.get('filter') === 'new-arrivals';

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(
    () =>
      catalogService.filterProducts({
        category: categoryParam,
        size: sizeParam,
        sort: sortParam,
        searchQuery,
        onlyNewArrivals,
      }),
    [categoryParam, sizeParam, sortParam, searchQuery, onlyNewArrivals]
  );

  const hasActiveFilters =
    categoryParam !== 'all' ||
    sizeParam !== 'all' ||
    Boolean(searchQuery.trim()) ||
    onlyNewArrivals;

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-12 lg:py-18">
      {/* Page Header */}
      <div className="flex flex-col gap-5 pb-10 border-b border-stone">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-[11px] uppercase tracking-[0.24em] text-olive font-medium">
            {onlyNewArrivals ? 'Seasonal Drop' : 'Retail Collection'}
          </p>
          <DemoBadge label="Demo Catalog — Sample Products & Pricing" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h1 className="font-serif text-4xl sm:text-5xl font-normal text-charcoal">
              {onlyNewArrivals ? 'New Arrivals' : 'Shop Contemporary Athleisure'}
            </h1>
            <p className="text-sm sm:text-base text-charcoal/75">
              Heavyweight cotton fleece, 4-way stretch joggers, and clean layering staples
              engineered for everyday comfort.
            </p>
          </div>

          <p className="text-xs uppercase tracking-[0.18em] text-olive shrink-0">
            Showing {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </p>
        </div>
      </div>

      {/* Filter & Sort Controls */}
      <div className="py-8 space-y-6 border-b border-stone mb-10">
        {/* Top Row: Category Pills + Search + Sort */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => updateParam('category', null)}
              className={cn(
                'px-3.5 py-2 text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer',
                categoryParam === 'all'
                  ? 'bg-charcoal text-ivory border-charcoal'
                  : 'bg-transparent text-charcoal/80 border-stone hover:border-charcoal'
              )}
            >
              All
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => updateParam('category', category.slug)}
                className={cn(
                  'px-3.5 py-2 text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer',
                  categoryParam === category.slug
                    ? 'bg-charcoal text-ivory border-charcoal'
                    : 'bg-transparent text-charcoal/80 border-stone hover:border-charcoal'
                )}
              >
                {category.name}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Inline Search */}
            <div className="relative flex items-center border border-stone bg-white/80 px-3 py-2">
              <Search className="h-3.5 w-3.5 text-olive mr-2 shrink-0" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => updateParam('q', event.target.value || null)}
                placeholder="Filter by keyword..."
                aria-label="Filter products by keyword"
                className="w-full sm:w-44 bg-transparent text-xs text-charcoal placeholder:text-olive/70 focus:outline-none"
              />
            </div>

            {/* Price / Order Sort */}
            <div className="flex items-center gap-2 border border-stone bg-white/80 px-3 py-2">
              <SlidersHorizontal className="h-3.5 w-3.5 text-olive shrink-0" aria-hidden="true" />
              <label htmlFor="shop-sort" className="sr-only">
                Sort products
              </label>
              <select
                id="shop-sort"
                value={sortParam}
                onChange={(event) => updateParam('sort', event.target.value)}
                className="bg-transparent text-xs uppercase tracking-[0.12em] text-charcoal focus:outline-none cursor-pointer"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Bottom Row: Size Filters + New Arrivals Toggle + Clear */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.18em] text-olive mr-2">
              Size:
            </span>
            {SIZES.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => updateParam('size', size === 'all' ? null : size)}
                className={cn(
                  'min-w-10 px-3 py-1.5 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer',
                  sizeParam === size
                    ? 'bg-charcoal text-ivory border-charcoal'
                    : 'bg-white/60 text-charcoal/80 border-stone hover:border-charcoal'
                )}
              >
                {size === 'all' ? 'All' : size}
              </button>
            ))}

            <button
              type="button"
              onClick={() =>
                updateParam('filter', onlyNewArrivals ? null : 'new-arrivals')
              }
              className={cn(
                'ml-2 px-3 py-1.5 text-xs uppercase tracking-[0.12em] border transition-colors cursor-pointer',
                onlyNewArrivals
                  ? 'bg-olive text-ivory border-olive'
                  : 'bg-transparent text-olive border-stone hover:border-olive'
              )}
            >
              New Arrivals Only
            </button>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-olive hover:text-charcoal transition-colors cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear Filters</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Grid */}
      <ProductGrid
        products={filteredProducts}
        columns={4}
        onResetFilters={resetAllFilters}
      />
    </div>
  );
}

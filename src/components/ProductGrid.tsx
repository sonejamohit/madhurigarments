import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/types/store';
import { cn } from '@/utils/format';

interface ProductGridProps {
  products: Product[];
  columns?: 3 | 4;
  emptyTitle?: string;
  emptyDescription?: string;
  onResetFilters?: () => void;
}

export function ProductGrid({
  products,
  columns = 4,
  emptyTitle = 'No pieces match your selection',
  emptyDescription = 'Try clearing one of the category, size, or search filters to explore our full demo catalog.',
  onResetFilters,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="border border-stone bg-white/60 px-6 py-16 text-center space-y-4">
        <p className="font-serif text-2xl text-charcoal">{emptyTitle}</p>
        <p className="text-sm text-charcoal/70 max-w-md mx-auto">{emptyDescription}</p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center border border-charcoal px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-charcoal hover:bg-charcoal hover:text-ivory transition-colors cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        'grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10',
        columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
      )}
    >
      {products.map((product, index) => (
        <ProductCard key={product.id} product={product} index={index} />
      ))}
    </div>
  );
}

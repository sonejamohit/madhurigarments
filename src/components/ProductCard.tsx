import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import type { Product } from '@/types/store';
import { formatPriceInr } from '@/utils/format';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25), ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col"
    >
      <Link
        to={`/product/${product.slug}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal"
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-stone/35">
          <img
            src={product.images[0]}
            alt={product.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />

          {product.badge && (
            <span className="absolute top-3 left-3 bg-ivory/95 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-charcoal font-medium">
              {product.badge}
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 p-3">
            <span className="block w-full bg-ivory/95 py-2.5 text-center text-[11px] uppercase tracking-[0.18em] text-charcoal font-medium">
              View Piece · {product.availableSizes.join(' / ')}
            </span>
          </div>
        </div>

        <div className="pt-4 space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.14em] text-olive">
            <span>{product.categoryLabel}</span>
            <span>{product.fabricWeight.split(' ')[0]} GSM</span>
          </div>

          <div className="flex items-start justify-between gap-3">
            <h3 className="font-serif text-xl font-normal text-charcoal leading-snug group-hover:text-olive transition-colors">
              {product.name}
            </h3>
            <div className="text-right shrink-0">
              <span className="text-sm font-medium text-charcoal">
                {formatPriceInr(product.priceInr)}
              </span>
              {product.compareAtPriceInr && (
                <span className="ml-2 text-xs text-olive line-through">
                  {formatPriceInr(product.compareAtPriceInr)}
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 pt-0.5">
            <span
              className="h-2.5 w-2.5 rounded-full border border-charcoal/20"
              style={{ backgroundColor: product.colorHex }}
              aria-hidden="true"
            />
            <span className="text-xs text-charcoal/65">{product.colorName}</span>
            <span className="text-[10px] uppercase tracking-[0.14em] text-olive/80 ml-auto">
              Demo Sample
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

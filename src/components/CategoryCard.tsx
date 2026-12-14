import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProgressiveImage } from '@/components/ProgressiveImage';
import type { Category } from '@/types/store';

interface CategoryCardProps {
  category: Category;
  index?: number;
}

export function CategoryCard({ category, index = 0 }: CategoryCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.06, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link
        to={`/shop?category=${category.slug}`}
        className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-charcoal active:scale-[0.99] transition-transform duration-200"
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-stone/40">
          <ProgressiveImage
            src={category.image}
            alt={category.imageAlt}
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95"
            aria-hidden="true"
          />

          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-ivory flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-stone/90 mb-1">
                {category.subtitle}
              </p>
              <h3 className="font-serif text-2xl font-normal leading-tight">
                {category.name}
              </h3>
            </div>
            <span className="flex h-9 w-9 shrink-0 items-center justify-center border border-ivory/40 bg-charcoal/30 backdrop-blur-xs transition-colors duration-300 group-hover:bg-ivory group-hover:text-charcoal">
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

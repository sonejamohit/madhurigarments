import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { BRAND_CONFIG } from '@/config/brand';
import { MEDIA_ASSETS } from '@/config/media';
import { Button } from '@/components/Button';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-stone/40 border-b border-stone">
      <div className="relative min-h-[78vh] lg:min-h-[84vh] flex items-center">
        {/* Background Editorial Photography */}
        <img
          src={MEDIA_ASSETS.editorial.hero}
          alt="Madhuri Garments contemporary men's athleisure lookbook"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Warm Gradient Overlay preserving right-side model clarity & left-side typography contrast */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-ivory/95 via-ivory/75 to-ivory/10 sm:via-ivory/65"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ivory/50 to-transparent"
          aria-hidden="true"
        />

        {/* Editorial Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl space-y-6"
          >
            <div className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-olive font-medium">
              <span className="h-px w-8 bg-olive" aria-hidden="true" />
              <span>Indore · Men&apos;s Athleisure</span>
            </div>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] font-normal tracking-tight text-charcoal leading-[1.03]">
              {BRAND_CONFIG.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed max-w-md">
              {BRAND_CONFIG.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button to="/shop" variant="primary" size="lg">
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/shop?filter=new-arrivals" variant="outline" size="lg">
                <span>Shop Now</span>
              </Button>
            </div>

            <div className="pt-6 border-t border-charcoal/15 flex flex-wrap gap-x-8 gap-y-2 text-xs text-charcoal/70 tracking-wide">
              <span>240–400 GSM Combed Cotton</span>
              <span>Retail &amp; Wholesale Ready</span>
              <span>Crafted for Everyday Ease</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

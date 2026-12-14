import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '@/config/brand';
import { MEDIA_ASSETS } from '@/config/media';
import { Button } from '@/components/Button';
import { catalogService } from '@/services/catalogService';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const categories = catalogService.getCategories();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.06]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-stone/40 border-b border-stone"
    >
      <div className="relative min-h-[76vh] sm:min-h-[80vh] lg:min-h-[85vh] flex items-end sm:items-center">
        {/* Scroll-parallax Hero Photography (eagerly loaded + preloaded) */}
        <motion.div
          style={{ y: imageY, scale: imageScale }}
          initial={{ scale: 1.05, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={MEDIA_ASSETS.editorial.hero}
            alt="Madhuri Garments contemporary men's athleisure lookbook"
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-top sm:object-center"
          />
        </motion.div>

        {/* Responsive Scrim: bottom-up on mobile so model remains visible, left-to-right on desktop */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-ivory via-ivory/85 to-ivory/10 sm:bg-gradient-to-r sm:from-ivory/95 sm:via-ivory/70 sm:to-ivory/10"
          aria-hidden="true"
        />

        {/* Editorial Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 pt-36 pb-10 sm:py-20 lg:py-28">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-xl space-y-5 sm:space-y-6"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-olive font-medium"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                className="h-px w-8 bg-olive origin-left"
                aria-hidden="true"
              />
              <span>Indore · Men&apos;s Athleisure</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-serif text-[2.75rem] sm:text-6xl lg:text-[4.5rem] font-normal tracking-tight text-charcoal leading-[1.02]"
            >
              {BRAND_CONFIG.heroHeadline}
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-lg text-charcoal/80 leading-relaxed max-w-md"
            >
              {BRAND_CONFIG.heroDescription}
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col xs:flex-row sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 pt-1"
            >
              <Button to="/shop" variant="primary" size="lg" className="justify-center">
                <span>Explore Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                to="/shop?filter=new-arrivals"
                variant="outline"
                size="lg"
                className="justify-center bg-ivory/60 backdrop-blur-xs"
              >
                <span>Shop Now</span>
              </Button>
            </motion.div>

            {/* Quick Mobile Category Shortcuts (scrollable pill strip) */}
            <motion.div
              variants={itemVariants}
              className="flex sm:hidden items-center gap-2 overflow-x-auto no-scrollbar pt-2 -mx-5 px-5"
              aria-label="Quick category shortcuts"
            >
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  to={`/shop?category=${cat.slug}`}
                  className="shrink-0 border border-stone bg-white/85 px-3 py-1.5 text-[10px] uppercase tracking-[0.16em] text-charcoal"
                >
                  {cat.name}
                </Link>
              ))}
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="hidden sm:flex pt-6 border-t border-charcoal/15 flex-wrap gap-x-8 gap-y-2 text-xs text-charcoal/70 tracking-wide"
            >
              <span>240–400 GSM Combed Cotton</span>
              <span>Retail &amp; Wholesale Ready</span>
              <span>Crafted for Everyday Ease</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

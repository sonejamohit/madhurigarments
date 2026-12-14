import { motion } from 'framer-motion';
import { ArrowRight, Layers, ShieldCheck, Truck } from 'lucide-react';
import { Button } from '@/components/Button';
import { CampaignBanner } from '@/components/CampaignBanner';
import { CategoryCard } from '@/components/CategoryCard';
import { DemoBadge } from '@/components/DemoBadge';
import { EditorialCarousel } from '@/components/EditorialCarousel';
import { EditorialMarquee } from '@/components/EditorialMarquee';
import { HeroSection } from '@/components/HeroSection';
import { ProductCard } from '@/components/ProductCard';
import { ProgressiveImage } from '@/components/ProgressiveImage';
import { SectionHeading } from '@/components/SectionHeading';
import { BRAND_CONFIG } from '@/config/brand';
import { MEDIA_ASSETS } from '@/config/media';
import { catalogService } from '@/services/catalogService';

const WHOLESALE_METRICS = [
  { value: `${BRAND_CONFIG.wholesaleMinOrderUnits}+`, label: 'Units Low MOQ' },
  { value: '400', label: 'Max Fleece GSM' },
  { value: 'S–XXL', label: 'Assorted Ratios' },
  { value: 'Indore', label: 'Direct Dispatch' },
];

export function HomePage() {
  const categories = catalogService.getCategories();
  const newArrivals = catalogService.getNewArrivals(4);
  const bestsellers = catalogService.getBestsellers(4);

  return (
    <div>
      {/* 1. Editorial Hero with Scroll Parallax & Mobile Category Shortcuts */}
      <HeroSection />

      {/* Subtle Value Pillars Strip */}
      <section className="border-b border-stone bg-white/55">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-5 sm:py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 text-xs tracking-wide text-charcoal/80">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="flex items-center gap-3"
            >
              <Layers className="h-4 w-4 text-olive shrink-0" aria-hidden="true" />
              <span>
                <strong className="font-medium text-charcoal">Heavyweight Indian Cottons</strong>{' '}
                — 240 to 400 GSM combed knits
              </span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="flex items-center gap-3"
            >
              <ShieldCheck className="h-4 w-4 text-olive shrink-0" aria-hidden="true" />
              <span>
                <strong className="font-medium text-charcoal">Honest Everyday Pricing</strong> —{' '}
                {BRAND_CONFIG.tagline}
              </span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.16 }}
              className="flex items-center gap-3"
            >
              <Truck className="h-4 w-4 text-olive shrink-0" aria-hidden="true" />
              <span>
                <strong className="font-medium text-charcoal">Retail &amp; Wholesale</strong> —
                Direct dispatch from Indore, MP
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Whisper-quiet Editorial Marquee */}
      <EditorialMarquee />

      {/* 2. Featured Categories (Sliding Carousel on Mobile/Tablet -> 4-Col Grid on Desktop) */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28">
        <SectionHeading
          eyebrow="Curated Silhouettes"
          title="Featured Categories"
          description="Modular everyday pieces designed to pair effortlessly across seasons, commutes, and downtime."
          action={
            <Button to="/shop" variant="outline" size="sm">
              <span>All Categories</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          }
          className="mb-10 sm:mb-12"
        />

        <EditorialCarousel ariaLabel="Featured categories">
          {categories.map((category, index) => (
            <CategoryCard key={category.id} category={category} index={index} />
          ))}
        </EditorialCarousel>
      </section>

      {/* 3. New Arrivals (Sliding Carousel on Mobile/Tablet -> 4-Col Grid on Desktop) */}
      <section className="border-y border-stone bg-white/45">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28">
          <div className="flex flex-col gap-4 mb-10 sm:mb-12">
            <DemoBadge className="self-start" />
            <SectionHeading
              eyebrow="Latest Release"
              title="New Arrivals"
              description="Warm stone neutrals, charcoal fleece, and muted olive technical layers tailored for unhurried movement."
              action={
                <Button to="/shop?filter=new-arrivals" variant="outline" size="sm">
                  <span>View New Arrivals</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              }
            />
          </div>

          <EditorialCarousel ariaLabel="New arrivals">
            {newArrivals.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </EditorialCarousel>
        </div>
      </section>

      {/* 4. Brand Story */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-stone/40">
              <ProgressiveImage
                src={MEDIA_ASSETS.editorial.aboutAtelier}
                alt="Madhuri Garments Indore textile showroom and curated rack"
                className="object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-5 sm:space-y-6"
          >
            <p className="text-[11px] uppercase tracking-[0.24em] text-olive font-medium">
              Our House · Indore, Madhya Pradesh
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-charcoal leading-[1.1]">
              Quiet luxury, made accessible for everyday India.
            </h2>
            <p className="text-sm sm:text-base text-charcoal/80 leading-relaxed">
              Born in Indore&apos;s historic garment ecosystem, Madhuri Garments strips away
              loud graphics and inflated markups to focus on what endures: substantial combed
              cotton fabrics, refined neutral palettes, and relaxed proportions that flatter.
            </p>
            <p className="text-sm text-charcoal/70 leading-relaxed">
              Every hoodie, jogger, and tee is patterned with equal care for individual
              wardrobes and regional retail partners seeking dependable quality.
            </p>
            <div className="pt-2 flex flex-wrap gap-3 sm:gap-4">
              <Button to="/about" variant="primary" size="md">
                <span>Read Our Story</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/contact" variant="outline" size="md">
                <span>Visit Indore Studio</span>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5. Fashion Campaign Banner */}
      <CampaignBanner
        eyebrow="Editorial Campaign · Chapter 01"
        title="Engineered for Stillness & Motion."
        description="A tonal study in muted olive, raw ivory, and charcoal. Breathable 4-way stretch interlock and matte scuba layers cut for effortless versatility."
        image={MEDIA_ASSETS.editorial.campaign}
        imageAlt="Madhuri Garments motion editorial campaign featuring muted olive track jacket"
        ctaLabel="Explore Campaign Pieces"
        ctaTo="/shop"
        secondaryCtaLabel="Shop Track Outerwear"
        secondaryCtaTo="/shop?category=track-jackets"
        align="left"
      />

      {/* 6. Bestsellers Section (Sliding Carousel on Mobile/Tablet -> 4-Col Grid on Desktop) */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-28">
        <SectionHeading
          eyebrow="Client Favourites"
          title="Signature Bestsellers"
          description="Core silhouettes that return season after season—chosen for fabric weight, drape, and everyday value."
          action={
            <Button to="/shop" variant="outline" size="sm">
              <span>Shop Full Catalog</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          }
          className="mb-10 sm:mb-12"
        />

        <EditorialCarousel ariaLabel="Signature bestsellers">
          {bestsellers.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </EditorialCarousel>
      </section>

      {/* 7. Wholesale Promotion */}
      <section className="border-t border-stone bg-stone/35">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white border border-stone p-7 sm:p-12 lg:p-16">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7 space-y-5"
            >
              <p className="text-[11px] uppercase tracking-[0.24em] text-olive font-medium">
                B2B &amp; Retail Partners
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-charcoal leading-[1.1]">
                Stock Madhuri Garments in your store.
              </h2>
              <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed max-w-xl">
                Partner directly with our Indore wholesale desk for consistent GSM fabric lots,
                flexible size ratios starting from {BRAND_CONFIG.wholesaleMinOrderUnits} units,
                and dependable margin-friendly pricing.
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4 pt-2">
                <Button to="/wholesale" variant="primary" size="md">
                  <span>Explore Wholesale Program</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/wholesale#enquiry-form" variant="outline" size="md">
                  <span>Request Bulk Rate Card</span>
                </Button>
              </div>
            </motion.div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 sm:gap-4">
              {WHOLESALE_METRICS.map((metric, idx) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="border border-stone bg-ivory/70 p-4 sm:p-5 space-y-1"
                >
                  <p className="font-serif text-2xl sm:text-3xl text-charcoal">
                    {metric.value}
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-olive">
                    {metric.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

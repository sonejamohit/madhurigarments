import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/Button';
import { BRAND_CONFIG } from '@/config/brand';
import { MEDIA_ASSETS } from '@/config/media';

const PRINCIPLES = [
  {
    number: '01',
    title: 'Honest Material Weight',
    description:
      'We prioritise 240 to 400 GSM combed Indian cottons and structured technical knits that hold silhouette after repeated wears.',
  },
  {
    number: '02',
    title: 'Restrained Palette',
    description:
      'Ivory, warm stone, charcoal, and muted olive ensure every piece pairs effortlessly with the rest of your wardrobe.',
  },
  {
    number: '03',
    title: 'Accessible Craft',
    description:
      'Style that fits your budget means removing inflated retail markups while keeping stitching, collar ribs, and hardware disciplined.',
  },
];

export function AboutPage() {
  return (
    <div>
      {/* Editorial Intro */}
      <section className="border-b border-stone">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="max-w-3xl space-y-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-olive font-medium">
              Our Story · {BRAND_CONFIG.locationLabel}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-normal text-charcoal leading-[1.06]">
              Built in Indore for men who value quiet structure and daily ease.
            </h1>
            <p className="text-base sm:text-lg text-charcoal/80 leading-relaxed">
              {BRAND_CONFIG.name} began with a straightforward observation: contemporary
              menswear athleisure rarely balanced tailored restraint with approachable everyday
              pricing.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Feature Image + Story */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-18 lg:py-24 border-b border-stone">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] overflow-hidden bg-stone/40">
              <img
                src={MEDIA_ASSETS.editorial.aboutAtelier}
                alt="Madhuri Garments Indore collection rack"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-charcoal leading-tight">
              From Central India&apos;s garment hub to modern wardrobes nationwide.
            </h2>
            <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed">
              Operating directly out of Indore&apos;s historic apparel district allows us to
              oversee yarn selection, dyeing consistency, and pattern grading under one roof.
              Whether supplying a single hoodie to a retail customer or a seasonal assortment
              to a multi-brand boutique, our focus remains unchanged: clean fits, calm tones,
              and enduring comfort.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Button to="/shop" variant="primary" size="md">
                <span>Explore the Collection</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button to="/wholesale" variant="outline" size="md">
                <span>Wholesale Partnerships</span>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Design Principles */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-18 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {PRINCIPLES.map((item) => (
            <div key={item.number} className="space-y-3 border-t border-charcoal/20 pt-6">
              <p className="text-xs uppercase tracking-[0.22em] text-olive">{item.number}</p>
              <h3 className="font-serif text-2xl text-charcoal">{item.title}</h3>
              <p className="text-sm text-charcoal/75 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

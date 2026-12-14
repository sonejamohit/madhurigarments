import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/Button';
import { ProgressiveImage } from '@/components/ProgressiveImage';
import { cn } from '@/utils/format';

interface CampaignBannerProps {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaTo: string;
  secondaryCtaLabel?: string;
  secondaryCtaTo?: string;
  align?: 'left' | 'right';
  className?: string;
}

export function CampaignBanner({
  eyebrow,
  title,
  description,
  image,
  imageAlt,
  ctaLabel,
  ctaTo,
  secondaryCtaLabel,
  secondaryCtaTo,
  align = 'left',
  className,
}: CampaignBannerProps) {
  const bannerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ['start end', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section
      ref={bannerRef}
      className={cn('relative overflow-hidden bg-charcoal text-ivory', className)}
    >
      <div className="relative min-h-[440px] sm:min-h-[500px] lg:min-h-[540px] flex items-center">
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 scale-110 will-change-transform"
        >
          <ProgressiveImage
            src={image}
            alt={imageAlt}
            className="object-cover object-center opacity-80"
          />
        </motion.div>

        <div
          className={cn(
            'absolute inset-0',
            align === 'left'
              ? 'bg-gradient-to-r from-charcoal/92 via-charcoal/70 to-charcoal/25'
              : 'bg-gradient-to-l from-charcoal/92 via-charcoal/70 to-charcoal/25'
          )}
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 py-14 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className={cn('max-w-xl space-y-5', align === 'right' && 'ml-auto')}
          >
            <p className="text-[11px] uppercase tracking-[0.24em] text-stone font-medium">
              {eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight text-ivory leading-[1.08]">
              {title}
            </h2>
            <p className="text-sm sm:text-base text-ivory/80 leading-relaxed max-w-md">
              {description}
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <Button to={ctaTo} variant="ivory" size="md">
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              {secondaryCtaLabel && secondaryCtaTo && (
                <Button
                  to={secondaryCtaTo}
                  variant="outline"
                  size="md"
                  className="border-ivory/40 text-ivory hover:bg-ivory hover:text-charcoal hover:border-ivory"
                >
                  <span>{secondaryCtaLabel}</span>
                </Button>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

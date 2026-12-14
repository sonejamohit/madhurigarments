import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '@/config/brand';
import { cn } from '@/utils/format';

interface BrandLogoProps {
  tone?: 'dark' | 'light';
  showLocation?: boolean;
  className?: string;
}

export function BrandLogo({
  tone = 'dark',
  showLocation = false,
  className,
}: BrandLogoProps) {
  const isLight = tone === 'light';

  return (
    <Link
      to="/"
      className={cn('inline-flex items-center gap-3 group focus:outline-none', className)}
      aria-label={`${BRAND_CONFIG.name} — Home`}
    >
      <img
        src={BRAND_CONFIG.logoPath}
        alt={BRAND_CONFIG.logoAlt}
        className={cn(
          'object-cover rounded-full transition-transform duration-300 group-hover:scale-[1.04]',
          isLight
            ? 'h-13 w-13 ring-1 ring-stone/25'
            : 'h-10 w-10 sm:h-11 sm:w-11 ring-1 ring-charcoal/15 shadow-xs'
        )}
      />
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            'font-serif text-xl sm:text-[1.35rem] tracking-[0.04em] font-medium',
            isLight ? 'text-ivory' : 'text-charcoal'
          )}
        >
          {BRAND_CONFIG.name}
        </span>
        {showLocation && (
          <span
            className={cn(
              'mt-1 text-[10px] uppercase tracking-[0.2em]',
              isLight ? 'text-stone/75' : 'text-olive'
            )}
          >
            {BRAND_CONFIG.tagline}
          </span>
        )}
      </div>
    </Link>
  );
}

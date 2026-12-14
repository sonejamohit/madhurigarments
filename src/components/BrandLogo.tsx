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
          'h-9 w-9 object-contain transition-transform duration-300 group-hover:scale-[1.03]',
          isLight && 'ring-1 ring-ivory/25'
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
              'mt-1 text-[10px] uppercase tracking-[0.22em]',
              isLight ? 'text-stone/75' : 'text-olive'
            )}
          >
            Indore · Est. Contemporary Athleisure
          </span>
        )}
      </div>
    </Link>
  );
}

import { useState } from 'react';
import type { ImgHTMLAttributes } from 'react';
import { cn } from '@/utils/format';

interface ProgressiveImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  wrapperClassName?: string;
}

/**
 * Renders an image with a warm stone shimmer placeholder until decoded,
 * preventing layout shift and jarring image pop-in on slower connections.
 */
export function ProgressiveImage({
  src,
  alt,
  className,
  wrapperClassName,
  loading = 'lazy',
  decoding = 'async',
  ...rest
}: ProgressiveImageProps) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={cn('relative h-full w-full overflow-hidden bg-stone/40', wrapperClassName)}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-stone/45 via-ivory/60 to-stone/50"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full transition-opacity duration-500 ease-out',
          loaded ? 'opacity-100' : 'opacity-0',
          className
        )}
        {...rest}
      />
    </div>
  );
}

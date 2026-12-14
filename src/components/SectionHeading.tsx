import type { ReactNode } from 'react';
import { cn } from '@/utils/format';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  action,
  className,
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-4',
        isCentered
          ? 'items-center text-center max-w-2xl mx-auto'
          : 'md:flex-row md:items-end md:justify-between',
        className
      )}
    >
      <div className={cn('space-y-3', isCentered ? 'max-w-2xl' : 'max-w-xl')}>
        {eyebrow && (
          <p className="text-[11px] uppercase tracking-[0.24em] text-olive font-medium">
            {eyebrow}
          </p>
        )}
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-normal tracking-tight text-charcoal leading-[1.1]">
          {title}
        </h2>
        {description && (
          <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

import { Info } from 'lucide-react';
import { cn } from '@/utils/format';

interface DemoBadgeProps {
  label?: string;
  className?: string;
}

export function DemoBadge({
  label = 'Foundation Demo Data — Sample Catalog & Local State',
  className,
}: DemoBadgeProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center gap-2 border border-stone bg-white/75 px-3 py-1.5 text-[11px] tracking-[0.12em] uppercase text-olive',
        className
      )}
    >
      <Info className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

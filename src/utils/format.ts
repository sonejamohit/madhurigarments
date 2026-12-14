import { BRAND_CONFIG } from '@/config/brand';

export function formatPriceInr(amount: number): string {
  const formatted = new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount);

  return `${BRAND_CONFIG.currencySymbol}${formatted}`;
}

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

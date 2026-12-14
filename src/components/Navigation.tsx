import { Link, useLocation } from 'react-router-dom';
import { BRAND_CONFIG } from '@/config/brand';
import { cn } from '@/utils/format';

interface NavigationProps {
  orientation?: 'horizontal' | 'vertical';
  onNavigate?: () => void;
}

export function Navigation({
  orientation = 'horizontal',
  onNavigate,
}: NavigationProps) {
  const location = useLocation();

  const isItemActive = (to: string): boolean => {
    const [targetPath, targetSearch] = to.split('?');
    if (targetSearch) {
      return location.pathname === targetPath && location.search.includes(targetSearch);
    }
    if (targetPath === '/shop') {
      return location.pathname === '/shop' && !location.search.includes('filter=new-arrivals');
    }
    if (targetPath === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(targetPath);
  };

  return (
    <nav
      aria-label="Primary Navigation"
      className={cn(
        orientation === 'horizontal'
          ? 'hidden lg:flex items-center gap-8'
          : 'flex flex-col gap-4'
      )}
    >
      {BRAND_CONFIG.navigation.map((item) => {
        const active = isItemActive(item.to);
        return (
          <Link
            key={item.label}
            to={item.to}
            onClick={onNavigate}
            className={cn(
              'relative text-xs uppercase tracking-[0.18em] transition-colors duration-200',
              orientation === 'vertical' ? 'py-2 text-sm border-b border-stone/70' : 'py-1',
              active ? 'text-charcoal font-semibold' : 'text-charcoal/70 hover:text-charcoal'
            )}
          >
            {item.label}
            {orientation === 'horizontal' && active && (
              <span
                className="absolute inset-x-0 -bottom-0.5 h-px bg-charcoal"
                aria-hidden="true"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { BrandLogo } from '@/components/BrandLogo';
import { Navigation } from '@/components/Navigation';
import { BRAND_CONFIG } from '@/config/brand';
import { useCart } from '@/hooks/useCart';
import { catalogService } from '@/services/catalogService';

export function Header() {
  const { totalItems, openBag } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const categories = catalogService.getCategories();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    setSearchOpen(false);
    setMobileMenuOpen(false);
    if (trimmed) {
      navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate('/shop');
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 border-b ${
        isScrolled
          ? 'bg-ivory/95 backdrop-blur-md border-stone shadow-xs'
          : 'bg-ivory/90 backdrop-blur-sm border-stone/70'
      }`}
    >
      {/* Subtle Top Announcement */}
      <div className="bg-charcoal text-ivory text-[10px] sm:text-[11px] uppercase tracking-[0.2em] py-2 px-4 text-center">
        {BRAND_CONFIG.name} · Indore, India · {BRAND_CONFIG.tagline}
      </div>

      <div className="mx-auto flex h-16 sm:h-18 max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-12">
        {/* Left: Mobile Menu Button + Logo */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex lg:hidden items-center justify-center p-2 -ml-2 text-charcoal hover:text-olive transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <BrandLogo />
        </div>

        {/* Center: Primary Navigation */}
        <Navigation orientation="horizontal" />

        {/* Right: Search & Shopping Bag */}
        <div className="flex items-center gap-2 sm:gap-5">
          <button
            type="button"
            onClick={() => setSearchOpen((prev) => !prev)}
            className="inline-flex items-center gap-2 p-2 text-charcoal/80 hover:text-charcoal transition-colors cursor-pointer"
            aria-label="Search catalog"
            aria-expanded={searchOpen}
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline text-xs uppercase tracking-[0.16em]">
              Search
            </span>
          </button>

          <button
            type="button"
            onClick={openBag}
            className="relative inline-flex items-center gap-2 p-2 -mr-1 sm:-mr-2 text-charcoal hover:text-olive transition-colors cursor-pointer"
            aria-label={`Shopping bag (${totalItems} items)`}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline text-xs uppercase tracking-[0.16em]">
              Bag
            </span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-charcoal px-1.5 text-[10px] font-medium text-ivory">
              {totalItems}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Search Bar */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-stone bg-white/95"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="mx-auto flex max-w-3xl items-center gap-3 px-4 py-3.5 sm:px-8"
            >
              <Search className="h-4 w-4 text-olive shrink-0" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search hoodies, joggers, heavyweight tees..."
                autoFocus
                className="w-full bg-transparent text-sm text-charcoal placeholder:text-olive/70 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-charcoal px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-ivory hover:bg-charcoal/90 transition-colors cursor-pointer shrink-0"
              >
                Search
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1.5 text-olive hover:text-charcoal cursor-pointer"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Enhanced Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-stone bg-ivory lg:hidden"
          >
            <div className="px-6 py-6 space-y-6">
              <Navigation
                orientation="vertical"
                onNavigate={() => setMobileMenuOpen(false)}
              />

              {/* Mobile Quick Category Links */}
              <div className="space-y-3">
                <p className="text-[10px] uppercase tracking-[0.2em] text-olive">
                  Shop by Silhouette
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/shop?category=${cat.slug}`}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between border border-stone bg-white/75 px-3 py-2.5 text-xs text-charcoal hover:border-charcoal transition-colors"
                    >
                      <span className="truncate">{cat.name}</span>
                      <ArrowRight className="h-3 w-3 text-olive shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-stone/70 flex items-center justify-between text-xs text-olive">
                <Link
                  to="/contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="underline text-charcoal"
                >
                  Contact Indore Studio
                </Link>
                <span>{BRAND_CONFIG.businessModel}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

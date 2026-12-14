import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { BRAND_CONFIG } from '@/config/brand';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-ivory border-t border-charcoal">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-14 border-b border-ivory/15">
          {/* Brand Summary */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo tone="light" showLocation />
            <p className="text-sm text-stone/85 leading-relaxed max-w-sm">
              Contemporary men&apos;s athleisure and everyday casualwear designed in Indore.
              Tailored silhouettes, heavyweight Indian cottons, and honest pricing for both
              retail wardrobes and wholesale partners.
            </p>
            <p className="text-xs uppercase tracking-[0.2em] text-stone">
              &ldquo;{BRAND_CONFIG.tagline}&rdquo;
            </p>
          </div>

          {/* Storefront Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-stone font-medium font-sans">
              Storefront
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link to="/" className="hover:text-stone transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-stone transition-colors">
                  Shop All
                </Link>
              </li>
              <li>
                <Link
                  to="/shop?filter=new-arrivals"
                  className="hover:text-stone transition-colors"
                >
                  New Arrivals
                </Link>
              </li>
              <li>
                <Link to="/wholesale" className="hover:text-stone transition-colors">
                  Wholesale Program
                </Link>
              </li>
            </ul>
          </div>

          {/* Brand & Support */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-stone font-medium font-sans">
              House
            </h3>
            <ul className="space-y-2.5 text-sm text-ivory/80">
              <li>
                <Link to="/about" className="hover:text-stone transition-colors">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-stone transition-colors">
                  Contact Studio
                </Link>
              </li>
              <li>
                <Link to="/wholesale#enquiry-form" className="hover:text-stone transition-colors">
                  Bulk Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Indore Showroom (Replaceable Config) */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-[11px] uppercase tracking-[0.22em] text-stone font-medium font-sans">
              Indore Studio &amp; Wholesale Desk
            </h3>
            <div className="space-y-3 text-sm text-ivory/80">
              <p className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-stone shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {BRAND_CONFIG.contact.addressLine1}, {BRAND_CONFIG.contact.cityStatePin}
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-stone shrink-0" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.phoneDisplay}</span>
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-stone shrink-0" aria-hidden="true" />
                <span>{BRAND_CONFIG.contact.email}</span>
              </p>
              <p className="text-xs text-stone/70 pt-1">
                {BRAND_CONFIG.contact.businessHours}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Foundation Note */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-stone/70">
          <p>
            &copy; {year} {BRAND_CONFIG.name}. Indore, Madhya Pradesh, India.
          </p>
          <p>
            Foundation Storefront Build · Demo Catalog &amp; Local Cart State (No live payments)
          </p>
        </div>
      </div>
    </footer>
  );
}

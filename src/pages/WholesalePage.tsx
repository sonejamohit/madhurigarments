import { useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowDownRight, CheckCircle2, Factory, PackageCheck, Ruler } from 'lucide-react';
import { Button } from '@/components/Button';
import { DemoBadge } from '@/components/DemoBadge';
import { SectionHeading } from '@/components/SectionHeading';
import { BRAND_CONFIG } from '@/config/brand';
import { MEDIA_ASSETS } from '@/config/media';
import { enquiryService } from '@/services/enquiryService';
import type { WholesaleEnquiryPayload } from '@/types/store';

const INITIAL_FORM: WholesaleEnquiryPayload = {
  businessName: '',
  contactName: '',
  email: '',
  phone: '',
  city: '',
  estimatedQuantity: '30–100 units',
  categoriesOfInterest: 'Hoodies, Tailored Joggers & Heavyweight Tees',
  message: '',
};

export function WholesalePage() {
  const [formData, setFormData] = useState<WholesaleEnquiryPayload>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const result = await enquiryService.submitWholesaleEnquiry(formData);
      setSubmittedRef(result.referenceId);
      setFormData(INITIAL_FORM);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      {/* Wholesale Hero Introduction */}
      <section className="border-b border-stone bg-white/50">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-[11px] uppercase tracking-[0.24em] text-olive font-medium">
                Wholesale &amp; Distribution · Indore, India
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal text-charcoal leading-[1.07]">
                Consistent menswear athleisure, built for retail margins.
              </h1>
              <p className="text-base text-charcoal/80 leading-relaxed">
                Madhuri Garments supplies multi-brand menswear boutiques, lifestyle stores,
                and corporate gifting buyers across Central India and nationwide with
                dependable GSM standards and contemporary silhouettes.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#enquiry-form"
                  className="inline-flex items-center gap-2.5 bg-charcoal text-ivory px-7 py-3.5 text-xs uppercase tracking-[0.18em] font-medium hover:bg-charcoal/90 transition-colors"
                >
                  <span>Submit Bulk Enquiry</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Button to="/shop" variant="outline" size="md">
                  Preview Retail Line
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] overflow-hidden bg-stone/40">
                <img
                  src={MEDIA_ASSETS.editorial.wholesaleShowroom}
                  alt="Madhuri Garments wholesale showroom garment collection"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wholesale Advantage Pillars */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-18 lg:py-24 border-b border-stone">
        <SectionHeading
          eyebrow="Partner Standards"
          title="Why Retailers Stock Madhuri Garments"
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-stone bg-white/70 p-8 space-y-4">
            <Factory className="h-6 w-6 text-olive" aria-hidden="true" />
            <h3 className="font-serif text-2xl text-charcoal">Direct Indore Sourcing</h3>
            <p className="text-sm text-charcoal/75 leading-relaxed">
              Eliminate intermediary markups with direct dispatch from our Indore hub. Clear
              GST invoicing and predictable seasonal replenishment cycles.
            </p>
          </div>

          <div className="border border-stone bg-white/70 p-8 space-y-4">
            <PackageCheck className="h-6 w-6 text-olive" aria-hidden="true" />
            <h3 className="font-serif text-2xl text-charcoal">
              Low MOQ ({BRAND_CONFIG.wholesaleMinOrderUnits}+ Units)
            </h3>
            <p className="text-sm text-charcoal/75 leading-relaxed">
              Test new silhouettes in your store without over-committing inventory. Mix core
              hoodies, joggers, and heavyweight tees across S–XXL size ratios.
            </p>
          </div>

          <div className="border border-stone bg-white/70 p-8 space-y-4">
            <Ruler className="h-6 w-6 text-olive" aria-hidden="true" />
            <h3 className="font-serif text-2xl text-charcoal">Verified GSM &amp; Fit</h3>
            <p className="text-sm text-charcoal/75 leading-relaxed">
              Pre-shrunk combed cottons, colour-fast enzyme washes, and graded Indian-fit
              patterns designed for high repeat-customer retention.
            </p>
          </div>
        </div>
      </section>

      {/* Bulk Enquiry Form */}
      <section id="enquiry-form" className="mx-auto max-w-4xl px-5 sm:px-8 py-20 lg:py-24">
        <div className="space-y-4 mb-10 text-center">
          <DemoBadge className="mx-auto" label="Demo Enquiry Interface — No Backend Connected Yet" />
          <h2 className="font-serif text-3xl sm:text-4xl text-charcoal">
            Wholesale &amp; Bulk Trade Enquiry
          </h2>
          <p className="text-sm text-charcoal/75 max-w-xl mx-auto">
            Share your store profile and estimated lot volume. In Phase 2, submissions will
            sync directly to our Supabase wholesale pipeline.
          </p>
        </div>

        {submittedRef ? (
          <div className="border border-stone bg-white p-10 text-center space-y-4">
            <CheckCircle2 className="h-10 w-10 text-olive mx-auto" aria-hidden="true" />
            <h3 className="font-serif text-3xl text-charcoal">
              Demo Enquiry Recorded
            </h3>
            <p className="text-sm text-charcoal/80 max-w-md mx-auto">
              Reference ID: <strong>{submittedRef}</strong>. This foundation preview simulates
              submission locally. For immediate enquiries, reach our Indore desk at{' '}
              <span className="underline">{BRAND_CONFIG.contact.wholesaleEmail}</span>.
            </p>
            <Button
              type="button"
              onClick={() => setSubmittedRef(null)}
              variant="outline"
              size="md"
            >
              Submit Another Enquiry
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="border border-stone bg-white/85 p-6 sm:p-10 space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label
                  htmlFor="wh-business"
                  className="block text-[11px] uppercase tracking-[0.18em] text-olive"
                >
                  Store / Business Name *
                </label>
                <input
                  id="wh-business"
                  type="text"
                  required
                  value={formData.businessName}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, businessName: e.target.value }))
                  }
                  placeholder="e.g., Malwa Menswear Studio"
                  className="w-full border border-stone bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="wh-contact"
                  className="block text-[11px] uppercase tracking-[0.18em] text-olive"
                >
                  Contact Person *
                </label>
                <input
                  id="wh-contact"
                  type="text"
                  required
                  value={formData.contactName}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, contactName: e.target.value }))
                  }
                  placeholder="Your full name"
                  className="w-full border border-stone bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="wh-email"
                  className="block text-[11px] uppercase tracking-[0.18em] text-olive"
                >
                  Business Email *
                </label>
                <input
                  id="wh-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                  placeholder="buyer@store.in"
                  className="w-full border border-stone bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="wh-phone"
                  className="block text-[11px] uppercase tracking-[0.18em] text-olive"
                >
                  Phone / WhatsApp *
                </label>
                <input
                  id="wh-phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  placeholder="+91 98XXX XXXXX"
                  className="w-full border border-stone bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="wh-city"
                  className="block text-[11px] uppercase tracking-[0.18em] text-olive"
                >
                  City &amp; State *
                </label>
                <input
                  id="wh-city"
                  type="text"
                  required
                  value={formData.city}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, city: e.target.value }))
                  }
                  placeholder="e.g., Indore, Madhya Pradesh"
                  className="w-full border border-stone bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                />
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="wh-qty"
                  className="block text-[11px] uppercase tracking-[0.18em] text-olive"
                >
                  Estimated Order Volume
                </label>
                <select
                  id="wh-qty"
                  value={formData.estimatedQuantity}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      estimatedQuantity: e.target.value,
                    }))
                  }
                  className="w-full border border-stone bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                >
                  <option value="30–100 units">30 – 100 units (Starter Lot)</option>
                  <option value="100–300 units">100 – 300 units (Regional Boutique)</option>
                  <option value="300+ units">300+ units (Distributor / Multi-Store)</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="wh-categories"
                className="block text-[11px] uppercase tracking-[0.18em] text-olive"
              >
                Categories of Interest
              </label>
              <input
                id="wh-categories"
                type="text"
                value={formData.categoriesOfInterest}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    categoriesOfInterest: e.target.value,
                  }))
                }
                className="w-full border border-stone bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="wh-message"
                className="block text-[11px] uppercase tracking-[0.18em] text-olive"
              >
                Additional Notes
              </label>
              <textarea
                id="wh-message"
                rows={4}
                value={formData.message}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, message: e.target.value }))
                }
                placeholder="Share preferred GSM weights, colourways, or sample kit requests..."
                className="w-full border border-stone bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
              />
            </div>

            <Button type="submit" variant="primary" size="lg" fullWidth disabled={submitting}>
              {submitting ? 'Submitting Demo Enquiry...' : 'Request Wholesale Catalog & Pricing'}
            </Button>
          </form>
        )}
      </section>
    </div>
  );
}

import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from '@/components/Button';
import { DemoBadge } from '@/components/DemoBadge';
import { BRAND_CONFIG } from '@/config/brand';
import { enquiryService } from '@/services/enquiryService';
import type { ContactEnquiryPayload } from '@/types/store';

const INITIAL_CONTACT: ContactEnquiryPayload = {
  name: '',
  email: '',
  phone: '',
  subject: 'Retail Order / Sizing Question',
  message: '',
};

export function ContactPage() {
  const [formData, setFormData] = useState<ContactEnquiryPayload>(INITIAL_CONTACT);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const result = await enquiryService.submitContactEnquiry(formData);
      setSubmittedRef(result.referenceId);
      setFormData(INITIAL_CONTACT);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-14 lg:py-22">
      {/* Header */}
      <div className="max-w-3xl space-y-4 pb-12 border-b border-stone">
        <DemoBadge label="Replaceable Business Details — Configured in src/config/brand.ts" />
        <h1 className="font-serif text-4xl sm:text-5xl font-normal text-charcoal">
          Contact Indore Studio
        </h1>
        <p className="text-sm sm:text-base text-charcoal/75 leading-relaxed">
          Reach our retail care or wholesale trade desk for sizing guidance, showroom
          appointments, or stockist enquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pt-12">
        {/* Left: Replaceable Studio Info */}
        <div className="lg:col-span-5 space-y-8">
          <div className="border border-stone bg-white/75 p-7 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-olive mb-1">
                Showroom &amp; Dispatch Hub
              </p>
              <h2 className="font-serif text-2xl text-charcoal">
                {BRAND_CONFIG.contact.showroomName}
              </h2>
            </div>

            <div className="space-y-4 text-sm text-charcoal/80">
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-olive shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p>{BRAND_CONFIG.contact.addressLine1}</p>
                  <p>{BRAND_CONFIG.contact.addressLine2}</p>
                  <p>{BRAND_CONFIG.contact.cityStatePin}</p>
                  <p>{BRAND_CONFIG.contact.country}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-4 w-4 text-olive shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p>Retail Care: {BRAND_CONFIG.contact.phoneDisplay}</p>
                  <p>Wholesale Desk: {BRAND_CONFIG.contact.wholesalePhoneDisplay}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-4 w-4 text-olive shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p>General: {BRAND_CONFIG.contact.email}</p>
                  <p>Trade: {BRAND_CONFIG.contact.wholesaleEmail}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-olive shrink-0 mt-1" aria-hidden="true" />
                <p>{BRAND_CONFIG.contact.businessHours}</p>
              </div>
            </div>

            <p className="text-[11px] text-olive bg-ivory border border-stone p-3 leading-relaxed">
              {BRAND_CONFIG.contact.isPlaceholderNotice}
            </p>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7">
          {submittedRef ? (
            <div className="border border-stone bg-white p-10 text-center space-y-4">
              <CheckCircle2 className="h-10 w-10 text-olive mx-auto" aria-hidden="true" />
              <h2 className="font-serif text-3xl text-charcoal">
                Demo Message Received
              </h2>
              <p className="text-sm text-charcoal/80 max-w-md mx-auto">
                Reference ID: <strong>{submittedRef}</strong>. This form simulates contact
                submission locally during the foundation phase.
              </p>
              <Button
                type="button"
                onClick={() => setSubmittedRef(null)}
                variant="outline"
                size="md"
              >
                Send Another Message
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
                    htmlFor="ct-name"
                    className="block text-[11px] uppercase tracking-[0.18em] text-olive"
                  >
                    Full Name *
                  </label>
                  <input
                    id="ct-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Your name"
                    className="w-full border border-stone bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="ct-email"
                    className="block text-[11px] uppercase tracking-[0.18em] text-olive"
                  >
                    Email Address *
                  </label>
                  <input
                    id="ct-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="you@example.com"
                    className="w-full border border-stone bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="ct-phone"
                    className="block text-[11px] uppercase tracking-[0.18em] text-olive"
                  >
                    Phone Number
                  </label>
                  <input
                    id="ct-phone"
                    type="tel"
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
                    htmlFor="ct-subject"
                    className="block text-[11px] uppercase tracking-[0.18em] text-olive"
                  >
                    Topic
                  </label>
                  <select
                    id="ct-subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, subject: e.target.value }))
                    }
                    className="w-full border border-stone bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  >
                    <option value="Retail Order / Sizing Question">
                      Retail Order / Sizing Question
                    </option>
                    <option value="Wholesale & Bulk Partnership">
                      Wholesale &amp; Bulk Partnership
                    </option>
                    <option value="Showroom Appointment (Indore)">
                      Showroom Appointment (Indore)
                    </option>
                    <option value="General Brand Enquiry">General Brand Enquiry</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="ct-message"
                  className="block text-[11px] uppercase tracking-[0.18em] text-olive"
                >
                  Message *
                </label>
                <textarea
                  id="ct-message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="How can our Indore team assist you?"
                  className="w-full border border-stone bg-ivory/40 px-4 py-3 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                />
              </div>

              <Button type="submit" variant="primary" size="lg" fullWidth disabled={submitting}>
                {submitting ? 'Sending Demo Message...' : 'Send Message'}
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

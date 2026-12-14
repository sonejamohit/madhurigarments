import type { ContactEnquiryPayload, WholesaleEnquiryPayload } from '@/types/store';

export interface EnquirySubmissionResult {
  referenceId: string;
  submittedAt: string;
  mode: 'demo-local';
}

/**
 * Enquiry service placeholder for the foundation phase.
 * Future Phase 2 will persist wholesale and contact enquiries to Supabase tables.
 */
export const enquiryService = {
  async submitWholesaleEnquiry(_payload: WholesaleEnquiryPayload): Promise<EnquirySubmissionResult> {
    await new Promise((resolve) => setTimeout(resolve, 450));
    return {
      referenceId: `MG-WH-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAt: new Date().toISOString(),
      mode: 'demo-local',
    };
  },

  async submitContactEnquiry(_payload: ContactEnquiryPayload): Promise<EnquirySubmissionResult> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return {
      referenceId: `MG-CT-${Math.floor(1000 + Math.random() * 9000)}`,
      submittedAt: new Date().toISOString(),
      mode: 'demo-local',
    };
  },
};

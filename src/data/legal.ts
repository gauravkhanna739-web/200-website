export interface LegalDocument {
  slug: string;
  title: string;
  lastReviewedNote: string;
  summary: string;
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    slug: 'terms',
    title: 'Terms and Conditions',
    lastReviewedNote: 'Editable Draft Policy — Prepared for Business Review & Final Approval before Publication',
    summary:
      'These Terms and Conditions govern your use of the 24/7 Cleaning & Property Care website and the booking or enquiry of manpower supply, cleaning, and property management services.',
    sections: [
      {
        heading: '1. Scope of Services & Enquiries',
        paragraphs: [
          '24/7 Cleaning & Property Care ("Company", "we", "our") provides residential, commercial, industrial, and specialized cleaning services, property management coordination, and skilled/unskilled manpower supply.',
          'Submitting an online booking form or WhatsApp message constitutes a formal service request and quotation enquiry. No booking is legally confirmed until our coordination team verifies slot availability, scope of work, and pricing with you directly.',
        ],
      },
      {
        heading: '2. Customer Responsibilities at Site',
        paragraphs: [
          'Customers must provide accurate property dimensions, site conditions, water and electrical access required for cleaning equipment, and safe entry permissions for deployed personnel.',
          'For safety, fragile valuables, confidential documents, and cash must be secured prior to service commencement. Customers are requested to disclose any hazardous materials or restricted zones before deployment.',
        ],
      },
      {
        heading: '3. Manpower Deployment Obligations',
        paragraphs: [
          'Manpower supplied on daily, weekly, monthly, or long-term arrangements must be assigned tasks strictly within the agreed job description and safe working conditions compliant with applicable labor and workplace safety norms.',
        ],
      },
      {
        heading: '4. Payment Obligations',
        paragraphs: [
          'Quotations issued by the Company outline applicable service fees, shift rates, and payment timelines. One-time services are settled upon completion unless otherwise agreed; recurring commercial contracts follow monthly invoicing terms.',
        ],
      },
      {
        heading: '5. Updates to Terms',
        paragraphs: [
          'This document is editable and subject to management review. Continued use of our services following updated terms constitutes acceptance of the revised conditions.',
        ],
      },
    ],
  },
  {
    slug: 'privacy',
    title: 'Privacy Policy',
    lastReviewedNote: 'Editable Draft Policy — Prepared for Business Review & Final Approval before Publication',
    summary:
      'This Privacy Policy explains how 24/7 Cleaning & Property Care collects, uses, and protects customer information submitted through booking forms, contact enquiries, and WhatsApp communication.',
    sections: [
      {
        heading: '1. Information We Collect',
        paragraphs: [
          'When you submit a booking request or enquiry, we collect your full name, mobile number, WhatsApp number, email address, property type, service preferences, street address, city, PIN code, and any optional site photos you attach.',
        ],
      },
      {
        heading: '2. How We Use Your Information',
        paragraphs: [
          'Customer details are used solely to evaluate service feasibility, prepare accurate quotations, dispatch cleaning or manpower teams to your site, confirm schedules via phone or WhatsApp, and issue service receipts.',
          'We do not sell, rent, or trade personal customer information to third-party marketing lists.',
        ],
      },
      {
        heading: '3. Google Maps Integration',
        paragraphs: [
          'Our Service Areas and Contact Us pages integrate Google Maps features to help you locate our Coimbatore office and view regional coverage zones. Use of embedded map features is subject to Google Maps End User Additional Terms of Service and Google Privacy Policy.',
        ],
      },
      {
        heading: '4. Data Security & Retention',
        paragraphs: [
          'We take reasonable organizational and technical precautions to safeguard submitted booking records. You may contact our office at 14 Ramasamy Street, Nallampalayam, Coimbatore – 641006 to update or request removal of your enquiry data.',
        ],
      },
    ],
  },
  {
    slug: 'cancellation',
    title: 'Cancellation Policy',
    lastReviewedNote: 'Editable Draft Policy — Prepared for Business Review & Final Approval before Publication',
    summary:
      'Clear guidelines for rescheduling or cancelling confirmed cleaning appointments and manpower deployments.',
    sections: [
      {
        heading: '1. Notice Window for One-Time Cleaning Bookings',
        paragraphs: [
          'Customers may reschedule or cancel a confirmed one-time cleaning or property care appointment without charge by notifying our coordination desk at least 24 hours prior to the scheduled arrival time.',
          'Cancellations requested within a shorter window after teams and equipment have already been dispatched may incur a nominal mobilization fee as communicated at booking confirmation.',
        ],
      },
      {
        heading: '2. Manpower & Recurring Contracts',
        paragraphs: [
          'Short-term daily or event manpower cancellations require at least 24 to 48 hours prior notice depending on team size. Monthly and long-term contracts follow the notice period specified in the signed Service Agreement.',
        ],
      },
      {
        heading: '3. How to Cancel or Reschedule',
        paragraphs: [
          'Quote your Booking Reference Number by calling +91 94884 85575 / +91 70105 68378 or messaging our official WhatsApp line.',
        ],
      },
    ],
  },
  {
    slug: 'refund',
    title: 'Refund Policy',
    lastReviewedNote: 'Editable Draft Policy — Prepared for Business Review & Final Approval before Publication',
    summary:
      'Our commitment to fair resolution, quality rework, and eligible refunds where advance payments were collected.',
    sections: [
      {
        heading: '1. Quality Inspection & Re-Service Priority',
        paragraphs: [
          'If any area covered under an agreed cleaning checklist falls short of expectations, please inform our supervisor at inspection sign-off or within 24 hours of service completion so we can arrange a prompt complimentary touch-up.',
        ],
      },
      {
        heading: '2. Advance Deposit Refunds',
        paragraphs: [
          'Where an advance booking deposit has been paid and the service is cancelled within the eligible notice period—or if the Company is unable to fulfill the confirmed slot—the eligible refund amount is processed back via the original bank or UPI method within 5 to 7 business days.',
        ],
      },
      {
        heading: '3. Non-Refundable Situations',
        paragraphs: [
          'Completed services signed off on-site or cancellations made after crew arrival where site access was unavailable are evaluated on a fair case-by-case basis.',
        ],
      },
    ],
  },
  {
    slug: 'booking-policy',
    title: 'Booking Policy',
    lastReviewedNote: 'Editable Draft Policy — Prepared for Business Review & Final Approval before Publication',
    summary:
      'Understanding how online booking enquiries, quotation estimates, and team confirmations work at 24/7 Cleaning & Property Care.',
    sections: [
      {
        heading: '1. Request Submission vs. Confirmation',
        paragraphs: [
          'Every submission on our website generates a unique Booking Reference Number and enters "Awaiting Company Confirmation" status. Availability is finalized only after our dispatch coordinator confirms team readiness and pricing with you.',
        ],
      },
      {
        heading: '2. Accurate Scope & Worker Count',
        paragraphs: [
          'Please provide accurate property size, site type, and worker requirements. Substantial differences discovered on arrival (for example, post-construction debris when standard cleaning was selected) may require a revised quotation prior to starting work.',
        ],
      },
      {
        heading: '3. 24/7 Emergency & Off-Peak Bookings',
        paragraphs: [
          'Day, night, and urgent turnaround bookings are supported round the clock subject to crew dispatch confirmation.',
        ],
      },
    ],
  },
  {
    slug: 'service-agreement',
    title: 'Service Agreement',
    lastReviewedNote: 'Editable Draft Policy — Prepared for Business Review & Final Approval before Publication',
    summary:
      'Standard commercial and residential service framework governing ongoing manpower contracts and property management retainers.',
    sections: [
      {
        heading: '1. Engagement & Supervision',
        paragraphs: [
          'For recurring housekeeping, corporate cleaning, property management, and manpower supply engagements, the Company assigns vetted staff and supervisory oversight aligned with the agreed shift calendar.',
        ],
      },
      {
        heading: '2. Replacements & Continuity',
        paragraphs: [
          'In the event of planned leave or staff absence under an active monthly or long-term contract, the Company endeavors to deploy qualified replacement personnel promptly to maintain site continuity.',
        ],
      },
      {
        heading: '3. Inspection & Reporting',
        paragraphs: [
          'Property management and corporate clients receive periodic inspection summaries covering housekeeping standards, common area upkeep, waste coordination, and minor repair observations.',
        ],
      },
    ],
  },
  {
    slug: 'disclaimer',
    title: 'Disclaimer',
    lastReviewedNote: 'Editable Draft Policy — Prepared for Business Review & Final Approval before Publication',
    summary:
      'General website disclaimer regarding service illustrations, sample testimonials, and pricing estimates.',
    sections: [
      {
        heading: '1. General Information & Estimates',
        paragraphs: [
          'All service descriptions, checklists, and estimated frequencies presented on this website are provided for general guidance. Final scope, equipment selection, and pricing are confirmed in your written quotation.',
        ],
      },
      {
        heading: '2. Sample Content & Placeholders',
        paragraphs: [
          'Any sample testimonials or editable baseline indicators explicitly labeled as samples on this website are illustrative placeholders until genuine verified client reviews and audited business figures are published by management.',
        ],
      },
      {
        heading: '3. Third-Party Links & Maps',
        paragraphs: [
          'Links to WhatsApp and interactive Google Maps directions are provided for customer convenience. External services operate under their own respective privacy and service terms.',
        ],
      },
    ],
  },
];

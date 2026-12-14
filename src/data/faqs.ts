export type FaqCategory =
  | 'All'
  | 'General'
  | 'Manpower'
  | 'Cleaning'
  | 'Booking'
  | 'Payment'
  | 'Service Areas';

export interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, 'All'>;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES: FaqCategory[] = [
  'All',
  'General',
  'Manpower',
  'Cleaning',
  'Booking',
  'Payment',
  'Service Areas',
];

export const FAQ_ITEMS: FaqItem[] = [
  // General Questions
  {
    id: 'gen-1',
    category: 'General',
    question: 'What services do you provide?',
    answer:
      '24/7 Cleaning & Property Care provides end-to-end manpower supply (skilled, unskilled, office staff, housekeeping, security, industrial, factory, warehouse, and event personnel), residential and commercial deep cleaning, Airbnb/BnB turnaround cleaning, property management, pest control, tank cleaning, and car detailing.',
  },
  {
    id: 'gen-2',
    category: 'General',
    question: 'How can I book a service?',
    answer:
      'You can submit your service request directly through our online Book a Service page, send an instant pre-filled enquiry on WhatsApp (+91 94884 85575), or call our 24/7 coordination desk at +91 94884 85575 or +91 70105 68378.',
  },
  {
    id: 'gen-3',
    category: 'General',
    question: 'How can I contact your company?',
    answer:
      'You can reach us round-the-clock via phone or WhatsApp at +91 94884 85575 and +91 70105 68378, submit an enquiry on our Contact Us page, or visit our office at 14 Ramasamy Street, Nallampalayam, Coimbatore – 641006.',
  },

  // Manpower Questions
  {
    id: 'mp-1',
    category: 'Manpower',
    question: 'Do you provide skilled and unskilled manpower?',
    answer:
      'Yes. We supply both skilled personnel (supervisors, facility staff, receptionists, technical/maintenance hands) and unskilled/general workforce (helpers, loading & unloading crews, factory/warehouse assistants, and cleaners) based on your site requirements.',
  },
  {
    id: 'mp-2',
    category: 'Manpower',
    question: 'Can I hire staff monthly?',
    answer:
      'Yes. We offer structured monthly manpower contracts as well as long-term facility management retainers with supervised attendance, shift coverage, and planned leave replacements.',
  },
  {
    id: 'mp-3',
    category: 'Manpower',
    question: 'Do you provide temporary workers?',
    answer:
      'Yes. You can book daily, weekly, or short-term requirement staff for seasonal warehouse peaks, events, shifting, post-construction cleanup, or temporary leave coverage.',
  },
  {
    id: 'mp-4',
    category: 'Manpower',
    question: 'Can I request multiple workers?',
    answer:
      'Certainly. Our booking form lets you specify the exact number of workers required—from a single office boy or housekeeper to full multi-shift industrial, warehouse, or event teams.',
  },

  // Cleaning Questions
  {
    id: 'cl-1',
    category: 'Cleaning',
    question: 'Do you provide deep cleaning?',
    answer:
      'Yes. We deliver complete deep cleaning for residential houses, apartments, villas, BnB service apartments, playschools, commercial offices, and halls—including kitchens, bathrooms, baseboards, cabinet exteriors, and inside-appliance add-ons.',
  },
  {
    id: 'cl-2',
    category: 'Cleaning',
    question: 'Do you offer office cleaning?',
    answer:
      'Yes. We provide daily, weekly, and contract-based office and corporate cleaning covering workstations, glass cabins, conference rooms, pantries, and restrooms—scheduled during or outside your business hours.',
  },
  {
    id: 'cl-3',
    category: 'Cleaning',
    question: 'Can I book regular cleaning?',
    answer:
      'Yes. You can select Daily, Weekly, Monthly, or custom recurring cleaning frequencies when submitting your booking enquiry.',
  },
  {
    id: 'cl-4',
    category: 'Cleaning',
    question: 'Do you provide industrial cleaning?',
    answer:
      'Yes. Our teams perform industrial and warehouse floor scrubbing, bay clearance, degreasing, and safety-compliant facility sanitation tailored to factories and logistics hubs.',
  },

  // Booking Questions
  {
    id: 'bk-1',
    category: 'Booking',
    question: 'How do I submit a booking?',
    answer:
      'Complete the Book a Service form with your contact information, selected service, property type, preferred date/time, and address. Once submitted, you receive a unique Booking Reference Number and can optionally forward the summary straight to our WhatsApp desk.',
  },
  {
    id: 'bk-2',
    category: 'Booking',
    question: 'How will my booking be confirmed?',
    answer:
      'Submitting the online form logs your booking request as "Awaiting Company Confirmation." Our coordination team reviews site availability, team allocation, and quotation details, then contacts you via phone or WhatsApp to confirm your final slot.',
  },
  {
    id: 'bk-3',
    category: 'Booking',
    question: 'Can I reschedule my service?',
    answer:
      'Yes. Please reach out to our coordination team on +91 94884 85575 or WhatsApp with your Booking Reference Number at least 24 hours ahead (or as early as possible for urgent jobs) so we can reassign your crew smoothly.',
  },
  {
    id: 'bk-4',
    category: 'Booking',
    question: 'Can I cancel my booking?',
    answer:
      'Yes. Cancellations can be requested by contacting our support desk with your Booking Reference Number. Please refer to our Cancellation Policy page for notice periods and terms applicable to one-time bookings and monthly contracts.',
  },

  // Payment Questions
  {
    id: 'pay-1',
    category: 'Payment',
    question: 'How is pricing calculated?',
    answer:
      'Pricing depends on the specific service, property area or room count, number of personnel required, equipment/consumables needed, and whether it is a one-time visit or recurring monthly contract.',
  },
  {
    id: 'pay-2',
    category: 'Payment',
    question: 'Do you provide quotations?',
    answer:
      'Yes. Every booking enquiry and quotation request receives a clear, transparent cost estimate after our team reviews your site details or conducts a quick assessment.',
  },
  {
    id: 'pay-3',
    category: 'Payment',
    question: 'What payment methods are accepted?',
    answer:
      'We accept UPI, bank transfer (NEFT/IMPS/RTGS), corporate invoice settlements for contract clients, and approved cash receipts upon service completion as agreed in your quotation.',
  },

  // Service Areas Questions
  {
    id: 'loc-1',
    category: 'Service Areas',
    question: 'Which cities do you cover?',
    answer:
      'Our primary 24/7 operations hub serves Coimbatore (including Nallampalayam, RS Puram, Saibaba Colony, Gandhipuram, Peelamedu, Saravanampatti, Singanallur, and Vadavalli), along with extended commercial and manpower contracts across Tiruppur, Pollachi, and Mettupalayam corridors.',
  },
  {
    id: 'loc-2',
    category: 'Service Areas',
    question: 'Can I request service outside your listed areas?',
    answer:
      'Yes. For bulk manpower deployments, commercial facility contracts, or large deep-cleaning projects in neighboring Tamil Nadu districts, please submit a custom enquiry or message us on WhatsApp and our team will evaluate deployment feasibility.',
  },
];

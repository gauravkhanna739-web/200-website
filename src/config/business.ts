export interface EditableTrustMetric {
  id: string;
  label: string;
  value: string;
  note: string;
}

export interface SampleTestimonial {
  id: string;
  clientName: string;
  role: string;
  propertyType: string;
  city: string;
  quote: string;
  isSample: true;
}

export const BUSINESS_CONFIG = {
  brandName: '24/7 Cleaning & Property Care',
  shortWordmark: '24/7 Property Care',
  divisionName: '24/7 Cleaning & Manpower Consultancy Services',
  tagline: 'Your Property. Our Priority.',
  secondaryTagline: 'Cleaner. Safer. Better.',
  subTagline: 'A Cleaner Home... A Healthier Life.',
  operatingAvailability: '24/7 Day & Night Service · Emergency & Scheduled Care',

  // Primary Business Contact & WhatsApp Configuration (extracted from company brochures)
  primaryPhoneDisplay: '+91 94884 85575',
  primaryPhoneRaw: '9488485575',
  primaryTelHref: 'tel:+919488485575',

  secondaryPhoneDisplay: '+91 70105 68378',
  secondaryPhoneRaw: '7010568378',
  secondaryTelHref: 'tel:+917010568378',

  // Configurable WhatsApp Business Number (country code + number without +)
  whatsappNumber: '919488485575',
  secondaryWhatsappNumber: '917010568378',

  // Configurable Business Email & Office Desk Hours
  email: 'care@247cleaningpropertycare.com',
  officeDeskHours: 'Mon – Sun: 24/7 Operations Desk (Emergency & Scheduled Dispatch)',

  // Head Office Address (from official flyers)
  address: {
    street: '14 Ramasamy Street, Nallampalayam',
    city: 'Coimbatore',
    state: 'Tamil Nadu',
    pinCode: '641006',
    country: 'India',
    full: '14 Ramasamy Street, Nallampalayam, Coimbatore – 641006, Tamil Nadu, India',
  },

  // Configurable HQ Coordinates for Google Maps (Nallampalayam, Coimbatore 641006)
  coordinates: {
    lat: 11.0454,
    lng: 76.9442,
  },

  // Configurable Google Analytics & Search Console IDs (leave blank until configured)
  analytics: {
    gaMeasurementId: '',
    googleSiteVerification: '',
  },

  // Social Media Links (configurable placeholders pointing to official search/handles or #)
  socialLinks: {
    instagram: 'https://www.instagram.com/',
    facebook: 'https://www.facebook.com/',
    linkedin: 'https://www.linkedin.com/',
  },

  // Generated editorial image paths
  media: {
    hero: '/src/assets/images/hero_luxury_facility_1797244032175.jpg',
    manpower: '/src/assets/images/manpower_executive_team_1797244031654.jpg',
    residential: '/src/assets/images/cleaning_luxury_residence_1797244031926.jpg',
    industrial: '/src/assets/images/industrial_commercial_care_1797244032531.jpg',
    airbnb: '/src/assets/images/airbnb_hospitality_turnaround_1797244032538.jpg',
    postConstruction: '/src/assets/images/post_construction_detail_1797244033264.jpg',
    kitchenBath: '/src/assets/images/kitchen_bathroom_deep_clean_1797248284417.jpg',
    upholstery: '/src/assets/images/sofa_carpet_upholstery_care_1797248283811.jpg',
    securityReception: '/src/assets/images/security_reception_staff_1797248284206.jpg',
    officeCleaning: '/src/assets/images/office_workstation_cleaning_1797248284299.jpg',
    carDetailing: '/src/assets/images/car_detailing_tank_care_1797248285272.jpg',
    moveInWindow: '/src/assets/images/move_in_window_cleaning_1797248285087.jpg',
  },
} as const;

// Editable Trust Indicators (No fabricated awards or unverified milestones)
export const TRUST_INDICATORS: EditableTrustMetric[] = [
  {
    id: 'availability',
    label: 'Round-the-Clock Dispatch',
    value: '24 / 7',
    note: 'Day & night emergency and scheduled support',
  },
  {
    id: 'workforce',
    label: 'Verified Professionals',
    value: 'Trained Staff',
    note: 'Background-checked, uniformed personnel',
  },
  {
    id: 'flexibility',
    label: 'Flexible Engagement',
    value: 'Daily to Annual',
    note: 'One-time visits or long-term facility contracts',
  },
  {
    id: 'quality',
    label: 'Quality-Focused Approach',
    value: 'Supervised',
    note: 'Checklist inspections & eco-safe care products',
  },
  {
    id: 'satisfaction',
    label: 'Customer Satisfaction',
    value: 'Dedicated Care',
    note: 'Responsive coordination in Coimbatore & nearby hubs',
  },
];

// Clearly labeled Sample Testimonials until genuine customer reviews are published
export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-1',
    clientName: 'Arvind Narayanan',
    role: 'Facility Coordinator',
    propertyType: 'Commercial Office Suite',
    city: 'Peelamedu, Coimbatore',
    quote:
      'Sample Review — Before partnering with 24/7 Cleaning & Property Care, coordinating daily housekeeping and reception support required multiple vendors. Having one supervised team simplified daily operations across our entire floor.',
    isSample: true,
  },
  {
    id: 'sample-2',
    clientName: 'Meenakshi Sundaram',
    role: 'Short-Stay Host',
    propertyType: 'Serviced BnB Apartment',
    city: 'RS Puram, Coimbatore',
    quote:
      'Sample Review — Fast guest turnover and crisp linen presentation make all the difference for short-term stays. Their 24/7 turnaround crew keeps our apartments spotless between check-outs and evening arrivals.',
    isSample: true,
  },
  {
    id: 'sample-3',
    clientName: 'Karthikeyan Raj',
    role: 'Operations Lead',
    propertyType: 'Industrial Warehouse Unit',
    city: 'Saravanampatti, Coimbatore',
    quote:
      'Sample Review — Reliable loading helpers, floor maintenance, and safety-conscious industrial workers arrived right on shift schedule. Communication with the coordination desk has been prompt and transparent.',
    isSample: true,
  },
];

export function buildWhatsAppUrl(message: string, phoneNumber: string = BUSINESS_CONFIG.whatsappNumber): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encoded}`;
}

export function buildDirectionsUrl(
  lat: number = BUSINESS_CONFIG.coordinates.lat,
  lng: number = BUSINESS_CONFIG.coordinates.lng
): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

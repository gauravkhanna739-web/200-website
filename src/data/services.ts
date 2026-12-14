import { BUSINESS_CONFIG } from '../config/business';

export type ServiceCategory = 'manpower' | 'cleaning' | 'property-care';

export interface ManpowerServiceItem {
  id: string;
  slug: string;
  title: string;
  category: 'manpower';
  shortDescription: string;
  description: string;
  image: string;
  benefits: string[];
  suitableIndustries: string[];
  engagementOptions: string[];
  requirementsNote: string;
}

export interface CleaningServiceItem {
  id: string;
  slug: string;
  title: string;
  category: 'cleaning' | 'property-care';
  shortDescription: string;
  description: string;
  image: string;
  whatsIncluded: string[];
  benefits: string[];
  recommendedFrequency: string;
}

export const MANPOWER_ENGAGEMENT_OPTIONS = [
  'Daily Manpower',
  'Weekly Manpower',
  'Monthly Manpower',
  'Long-Term Contracts',
  'Short-Term Requirements',
] as const;

export const MANPOWER_SERVICES: ManpowerServiceItem[] = [
  {
    id: 'mp-skilled',
    slug: 'skilled-manpower-supply',
    title: 'Skilled Manpower Supply',
    category: 'manpower',
    shortDescription: 'Trained technicians, machine operators, and trade specialists ready for disciplined site deployment.',
    description:
      'We supply verified skilled personnel across technical, maintenance, electrical, plumbing, and specialized facility operations so your projects run without recruitment delays.',
    image: BUSINESS_CONFIG.media.manpower,
    benefits: [
      'Pre-screened trade skills and safety orientation',
      'Flexible shift allocation for day or night operations',
      'Dedicated supervisor coordination and attendance tracking',
    ],
    suitableIndustries: ['Manufacturing Units', 'Commercial Complexes', 'Corporate Campuses', 'Hospitals'],
    engagementOptions: ['Daily Manpower', 'Weekly Manpower', 'Monthly Manpower', 'Long-Term Contracts'],
    requirementsNote: 'Specify trade certification needs, shift timings, and headcount during booking.',
  },
  {
    id: 'mp-unskilled',
    slug: 'unskilled-manpower-supply',
    title: 'Unskilled Manpower Supply',
    category: 'manpower',
    shortDescription: 'Dependable general workforce for site upkeep, material movement, and support tasks.',
    description:
      'Reliable general labor teams available for immediate short-term deployment or continuous monthly operations across factories, warehouses, and residential estates.',
    image: BUSINESS_CONFIG.media.industrial,
    benefits: [
      'Rapid mobilization for urgent shift coverage',
      'Consistent discipline and punctuality monitoring',
      'Zero payroll administration burden on your HR team',
    ],
    suitableIndustries: ['Warehouses', 'Construction Sites', 'Retail Logistics', 'Residential Communities'],
    engagementOptions: ['Daily Manpower', 'Weekly Manpower', 'Monthly Manpower', 'Short-Term Requirements'],
    requirementsNote: 'Available for single-worker calls or multi-member shift squads.',
  },
  {
    id: 'mp-office-staff',
    slug: 'office-staff',
    title: 'Office Staff',
    category: 'manpower',
    shortDescription: 'Presentable administrative assistants, front-desk aides, and pantry support staff.',
    description:
      'Courteous, uniformed office personnel trained in workplace etiquette, document handling, visitor coordination, and executive floor support.',
    image: BUSINESS_CONFIG.media.securityReception,
    benefits: [
      'Polished corporate grooming and professional demeanor',
      'Seamless replacement coverage during planned leave',
      'Adaptable to IT parks, clinics, and corporate offices',
    ],
    suitableIndustries: ['Corporate Offices', 'IT & Software Parks', 'Financial Firms', 'Medical Clinics'],
    engagementOptions: ['Monthly Manpower', 'Long-Term Contracts', 'Short-Term Requirements'],
    requirementsNote: 'Specify language preferences and office hours when requesting a quote.',
  },
  {
    id: 'mp-housekeeping',
    slug: 'housekeeping-staff',
    title: 'Housekeeping Staff',
    category: 'manpower',
    shortDescription: 'Dedicated residential, hospitality, and commercial housekeeping attendants.',
    description:
      'Trained housekeeping professionals equipped for daily sanitization, room turnaround, pantry upkeep, and spotless common-area maintenance.',
    image: BUSINESS_CONFIG.media.airbnb,
    benefits: [
      'Structured room-by-room hygiene protocols',
      'Safe handling of marble, wood, and glass surfaces',
      'Available for single residences, BnBs, and multi-floor offices',
    ],
    suitableIndustries: ['Serviced Apartments & BnBs', 'Villas & Gated Communities', 'Corporate Offices', 'Playschools'],
    engagementOptions: ['Daily Manpower', 'Weekly Manpower', 'Monthly Manpower', 'Long-Term Contracts'],
    requirementsNote: 'Can be deployed with or without cleaning machinery and eco-friendly consumables.',
  },
  {
    id: 'mp-office-boys',
    slug: 'office-boys',
    title: 'Office Boys',
    category: 'manpower',
    shortDescription: 'Attentive office runners for beverage service, courier dispatch, and desk organization.',
    description:
      'Trustworthy office boys who maintain conference rooms, assist staff with inter-department deliveries, and keep work areas welcoming all day.',
    image: BUSINESS_CONFIG.media.officeCleaning,
    benefits: [
      'Background-verified and uniformed support staff',
      'Prompt pantry hospitality for client meetings',
      'Dependable morning-to-evening shift coverage',
    ],
    suitableIndustries: ['Corporate Suites', 'Legal & Audit Offices', 'Co-Working Spaces', 'Showrooms'],
    engagementOptions: ['Monthly Manpower', 'Long-Term Contracts', 'Weekly Manpower'],
    requirementsNote: 'Available for full-time weekday or 6-day office schedules.',
  },
  {
    id: 'mp-helpers',
    slug: 'helpers',
    title: 'Helpers',
    category: 'manpower',
    shortDescription: 'Versatile multi-purpose helpers for moving, setup, packing, and operational support.',
    description:
      'Strong, reliable helpers ready to assist with event setup, residential shifting, stock arrangement, and day-to-day physical support.',
    image: BUSINESS_CONFIG.media.industrial,
    benefits: [
      'Careful handling of furniture, stock, and equipment',
      'Available on short notice for peak workloads',
      'Supervised team coordination for larger sites',
    ],
    suitableIndustries: ['Retail Stores', 'Residential Moves', 'Event Halls', 'Warehousing'],
    engagementOptions: ['Daily Manpower', 'Weekly Manpower', 'Short-Term Requirements'],
    requirementsNote: 'Tell us the expected shift duration and lifting requirements.',
  },
  {
    id: 'mp-security',
    slug: 'security-personnel',
    title: 'Security Personnel',
    category: 'manpower',
    shortDescription: 'Alert gatekeeping, visitor log management, and 24/7 property security coordination.',
    description:
      'Disciplined security guards and watch personnel for residential apartments, commercial offices, and industrial gates with round-the-clock shift rotation.',
    image: BUSINESS_CONFIG.media.securityReception,
    benefits: [
      '24/7 rotational shift planning with zero unmanned gaps',
      'Visitor register management and vehicle entry control',
      'Integrated coordination with our Property Management wing',
    ],
    suitableIndustries: ['Apartment Associations', 'Commercial Towers', 'Industrial Yards', 'Playschools'],
    engagementOptions: ['Monthly Manpower', 'Long-Term Contracts', 'Daily Manpower'],
    requirementsNote: 'Specify day/night shift structure and gate count.',
  },
  {
    id: 'mp-industrial',
    slug: 'industrial-workers',
    title: 'Industrial Workers',
    category: 'manpower',
    shortDescription: 'Safety-oriented shop-floor and plant support personnel for industrial units.',
    description:
      'Dependable workforce trained to follow plant discipline, PPE compliance, and structured shift handovers across Coimbatore industrial estates.',
    image: BUSINESS_CONFIG.media.industrial,
    benefits: [
      'Strict adherence to site safety and PPE guidelines',
      'Scalable headcount for seasonal production spikes',
      'Dedicated supervisor oversight for multi-shift plants',
    ],
    suitableIndustries: ['Engineering Plants', 'Textile & Spinning Mills', 'Foundries', 'Processing Facilities'],
    engagementOptions: ['Monthly Manpower', 'Long-Term Contracts', 'Weekly Manpower'],
    requirementsNote: 'Share shift timings and safety gear specifications during enquiry.',
  },
  {
    id: 'mp-factory',
    slug: 'factory-workers',
    title: 'Factory Workers',
    category: 'manpower',
    shortDescription: 'Line assistants, packaging staff, and assembly helpers for continuous manufacturing.',
    description:
      'Structured factory floor teams supporting packaging, sorting, machine feeding, and cleanroom housekeeping under supervisor guidance.',
    image: BUSINESS_CONFIG.media.industrial,
    benefits: [
      'Consistent attendance across 8-hour or 12-hour shifts',
      'Rapid onboarding for new production lines',
      'Transparent billing and monthly deployment summaries',
    ],
    suitableIndustries: ['FMCG Packaging', 'Auto Components', 'Textile Manufacturing', 'Electrical Assembly'],
    engagementOptions: ['Monthly Manpower', 'Long-Term Contracts', 'Weekly Manpower'],
    requirementsNote: 'Indicate total workers per shift and facility location.',
  },
  {
    id: 'mp-warehouse',
    slug: 'warehouse-workers',
    title: 'Warehouse Workers',
    category: 'manpower',
    shortDescription: 'Organized inventory handlers, pickers, packers, and dispatch assistants.',
    description:
      'Trained warehouse personnel focused on accurate stock sorting, pallet staging, order picking, and keeping aisles clean and hazard-free.',
    image: BUSINESS_CONFIG.media.industrial,
    benefits: [
      'Careful inventory handling to minimize damage',
      'Flexible staffing for festival and peak dispatch seasons',
      'Seamless coordination with dock and fleet schedules',
    ],
    suitableIndustries: ['E-Commerce Fulfillment', 'Distribution Hubs', 'Cold Storage', 'Wholesale Depots'],
    engagementOptions: ['Daily Manpower', 'Weekly Manpower', 'Monthly Manpower', 'Long-Term Contracts'],
    requirementsNote: 'Let us know daily shipment volume or shift hours.',
  },
  {
    id: 'mp-loading',
    slug: 'loading-and-unloading-staff',
    title: 'Loading and Unloading Staff',
    category: 'manpower',
    shortDescription: 'Coordinated crews for safe, timely truck loading, container destuffing, and shifting.',
    description:
      'Experienced loading and unloading teams capable of handling commercial consignments, warehouse goods, and heavy property transitions safely.',
    image: BUSINESS_CONFIG.media.industrial,
    benefits: [
      'Efficient turnaround to reduce vehicle detention time',
      'Disciplined team lifting and stacking practices',
      'Available for scheduled deliveries or urgent dispatches',
    ],
    suitableIndustries: ['Logistics Parks', 'Manufacturing Dispatch', 'Retail Chains', 'Commercial Relocations'],
    engagementOptions: ['Daily Manpower', 'Short-Term Requirements', 'Weekly Manpower'],
    requirementsNote: 'Specify vehicle size, cargo nature, and preferred arrival slot.',
  },
  {
    id: 'mp-receptionists',
    slug: 'receptionists',
    title: 'Receptionists',
    category: 'manpower',
    shortDescription: 'Articulate front-desk ambassadors for corporate lobbies, clinics, and residences.',
    description:
      'Welcoming, well-groomed reception professionals managing guest check-ins, telephone routing, and executive lobby standards.',
    image: BUSINESS_CONFIG.media.securityReception,
    benefits: [
      'Warm hospitality-grade first impression for visitors',
      'Fluent communication and organized visitor logging',
      'Backup staffing so your front desk is never unattended',
    ],
    suitableIndustries: ['Corporate Headquarters', 'Luxury Residences', 'Diagnostic Centers', 'Business Hotels'],
    engagementOptions: ['Monthly Manpower', 'Long-Term Contracts'],
    requirementsNote: 'Include preferred language fluency and software familiarity.',
  },
  {
    id: 'mp-supervisors',
    slug: 'supervisors',
    title: 'Supervisors',
    category: 'manpower',
    shortDescription: 'Experienced site supervisors managing attendance, checklists, and quality standards.',
    description:
      'On-ground facility and workforce supervisors who conduct periodic inspection reports, allocate tasks, and serve as your single point of accountability.',
    image: BUSINESS_CONFIG.media.manpower,
    benefits: [
      'Daily attendance verification and shift briefings',
      'Periodic property inspection reports and issue logs',
      'Proactive escalation and quality control',
    ],
    suitableIndustries: ['Multi-Tower Apartments', 'Commercial Campuses', 'Industrial Estates', 'Event Venues'],
    engagementOptions: ['Monthly Manpower', 'Long-Term Contracts', 'Short-Term Requirements'],
    requirementsNote: 'Recommended for teams of 5+ deployed staff or full property contracts.',
  },
  {
    id: 'mp-facility',
    slug: 'facility-management-staff',
    title: 'Facility Management Staff',
    category: 'manpower',
    shortDescription: 'Integrated property care teams for common area management, upkeep, and tenant support.',
    description:
      'Complete property management personnel covering regular cleaning, minor repairs and upkeep, waste management, security coordination, and periodic inspection reports.',
    image: BUSINESS_CONFIG.media.manpower,
    benefits: [
      'Single-vendor accountability for entire buildings',
      'Preserves and enhances long-term property value',
      'Hassle-free tenant support and preventive maintenance',
    ],
    suitableIndustries: ['Residential Apartments', 'Villas & Gated Layouts', 'Commercial Plazas', 'BnB Portfolios'],
    engagementOptions: ['Monthly Manpower', 'Long-Term Contracts'],
    requirementsNote: 'Ideal for apartment associations and property owners seeking end-to-end care.',
  },
  {
    id: 'mp-event',
    slug: 'event-staff',
    title: 'Event Staff',
    category: 'manpower',
    shortDescription: 'Uniformed hospitality stewards, venue cleaners, and setup crew for seamless events.',
    description:
      'Disciplined pre-event setup teams, during-event restroom and hall attendants, and post-event rapid restoration crews for banquets, corporate summits, and halls.',
    image: BUSINESS_CONFIG.media.hero,
    benefits: [
      'Discreet, spotless venue upkeep throughout the event',
      'Rapid post-event clearance and floor restoration',
      'Scalable team size for intimate gatherings or large halls',
    ],
    suitableIndustries: ['Marriage & Convention Halls', 'Corporate Conferences', 'Exhibitions', 'Private Residences'],
    engagementOptions: ['Daily Manpower', 'Short-Term Requirements'],
    requirementsNote: 'Share event date, venue hall size, and expected guest count.',
  },
];

export const CLEANING_SERVICES: CleaningServiceItem[] = [
  {
    id: 'cl-home',
    slug: 'home-cleaning',
    title: 'Home Cleaning',
    category: 'cleaning',
    shortDescription: 'Thorough care for bedrooms, living areas, kitchens, and bathrooms with eco-safe solutions.',
    description:
      'Complete residential upkeep tailored for houses, apartments, and villas—covering surface dusting, vacuuming, mopping, kitchen exteriors, and bathroom sanitization.',
    image: BUSINESS_CONFIG.media.residential,
    whatsIncluded: [
      'Bedrooms & Living Areas: dust surfaces, vacuum & mop, dust furniture',
      'Kitchen: stovetop degreasing, sink scrub, appliance exteriors',
      'Bathrooms: toilet & tub sanitization, sinks, mirrors & floors',
      'Balconies, cobweb removal, and safe eco-friendly finishes',
    ],
    benefits: [
      'Healthier indoor living environment for families',
      'Trained, uniformed, background-checked professionals',
      'Available as 24/7 scheduled or urgent support',
    ],
    recommendedFrequency: 'Weekly or Bi-Weekly',
  },
  {
    id: 'cl-deep',
    slug: 'deep-cleaning',
    title: 'Deep Cleaning',
    category: 'cleaning',
    shortDescription: 'Intensive top-to-bottom restoration for homes, BnBs, playschools, offices, and halls.',
    description:
      'Our signature deep cleaning protocol goes beyond surface tidying to eliminate embedded grime, grease, and allergens across every corner, baseboard, cabinet, and fixture.',
    image: BUSINESS_CONFIG.media.postConstruction,
    whatsIncluded: [
      'Baseboards, door frames, switches, and ceiling fans',
      'Cabinet exteriors, inside oven & microwave, inside fridge (add-on)',
      'Descaling of bathroom tiles, glass partitions, and chrome fittings',
      'Deep vacuuming of upholstery, tracks, and window channels',
    ],
    benefits: [
      'Restores showroom freshness across residential & commercial properties',
      'Safe for playschools, nurseries, and allergy-sensitive homes',
      'Supervised quality checklist sign-off',
    ],
    recommendedFrequency: 'Every 3 – 6 Months',
  },
  {
    id: 'cl-office',
    slug: 'office-cleaning',
    title: 'Office Cleaning',
    category: 'cleaning',
    shortDescription: 'Discreet day or after-hours cleaning for executive suites, workstations, and meeting rooms.',
    description:
      'Maintain a crisp, productive workplace with scheduled desk sanitization, glass cabin detailing, pantry hygiene, and restroom care aligned to your business hours.',
    image: BUSINESS_CONFIG.media.officeCleaning,
    whatsIncluded: [
      'Workstation dusting and screen-safe surface wiping',
      'Conference room table polishing and glass partition care',
      'Pantry, breakroom, and restroom sanitization',
      'Waste segregation and floor vacuuming/mopping',
    ],
    benefits: [
      '24/7 flexible slots including overnight or early-morning shifts',
      'Presents an immaculate environment for visiting clients',
      'Reduces workplace dust and surface contaminants',
    ],
    recommendedFrequency: 'Daily or 3x Weekly',
  },
  {
    id: 'cl-commercial',
    slug: 'commercial-cleaning',
    title: 'Commercial Cleaning',
    category: 'cleaning',
    shortDescription: 'Scalable cleaning programs for showrooms, retail plazas, playschools, and convention halls.',
    description:
      'High-traffic commercial environments require durable hygiene protocols. Our teams keep lobbies, corridors, displays, and public restrooms consistently pristine.',
    image: BUSINESS_CONFIG.media.officeCleaning,
    whatsIncluded: [
      'Lobby, reception, and high-traffic corridor floor care',
      'Display glass, signage, and entrance door polishing',
      'Restroom odor control and scheduled replenishment',
      'Common area waste management and staircase upkeep',
    ],
    benefits: [
      'Enhances customer confidence and brand prestige',
      'Customizable checklists for retail, hospitality, or education',
      'Supervisor audits and periodic inspection reports',
    ],
    recommendedFrequency: 'Daily or Weekly Contract',
  },
  {
    id: 'cl-industrial',
    slug: 'industrial-cleaning',
    title: 'Industrial Cleaning',
    category: 'cleaning',
    shortDescription: 'Heavy-duty floor scrubbing, bay clearance, and safety-compliant facility sanitation.',
    description:
      'Engineered for warehouses, factories, and workshops—removing oil residue, industrial dust, and production debris using commercial-grade scrubbing machines.',
    image: BUSINESS_CONFIG.media.industrial,
    whatsIncluded: [
      'Mechanized floor scrubbing and degreasing of bays',
      'High-bay dust removal and structural beam cleaning',
      'Loading dock, aisle, and staff locker room sanitization',
      'Safe disposal coordination for non-hazardous site waste',
    ],
    benefits: [
      'Improves shop-floor safety and audit readiness',
      'Scheduled around shift changeovers to prevent downtime',
      'Trained PPE-equipped industrial cleaning crew',
    ],
    recommendedFrequency: 'Weekly or Monthly Plant Shutdown',
  },
  {
    id: 'cl-airbnb',
    slug: 'airbnb-service-apartment-cleaning',
    title: 'Airbnb & BnB Service Apartment Care',
    category: 'cleaning',
    shortDescription: 'Fast turnaround, fresh linens, and hotel-style presentation built for busy hosts.',
    description:
      'Managing a short-term rental demands spotless spaces and a welcoming first impression every single check-in. We deliver rapid turnover cleaning with crisp bed-making and readiness checks.',
    image: BUSINESS_CONFIG.media.airbnb,
    whatsIncluded: [
      'Hotel-style bed making and fresh linen turnover',
      'Full kitchen, appliance, and dishware readiness check',
      'Bathroom sparkle sanitization and amenity staging',
      'Quick photo verification option after turnaround completion',
    ],
    benefits: [
      '24/7 readiness for late check-outs and early arrivals',
      'Consistent 5-star guest cleanliness standards',
      'Single trusted partner for multi-unit BnB hosts',
    ],
    recommendedFrequency: 'Per Check-Out / Turnaround',
  },
  {
    id: 'cl-bathroom',
    slug: 'bathroom-cleaning',
    title: 'Bathroom Cleaning',
    category: 'cleaning',
    shortDescription: 'Intensive descaling, hard-water stain removal, and germ-free fixture polishing.',
    description:
      'Targeted deep sanitization for residential and commercial washrooms—restoring tiles, glass cubicles, chrome taps, sinks, mirrors, and drains.',
    image: BUSINESS_CONFIG.media.kitchenBath,
    whatsIncluded: [
      'Toilet bowl, seat, and flush tank deep disinfection',
      'Tub, shower glass, and chrome fixture descaling',
      'Sink, vanity mirror, and exhaust vent cleaning',
      'Tile grout scrubbing and floor disinfection',
    ],
    benefits: [
      'Eliminates hard-water deposits and lingering odors',
      'Uses non-abrasive agents safe for luxury stone & fittings',
      'Fast, high-impact hygiene refresh',
    ],
    recommendedFrequency: 'Monthly Deep Clean',
  },
  {
    id: 'cl-kitchen',
    slug: 'kitchen-cleaning',
    title: 'Kitchen Cleaning',
    category: 'cleaning',
    shortDescription: 'Grease-free chimneys, stovetops, sinks, cabinet exteriors, and inside-appliance care.',
    description:
      'Specialized degreasing for residential kitchens and corporate pantries, tackling baked-on oil, backsplash grime, sink sanitization, and oven or fridge interiors.',
    image: BUSINESS_CONFIG.media.kitchenBath,
    whatsIncluded: [
      'Stovetop, burner grates, and chimney hood degreasing',
      'Sink, faucet, and granite/marble countertop sanitization',
      'Cabinet exteriors, handles, and backsplash tile wiping',
      'Optional add-ons: inside oven & inside refrigerator cleaning',
    ],
    benefits: [
      'Food-safe degreasing products without harsh residue',
      'Extends life and appearance of modular kitchen finishes',
      'Leaves surfaces hygienic and streak-free',
    ],
    recommendedFrequency: 'Monthly or Quarterly',
  },
  {
    id: 'cl-sofa',
    slug: 'sofa-cleaning',
    title: 'Sofa & Upholstery Cleaning',
    category: 'cleaning',
    shortDescription: 'Fabric-safe vacuum extraction, spot treatment, and odor neutralization.',
    description:
      'Gentle yet thorough upholstery restoration for fabric, suede, and leatherette sofas—lifting trapped dust mites, food stains, and everyday dullness.',
    image: BUSINESS_CONFIG.media.upholstery,
    whatsIncluded: [
      'High-suction dry vacuuming of seams and cushions',
      'Fabric-tested foam shampooing and stain spot-treatment',
      'Extraction rinse and rapid air-dry finish',
      'Leather conditioning option for executive lounges',
    ],
    benefits: [
      'Revives upholstery texture and color vibrancy',
      'Reduces allergens and dust embedded in cushions',
      'Performed cleanly on-site with minimal drying wait',
    ],
    recommendedFrequency: 'Every 6 Months',
  },
  {
    id: 'cl-carpet',
    slug: 'carpet-cleaning',
    title: 'Carpet Cleaning',
    category: 'cleaning',
    shortDescription: 'Commercial extraction and deep fiber sanitization for rugs and office carpets.',
    description:
      'Deep pile agitation and hot/cold extraction cleaning designed for residential rugs, banquet halls, and wall-to-wall corporate office carpeting.',
    image: BUSINESS_CONFIG.media.upholstery,
    whatsIncluded: [
      'Industrial HEPA dry vacuum pre-treatment',
      'High-traffic lane and spot stain pre-conditioning',
      'Rotary shampooing or wet extraction rinse',
      'Pile grooming for uniform appearance',
    ],
    benefits: [
      'Removes deep grit that wears down carpet fibers',
      'Improves indoor air quality across carpeted offices',
      'Overnight scheduling available for commercial spaces',
    ],
    recommendedFrequency: 'Every 3 – 6 Months',
  },
  {
    id: 'cl-floor',
    slug: 'floor-cleaning-and-polishing',
    title: 'Floor Cleaning and Polishing',
    category: 'cleaning',
    shortDescription: 'Machine scrubbing and gloss restoration for marble, granite, vitrified tile, and epoxy.',
    description:
      'Precision floor care using single-disc scrubbers and surface-appropriate pads to lift scuffs, restore natural stone luster, and maintain slip-safe walkways.',
    image: BUSINESS_CONFIG.media.postConstruction,
    whatsIncluded: [
      'Deep machine scrubbing across marble, tile, or granite',
      'Grout line detailing and corner edge finishing',
      'Buffing and luster polishing for natural stone',
      'Protective seal and streak-free final neutral mop',
    ],
    benefits: [
      'Protects expensive marble and travertine investments',
      'Eliminates dull traffic lanes in lobbies and halls',
      'Immediate visual elevation of the entire property',
    ],
    recommendedFrequency: 'Quarterly or Semi-Annually',
  },
  {
    id: 'cl-glass',
    slug: 'glass-cleaning',
    title: 'Glass Cleaning',
    category: 'cleaning',
    shortDescription: 'Crystal-clear interior partitions, showroom facades, balustrades, and mirrors.',
    description:
      'Streak-free detailing for frameless office glass, showroom storefronts, staircase balustrades, and decorative mirrors using purified solutions and precision squeegees.',
    image: BUSINESS_CONFIG.media.officeCleaning,
    whatsIncluded: [
      'Interior glass partitions and conference wall detailing',
      'Showroom display windows and entrance doors',
      'Glass staircase railings and hardware wiping',
      'Fingerprint, tape-mark, and water-spot removal',
    ],
    benefits: [
      'Maximizes natural daylight and architectural clarity',
      'Zero lint, haze, or residue marks',
      'Safe reach tools for tall atrium glass',
    ],
    recommendedFrequency: 'Weekly or Bi-Weekly',
  },
  {
    id: 'cl-window',
    slug: 'window-cleaning',
    title: 'Window Cleaning',
    category: 'cleaning',
    shortDescription: 'Complete pane, track, mesh, and sill restoration for homes and offices.',
    description:
      'Detailed cleaning of sliding UPVC/aluminum window tracks, mosquito meshes, exterior/interior glass panes, and stone sills.',
    image: BUSINESS_CONFIG.media.moveInWindow,
    whatsIncluded: [
      'Track vacuuming and compacted dust extraction',
      'Mosquito screen washing and frame wiping',
      'Interior and reachable exterior pane squeegee polish',
      'Window sill and latch lubrication wipe',
    ],
    benefits: [
      'Smooth sliding window operation free of grit',
      'Dramatically brighter rooms and unobstructed views',
      'Ideal before festivals or seasonal weather changes',
    ],
    recommendedFrequency: 'Every 2 – 3 Months',
  },
  {
    id: 'cl-move',
    slug: 'move-in-move-out-cleaning',
    title: 'Move-in / Move-out Cleaning',
    category: 'cleaning',
    shortDescription: 'Stress-free transition cleaning for empty apartments, villas, and leased offices.',
    description:
      'Complete sanitization before you unpack or hand over keys—cleaning inside every wardrobe, loft, kitchen cabinet, bathroom, balcony, and floor.',
    image: BUSINESS_CONFIG.media.moveInWindow,
    whatsIncluded: [
      'Empty wardrobe, shelf, and loft interior wiping',
      'Full kitchen and bathroom sanitization',
      'Switchboards, fans, lights, and window channels',
      'Deep floor scrub ready for furniture placement',
    ],
    benefits: [
      'Ensures a fresh, hygienic start in your new home',
      'Helps tenants meet landlord handover standards',
      'Same-day turnaround available for urgent moves',
    ],
    recommendedFrequency: 'One-Time Before Handover / Move-In',
  },
  {
    id: 'cl-post-construction',
    slug: 'post-construction-cleaning',
    title: 'Post-Construction Cleaning',
    category: 'cleaning',
    shortDescription: 'Fine dust extraction and paint/grout residue removal after renovation or new builds.',
    description:
      'Specialized multi-pass cleaning for newly built villas, apartments, and office fit-outs—safely lifting cement haze, paint specks, sticker glue, and fine construction dust.',
    image: BUSINESS_CONFIG.media.postConstruction,
    whatsIncluded: [
      'Safe removal of paint splashes, adhesive, and cement dust',
      'Multi-stage HEPA vacuuming of walls, ledges, and fixtures',
      'Scrubbing of newly laid tiles, marble, and glass railings',
      'Final white-glove readiness detailing prior to occupancy',
    ],
    benefits: [
      'Prevents scratching of delicate new tiles, wood, and glass',
      'Transforms dusty work sites into move-in ready spaces',
      'Coordinated teams for tight handover deadlines',
    ],
    recommendedFrequency: 'One-Time Post-Handover',
  },
  {
    id: 'cl-regular',
    slug: 'regular-housekeeping',
    title: 'Regular Housekeeping',
    category: 'cleaning',
    shortDescription: 'Scheduled daily or weekly housekeeping plans for effortless ongoing cleanliness.',
    description:
      'Consistent, reliable housekeeping visits on a custom calendar—keeping residential complexes, villas, playschools, and clinics immaculate week after week.',
    image: BUSINESS_CONFIG.media.residential,
    whatsIncluded: [
      'Routine sweeping, mopping, and surface sanitization',
      'Trash clearance and common area upkeep',
      'Restroom and kitchen daily maintenance',
      'Assigned regular staff familiar with your property',
    ],
    benefits: [
      'Predictable monthly schedule with backup coverage',
      'Saves hours of household or facility coordination',
      'Consistent quality monitored by our team',
    ],
    recommendedFrequency: 'Daily, Alternate Days, or Weekly',
  },
  {
    id: 'cl-corporate',
    slug: 'corporate-cleaning',
    title: 'Corporate Cleaning',
    category: 'cleaning',
    shortDescription: 'End-to-end corporate campus care with trained staff, supplies, and supervisor audits.',
    description:
      'Comprehensive corporate housekeeping and facility care covering executive floors, server/work zones, cafeterias, lobbies, and periodic inspection reporting.',
    image: BUSINESS_CONFIG.media.officeCleaning,
    whatsIncluded: [
      'Full-shift or split-shift uniformed corporate janitorial team',
      'Reception, boardroom, workstation, and cafeteria hygiene',
      'Consumables management and waste handling',
      'Periodic supervisor inspection reports and SLA reviews',
    ],
    benefits: [
      'International-grade cleanliness for corporate stakeholders',
      'Scalable workforce for growing multi-floor offices',
      '24/7 rapid response for urgent corporate events',
    ],
    recommendedFrequency: 'Ongoing Monthly / Annual Contract',
  },
  {
    id: 'cl-pest-control',
    slug: 'pest-control',
    title: 'Pest Control Services',
    category: 'property-care',
    shortDescription: 'Targeted residential and commercial pest management for a safer property.',
    description:
      'Effective, odor-controlled pest control treatments protecting homes, kitchens, BnBs, playschools, and warehouses from cockroaches, ants, termites, and rodents.',
    image: BUSINESS_CONFIG.media.industrial,
    whatsIncluded: [
      'Pre-treatment site inspection and perimeter assessment',
      'Gel baiting and crack-and-crevice kitchen care',
      'Common area and drainage perimeter barrier treatment',
      'Follow-up guidance for long-term prevention',
    ],
    benefits: [
      'Family- and workplace-conscious application methods',
      'Protects hygiene standards in kitchens and storage areas',
      'Conveniently bundled with deep cleaning visits',
    ],
    recommendedFrequency: 'Quarterly or Semi-Annually',
  },
  {
    id: 'cl-tank-cleaning',
    slug: 'tank-cleaning',
    title: 'Overhead & Sump Tank Cleaning',
    category: 'property-care',
    shortDescription: 'Hygienic dewatering, sludge removal, high-pressure scrubbing, and sanitization.',
    description:
      'Clean water storage is essential for healthier living. Our crew safely drains, pressure-washes, removes sediment, and disinfects residential and apartment water tanks.',
    image: BUSINESS_CONFIG.media.industrial,
    whatsIncluded: [
      'Complete dewatering and bottom sludge extraction',
      'High-pressure wall and ceiling scrubbing',
      'Anti-bacterial food-grade tank sanitization',
      'Final rinse and lid area tidy-up',
    ],
    benefits: [
      'Removes algae, silt, and biofilm buildup',
      'Cleaner, safer water for households and apartments',
      'Fast completion to minimize water supply downtime',
    ],
    recommendedFrequency: 'Every 6 Months',
  },
  {
    id: 'cl-car-wash',
    slug: 'car-water-wash-and-detailing',
    title: 'Car Water Wash & Detailing',
    category: 'property-care',
    shortDescription: 'Doorstep exterior foam wash, interior vacuuming, and trim detailing.',
    description:
      'Convenient vehicle care brought right to your residence, villa, or apartment parking bay—delivering spotless exterior shine and refreshed cabin interiors.',
    image: BUSINESS_CONFIG.media.carDetailing,
    whatsIncluded: [
      'Exterior high-pressure rinse and pH-neutral foam wash',
      'Alloy wheel, tire, and wheel-arch cleaning',
      'Interior cabin vacuuming and floor mat wash',
      'Dashboard, console, and glass streak-free detailing',
    ],
    benefits: [
      'Zero queue waiting—performed at your property',
      'Paint-safe microfiber drying towels',
      'Available as one-time detailing or regular care',
    ],
    recommendedFrequency: 'Weekly or Bi-Weekly',
  },
];

export const SITE_TYPES = [
  'Residential House',
  'Apartment / Villa',
  'BnB / Service Apartment',
  'Playschool / Educational Center',
  'Commercial Office',
  'Hall / Event Venue',
  'Industrial / Warehouse / Factory',
  'Post-Construction / Newly Renovated Site',
] as const;

export const BOOKING_TYPES = [
  'One-Time Service',
  'Daily Service',
  'Weekly Service',
  'Monthly Service',
  'Long-Term Contract',
] as const;

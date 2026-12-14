export interface ServiceAreaLocation {
  id: string;
  name: string;
  zone: string;
  city: string;
  pinCodes: string[];
  lat: number;
  lng: number;
  responseWindow: string;
  highlights: string[];
  isHeadquarters?: boolean;
}

export const SERVICE_AREAS: ServiceAreaLocation[] = [
  {
    id: 'nallampalayam-hq',
    name: 'Nallampalayam & Kavundampalayam (Head Office)',
    zone: 'North-Central Coimbatore',
    city: 'Coimbatore',
    pinCodes: ['641006', '641030'],
    lat: 11.0454,
    lng: 76.9442,
    responseWindow: 'Rapid Local Dispatch (24/7 Hub)',
    highlights: ['Headquarters at 14 Ramasamy Street', 'All Cleaning & Manpower Services', '24/7 Emergency Support'],
    isHeadquarters: true,
  },
  {
    id: 'rs-puram',
    name: 'RS Puram & Race Course',
    zone: 'Central Coimbatore',
    city: 'Coimbatore',
    pinCodes: ['641002', '641018'],
    lat: 11.0086,
    lng: 76.9504,
    responseWindow: 'Same-Day / Scheduled 24/7',
    highlights: ['Villa & Apartment Deep Cleaning', 'Airbnb Turnaround', 'Office & Reception Staff'],
  },
  {
    id: 'saibaba-colony',
    name: 'Saibaba Colony & Thudiyalur',
    zone: 'North Coimbatore',
    city: 'Coimbatore',
    pinCodes: ['641011', '641034'],
    lat: 11.0285,
    lng: 76.9412,
    responseWindow: 'Rapid Dispatch (Under 60 mins for urgent calls)',
    highlights: ['Residential Housekeeping', 'Tank Cleaning & Pest Control', 'Playschool & Hall Cleaning'],
  },
  {
    id: 'gandhipuram',
    name: 'Gandhipuram & Cross Cut Road',
    zone: 'Commercial Core',
    city: 'Coimbatore',
    pinCodes: ['641012', '641009'],
    lat: 11.0168,
    lng: 76.9674,
    responseWindow: 'Day & Overnight Commercial Shifts',
    highlights: ['Showroom & Glass Cleaning', 'Office Boys & Security Staff', 'Corporate Cleaning'],
  },
  {
    id: 'peelamedu',
    name: 'Peelamedu & Avinashi Road',
    zone: 'East Business Corridor',
    city: 'Coimbatore',
    pinCodes: ['641004', '641014'],
    lat: 11.0282,
    lng: 77.0125,
    responseWindow: 'Scheduled & Rotational Shifts',
    highlights: ['Corporate Facility Management', 'Post-Construction Cleaning', 'Hospitality Housekeeping'],
  },
  {
    id: 'saravanampatti',
    name: 'Saravanampatti & IT Corridor',
    zone: 'Tech & Industrial North-East',
    city: 'Coimbatore',
    pinCodes: ['641035'],
    lat: 11.0764,
    lng: 77.0021,
    responseWindow: 'Daily & Long-Term Contracts',
    highlights: ['IT Park & Office Cleaning', 'Skilled & Unskilled Manpower', 'Property Management'],
  },
  {
    id: 'singanallur',
    name: 'Singanallur & Trichy Road',
    zone: 'Industrial & Residential South-East',
    city: 'Coimbatore',
    pinCodes: ['641005', '641015'],
    lat: 10.9997,
    lng: 77.0283,
    responseWindow: '24/7 Shift Coverage',
    highlights: ['Industrial & Factory Workers', 'Warehouse & Loading Staff', 'Floor Polishing'],
  },
  {
    id: 'vadavalli',
    name: 'Vadavalli & Marudhamalai Road',
    zone: 'West Residential Belt',
    city: 'Coimbatore',
    pinCodes: ['641041', '641046'],
    lat: 11.0226,
    lng: 76.9016,
    responseWindow: 'Scheduled Home & Villa Visits',
    highlights: ['Move-In / Move-Out Cleaning', 'Car Water Wash & Detailing', 'Gated Community Care'],
  },
  {
    id: 'tiruppur-corridor',
    name: 'Tiruppur, Pollachi & Mettupalayam Corridors',
    zone: 'Extended Regional Contracts',
    city: 'Coimbatore Region',
    pinCodes: ['641601', '642001', '641301'],
    lat: 11.1085,
    lng: 77.3411,
    responseWindow: 'Dedicated Contract & Bulk Deployment',
    highlights: ['Factory & Warehouse Manpower', 'Industrial Deep Cleaning', 'Long-Term Facility Contracts'],
  },
];

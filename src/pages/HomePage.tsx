import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Layers,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  SAMPLE_TESTIMONIALS,
  TRUST_INDICATORS,
  buildWhatsAppUrl,
} from '../config/business';
import { CLEANING_SERVICES, MANPOWER_SERVICES } from '../data/services';
import { SERVICE_AREAS } from '../data/locations';
import { FAQ_ITEMS } from '../data/faqs';
import { SmartImage } from '../components/SmartImage';
import { SeoHead } from '../components/SeoHead';

const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Trained Professionals',
    detail: 'Vetted, uniformed staff instructed in surface-safe cleaning methods, equipment care, and workplace etiquette.',
  },
  {
    number: '02',
    title: 'Reliable Workforce',
    detail: 'Punctual shift deployment with backup staff coordination so your home, office, or plant runs uninterrupted.',
  },
  {
    number: '03',
    title: 'Flexible Scheduling',
    detail: '24/7 day and night service windows—from urgent Airbnb turnovers to multi-year industrial contracts.',
  },
  {
    number: '04',
    title: 'Quality Service',
    detail: 'Room-by-room checklists, eco-conscious cleaning formulations, and attention to fixtures, corners, and stone.',
  },
  {
    number: '05',
    title: 'Cost-Effective Solutions',
    detail: 'Transparent, requirement-based quotations for single bookings, monthly retainers, and custom site packages.',
  },
  {
    number: '06',
    title: 'Professional Supervision',
    detail: 'Dedicated site supervisors and periodic inspection reporting for multi-staff commercial and apartment contracts.',
  },
  {
    number: '07',
    title: 'Responsive Customer Support',
    detail: 'Direct 24/7 coordination via phone and WhatsApp for quick rescheduling, urgent requests, and feedback.',
  },
];

const FEATURED_PROJECTS = [
  {
    title: 'Executive Corporate Lobby & Office Care',
    category: 'Corporate Cleaning · Office Staff',
    image: BUSINESS_CONFIG.media.hero,
    summary: 'Daily reception, travertine floor maintenance, and workstation sanitization for multi-floor offices.',
  },
  {
    title: 'Managed Residential & Villa Housekeeping',
    category: 'Home & Deep Cleaning · Property Care',
    image: BUSINESS_CONFIG.media.residential,
    summary: 'Detailed kitchen degreasing, bathroom descaling, and living space care for private residences.',
  },
  {
    title: 'Industrial & Warehouse Workforce Deployment',
    category: 'Industrial Manpower · Mechanized Scrubbing',
    image: BUSINESS_CONFIG.media.industrial,
    summary: 'Trained shop-floor helpers, loading teams, and commercial floor scrubbers supporting 24/7 logistics.',
  },
  {
    title: 'Serviced Apartment & BnB Guest Turnaround',
    category: 'Airbnb Cleaning · Hotel-Style Presentation',
    image: BUSINESS_CONFIG.media.airbnb,
    summary: 'Rapid check-out to check-in resets, crisp linen staging, and hospitality-grade room presentation.',
  },
];

export function HomePage() {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');
  const [areaFilter, setAreaFilter] = useState('');

  const filteredAreas = SERVICE_AREAS.filter((area) => {
    const q = areaFilter.trim().toLowerCase();
    if (!q) return true;
    return (
      area.name.toLowerCase().includes(q) ||
      area.zone.toLowerCase().includes(q) ||
      area.pinCodes.some((p) => p.includes(q))
    );
  });

  const whatsappGeneral = buildWhatsAppUrl(
    'Hello 24/7 Cleaning & Property Care, I would like to book a service or request a quotation.'
  );

  return (
    <div>
      <SeoHead
        title="24/7 Cleaning & Property Care | Manpower & Cleaning Services"
        description="Delivering reliable manpower, professional cleaning, Airbnb turnaround, and customized property care solutions in Coimbatore."
      />

      {/* 1. Full-Width Luxury Hero */}
      <section className="relative bg-[#111111] text-[#F5F2EC] overflow-hidden">
        <div className="absolute inset-0">
          <SmartImage
            src={BUSINESS_CONFIG.media.hero}
            alt="Uniformed facility care professionals maintaining a luxury corporate marble lobby"
            className="w-full h-full object-cover opacity-55"
            fallbackTitle="24/7 Cleaning & Property Care"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/95 via-[#111111]/80 to-[#111111]/40" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#D4AF63]">
              24/7 Cleaning &amp; Manpower Consultancy · Coimbatore
            </p>
            <h1
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.08] text-white"
              style={{ textWrap: 'balance' }}
            >
              Professional Manpower &amp; Cleaning Solutions You Can Trust.
            </h1>
            <p className="text-base sm:text-lg text-[#D6D1C7] leading-relaxed max-w-2xl">
              Delivering reliable manpower, professional cleaning, and customized workforce solutions for homes, offices, industries, and businesses.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#B89347] hover:bg-[#C9A456] text-[#111111] font-semibold text-sm rounded-md transition-colors whitespace-nowrap"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Book a Service</span>
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/25 font-medium text-sm rounded-md transition-colors whitespace-nowrap"
              >
                <span>Explore Our Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappGeneral}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 bg-[#1B6B46] hover:bg-[#16593A] text-white font-medium text-sm rounded-md transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Editable Trust Indicators Row */}
      <section className="bg-white border-b border-[#E7E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-[#EFECE6]">
            {TRUST_INDICATORS.map((item, idx) => (
              <div
                key={item.id}
                className={`${idx > 0 ? 'sm:pl-6' : ''} pt-4 sm:pt-0 space-y-1`}
              >
                <p className="font-display text-2xl font-semibold text-[#141413] tabular-nums">
                  {item.value}
                </p>
                <p className="text-xs font-semibold text-[#8E6D28] uppercase tracking-wide">
                  {item.label}
                </p>
                <p className="text-xs text-[#57534E] leading-relaxed">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Services Showcase (Asymmetric Bento Architecture) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6D28]">
              Our Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#141413] tracking-tight">
              Integrated Workforce, Cleaning &amp; Property Care
            </h2>
          </div>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#141413] hover:text-[#8E6D28] transition-colors whitespace-nowrap"
          >
            <span>View Complete Service Directory</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Featured Card 1: Manpower Consultancy (2 cols wide on lg) */}
          <article className="lg:col-span-2 bg-white border border-[#E7E2D8] rounded-xl overflow-hidden grid grid-cols-1 md:grid-cols-2 items-stretch">
            <div className="min-h-[260px] lg:h-full">
              <SmartImage
                src={BUSINESS_CONFIG.media.manpower}
                alt="Trained facility supervisor and corporate support team"
                className="w-full h-full object-cover"
                fallbackTitle="Manpower Supply Services"
              />
            </div>
            <div className="p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs text-[#57534E]">
                  <Users className="w-4 h-4 text-[#8E6D28]" />
                  <span>01 · Workforce Division</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413]">
                  Manpower Supply Services
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Skilled &amp; unskilled manpower, office staff, receptionists, housekeeping attendants, security personnel, warehouse &amp; factory crews, supervisors, and event staff—available daily, weekly, monthly, or on long-term contracts.
                </p>
                <p className="text-xs text-[#57534E] pt-1">
                  {MANPOWER_SERVICES.length} Specialized Roles · Flexible Shift Staffing
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-[#F0ECE3]">
                <Link
                  to="/manpower-services"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#141413] text-[#FAF8F4] text-xs font-semibold rounded-md hover:bg-[#292724] transition-colors"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/book?category=Manpower%20Services"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-[#D8D1C4] text-[#141413] text-xs font-semibold rounded-md hover:border-[#9A742B] transition-colors"
                >
                  <span>Request Staff</span>
                </Link>
              </div>
            </div>
          </article>

          {/* Card 2: Residential & Deep Cleaning */}
          <article className="bg-white border border-[#E7E2D8] rounded-xl overflow-hidden flex flex-col">
            <div className="h-52">
              <SmartImage
                src={BUSINESS_CONFIG.media.residential}
                alt="Home and residential deep cleaning specialist"
                className="w-full h-full object-cover"
                fallbackTitle="Deep Cleaning Services"
              />
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-[#57534E]">
                  <Sparkles className="w-4 h-4 text-[#8E6D28]" />
                  <span>02 · Residential &amp; Commercial</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#141413]">
                  Deep &amp; Home Cleaning
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Comprehensive cleaning for houses, apartments, villas, playschools, halls, kitchens, bathrooms, sofas, carpets, and post-construction handovers.
                </p>
              </div>
              <Link
                to="/cleaning-services"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#141413] hover:text-[#8E6D28] transition-colors pt-3 border-t border-[#F0ECE3]"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* Card 3: Airbnb & Hospitality Turnaround */}
          <article className="bg-white border border-[#E7E2D8] rounded-xl overflow-hidden flex flex-col">
            <div className="h-52">
              <SmartImage
                src={BUSINESS_CONFIG.media.airbnb}
                alt="Serviced apartment and Airbnb turnaround housekeeping"
                className="w-full h-full object-cover"
                fallbackTitle="Airbnb & BnB Cleaning"
              />
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-[#57534E]">
                  <Clock className="w-4 h-4 text-[#8E6D28]" />
                  <span>03 · Hospitality Turnaround</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#141413]">
                  Airbnb &amp; BnB Care
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Fast guest turnaround, crisp fresh linens, hotel-style presentation, and spotless readiness built for busy hosts.
                </p>
              </div>
              <Link
                to="/cleaning-services#cl-airbnb"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#141413] hover:text-[#8E6D28] transition-colors pt-3 border-t border-[#F0ECE3]"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* Card 4: Complete Property Management */}
          <article className="bg-white border border-[#E7E2D8] rounded-xl overflow-hidden flex flex-col">
            <div className="h-52">
              <SmartImage
                src={BUSINESS_CONFIG.media.postConstruction}
                alt="Property maintenance and post-renovation marble care"
                className="w-full h-full object-cover"
                fallbackTitle="Property Management"
              />
            </div>
            <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs text-[#57534E]">
                  <Building2 className="w-4 h-4 text-[#8E6D28]" />
                  <span>04 · End-to-End Stewardship</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#141413]">
                  Property Management
                </h3>
                <p className="text-sm text-[#57534E] leading-relaxed">
                  Common area management, security coordination, waste handling, minor repairs &amp; upkeep, tenant support, and periodic inspection reports.
                </p>
              </div>
              <Link
                to="/about#property-management"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#141413] hover:text-[#8E6D28] transition-colors pt-3 border-t border-[#F0ECE3]"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </article>

          {/* Card 5: Specialized Care Add-Ons */}
          <article className="bg-[#141413] text-[#F5F2EC] border border-[#2A2824] rounded-xl p-7 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs text-[#D4AF63]">
                <Layers className="w-4 h-4" />
                <span>05 · Specialized Care</span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-white">
                Pest Control, Tank &amp; Car Detailing
              </h3>
              <p className="text-sm text-[#A8A29E] leading-relaxed">
                Complement your cleaning plan with overhead &amp; sump water tank sanitization, targeted pest control, and doorstep car water wash &amp; detailing.
              </p>
              <ul className="space-y-2 pt-2 text-xs text-[#D6D1C7]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF63]" />
                  <span>{CLEANING_SERVICES.length} Cleaning &amp; Care Specialties</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF63]" />
                  <span>Move-In / Move-Out &amp; Post-Renovation</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF63]" />
                  <span>24/7 Day &amp; Night Commercial Support</span>
                </li>
              </ul>
            </div>
            <Link
              to="/cleaning-services"
              className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-[#B89347] hover:bg-[#C9A456] text-[#111111] text-xs font-semibold rounded-md transition-colors"
            >
              <span>Explore Cleaning Services</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </article>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="bg-white border-y border-[#E7E2D8] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 space-y-4 lg:sticky lg:top-28">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6D28]">
                Why Choose Us
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413] tracking-tight">
                Your Property. Our Priority.
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                We combine disciplined workforce coordination with hotel-grade cleaning methods so residential owners, commercial managers, and industrial leaders work with one dependable partner.
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#141413] border-b border-[#9A742B] pb-0.5 hover:text-[#8E6D28]"
                >
                  <span>Read About Our Standards</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <div
                  key={item.number}
                  className="p-6 rounded-xl bg-[#FAF8F4] border border-[#E7E2D8] space-y-2.5"
                >
                  <p className="font-mono text-xs text-[#8E6D28] font-medium tabular-nums">
                    {item.number}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-[#141413]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#57534E] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. How It Works */}
      <section className="bg-[#141413] text-[#F5F2EC] py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF63]">
                How It Works
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                Four Straightforward Steps to Deployment
              </h2>
            </div>
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF63] hover:text-white transition-colors"
            >
              <span>Full Process Overview</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Choose Your Required Service',
                desc: 'Select from specialized manpower roles, residential deep cleaning, commercial care, or property management.',
              },
              {
                step: '02',
                title: 'Submit Your Booking Enquiry',
                desc: 'Share property details, worker count, preferred date, and address via our booking form or WhatsApp.',
              },
              {
                step: '03',
                title: 'Receive Team Confirmation',
                desc: 'Our coordinator reviews site scope, prepares your quotation, and confirms your slot directly.',
              },
              {
                step: '04',
                title: 'Professional Service On-Site',
                desc: 'Uniformed, supervised professionals arrive on schedule and execute the agreed checklist.',
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-6 rounded-xl bg-[#1C1B18] border border-[#2E2B25] space-y-3"
              >
                <span className="font-mono text-sm text-[#D4AF63] tabular-nums">{item.step}</span>
                <h3 className="font-display text-xl font-semibold text-white">{item.title}</h3>
                <p className="text-sm text-[#A8A29E] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Featured Projects Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-2xl space-y-3 mb-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6D28]">
            Featured Work Environments
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413]">
            Clean Spaces &amp; Disciplined Teams in Action
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {FEATURED_PROJECTS.map((proj) => (
            <article
              key={proj.title}
              className="group bg-white border border-[#E7E2D8] rounded-xl overflow-hidden"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <SmartImage
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  fallbackTitle={proj.title}
                />
              </div>
              <div className="p-6 space-y-2">
                <p className="text-xs font-medium text-[#8E6D28]">{proj.category}</p>
                <h3 className="font-display text-2xl font-semibold text-[#141413]">{proj.title}</h3>
                <p className="text-sm text-[#57534E] leading-relaxed">{proj.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Customer Testimonials (Clearly Identified Sample Content) */}
      <section className="bg-white border-y border-[#E7E2D8] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6D28]">
                Client Feedback Preview
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413]">
                Customer Testimonials
              </h2>
            </div>
            <p className="text-xs text-[#57534E] max-w-md">
              Illustrative sample reviews shown below for layout preview until verified client testimonials are published.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SAMPLE_TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="p-6 rounded-xl bg-[#FAF8F4] border border-[#E7E2D8] flex flex-col justify-between space-y-5"
              >
                <p className="text-sm text-[#292724] leading-relaxed">“{t.quote}”</p>
                <footer className="pt-4 border-t border-[#E7E2D8] space-y-0.5">
                  <p className="text-sm font-semibold text-[#141413]">{t.clientName}</p>
                  <p className="text-xs text-[#57534E]">
                    {t.role} · {t.propertyType} · {t.city}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Service Areas Preview */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6D28]">
              Service Coverage
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413]">
              Coimbatore &amp; Surrounding Corridors
            </h2>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Headquartered at {BUSINESS_CONFIG.address.street}, {BUSINESS_CONFIG.address.city} – {BUSINESS_CONFIG.address.pinCode}, our rapid dispatch teams serve residential, commercial, and industrial neighborhoods across the region.
            </p>
            <div className="relative">
              <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={areaFilter}
                onChange={(e) => setAreaFilter(e.target.value)}
                placeholder="Search locality or PIN code (e.g. 641006)..."
                aria-label="Search service areas"
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#D8D1C4] rounded-md text-sm text-[#141413] placeholder-[#78716C] focus:outline-none focus:border-[#9A742B]"
              />
            </div>
            <Link
              to="/service-areas"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#141413] text-[#FAF8F4] text-xs font-semibold rounded-md hover:bg-[#292724] transition-colors"
            >
              <MapPin className="w-4 h-4 text-[#D4AF63]" />
              <span>Explore Interactive Coverage Map</span>
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredAreas.slice(0, 6).map((area) => (
              <div
                key={area.id}
                className="p-5 bg-white border border-[#E7E2D8] rounded-xl space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-sans text-sm font-semibold text-[#141413]">{area.name}</h3>
                </div>
                <p className="text-xs text-[#8E6D28] font-medium">
                  {area.zone} · PIN {area.pinCodes.join(', ')}
                </p>
                <p className="text-xs text-[#57534E]">{area.responseWindow}</p>
              </div>
            ))}
            {filteredAreas.length === 0 && (
              <div className="sm:col-span-2 p-6 bg-white border border-[#E7E2D8] rounded-xl text-sm text-[#57534E]">
                No listed zone matched “{areaFilter}”.{' '}
                <Link to="/book" className="text-[#8E6D28] font-semibold underline">
                  Request custom location coverage
                </Link>
                .
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 9. FAQ Preview */}
      <section className="bg-white border-t border-[#E7E2D8] py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6D28]">
                Common Questions
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413]">
                Frequently Asked Questions
              </h2>
            </div>
            <Link
              to="/faq"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#141413] border border-[#D8D1C4] px-4 py-2 rounded-md hover:border-[#9A742B] transition-colors whitespace-nowrap"
            >
              <span>View All FAQs</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#E7E2D8] border-y border-[#E7E2D8]">
            {FAQ_ITEMS.slice(0, 5).map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-5">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-sans text-base font-semibold text-[#141413]">
                      {faq.question}
                    </span>
                    <span className="text-lg font-mono text-[#8E6D28] shrink-0">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-sm text-[#57534E] leading-relaxed pr-8">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Final Call To Action */}
      <section className="bg-[#111111] text-[#F5F2EC] py-16 lg:py-20 border-t border-[#262420]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#D4AF63]">
            <ShieldCheck className="w-4 h-4" />
            <span>24/7 Dispatch &amp; Quotation Desk</span>
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-white"
            style={{ textWrap: 'balance' }}
          >
            Need Professional Manpower or Cleaning Services?
          </h2>
          <p className="text-sm sm:text-base text-[#A8A29E] max-w-2xl mx-auto">
            Book a single visit, arrange Airbnb guest turnarounds, or request a tailored workforce quotation for your facility.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/book"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#B89347] hover:bg-[#C9A456] text-[#111111] text-sm font-semibold rounded-md transition-colors"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>Book Now</span>
            </Link>
            <a
              href={BUSINESS_CONFIG.primaryTelHref}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white border border-white/25 text-sm font-medium rounded-md transition-colors"
            >
              <Phone className="w-4 h-4 text-[#D4AF63]" />
              <span>Call Now</span>
            </a>
            <a
              href={whatsappGeneral}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1B6B46] hover:bg-[#16593A] text-white text-sm font-medium rounded-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Now</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

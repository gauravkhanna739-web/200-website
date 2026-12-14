import { Link } from 'react-router-dom';
import { CalendarCheck, CheckCircle2, ShieldCheck } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { SeoHead } from '../components/SeoHead';

const PROPERTY_MANAGEMENT_PILLARS = [
  'Regular Cleaning & Maintenance',
  'Common Area Management',
  'Security Coordination',
  'Waste Management',
  'Minor Repairs & Upkeep',
  'Tenant Support',
  'Periodic Inspection Reports',
];

export function AboutPage() {
  return (
    <div>
      <SeoHead
        title="About Us | 24/7 Cleaning & Property Care"
        description="Learn about 24/7 Cleaning & Property Care — our mission, trained workforce, safety standards, and integrated property management approach in Coimbatore."
      />

      <section className="bg-[#141413] text-[#F5F2EC] border-b border-[#262420]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-4">
          <div className="[&_a]:text-[#A8A29E] [&_a:hover]:text-white [&_span]:text-[#F5F2EC]">
            <Breadcrumbs items={[{ label: 'About Us' }]} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF63]">
            {BUSINESS_CONFIG.tagline}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white max-w-3xl">
            Dedicated to Cleaner Spaces, Safer Facilities &amp; Dependable Manpower
          </h1>
        </div>
      </section>

      {/* Introduction & Story */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6D28]">
              Company Introduction &amp; Story
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413]">
              Built on One Simple Promise: Complete Property Care, Hassle-Free.
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Operating from {BUSINESS_CONFIG.address.street}, Nallampalayam, Coimbatore, {BUSINESS_CONFIG.brandName} ({BUSINESS_CONFIG.divisionName}) brings together disciplined manpower supply, residential and commercial deep cleaning, and full-cycle property management under one accountable roof.
            </p>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              Whether a homeowner needs meticulous post-renovation detailing, an Airbnb host requires rapid hotel-style turnaround between guests, or an industrial facility needs multi-shift helpers and floor care, we deploy trained teams round the clock—day and night.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E7E2D8]">
              <SmartImage
                src={BUSINESS_CONFIG.media.manpower}
                alt="24/7 Cleaning and Property Care supervisory and support staff"
                className="w-full h-full object-cover"
                fallbackTitle="Our Professional Team"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="bg-white border-y border-[#E7E2D8] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-7 rounded-xl bg-[#FAF8F4] border border-[#E7E2D8] space-y-3">
            <p className="font-mono text-xs text-[#8E6D28]">01 · MISSION</p>
            <h3 className="font-display text-2xl font-semibold text-[#141413]">Our Mission</h3>
            <p className="text-sm text-[#57534E] leading-relaxed">
              To deliver reliable, punctual manpower and eco-conscious cleaning services 24/7—maintaining and enhancing the hygiene, safety, and long-term value of every property we serve.
            </p>
          </div>
          <div className="p-7 rounded-xl bg-[#FAF8F4] border border-[#E7E2D8] space-y-3">
            <p className="font-mono text-xs text-[#8E6D28]">02 · VISION</p>
            <h3 className="font-display text-2xl font-semibold text-[#141413]">Our Vision</h3>
            <p className="text-sm text-[#57534E] leading-relaxed">
              To be South India&apos;s most trusted single-window partner for residential care, hospitality turnaround, corporate facility management, and industrial workforce solutions.
            </p>
          </div>
          <div className="p-7 rounded-xl bg-[#FAF8F4] border border-[#E7E2D8] space-y-3">
            <p className="font-mono text-xs text-[#8E6D28]">03 · VALUES</p>
            <h3 className="font-display text-2xl font-semibold text-[#141413]">Core Values</h3>
            <p className="text-sm text-[#57534E] leading-relaxed">
              Integrity on every site, transparent communication before and after dispatch, safety-first training for our personnel, and genuine pride in spotless execution.
            </p>
          </div>
        </div>
      </section>

      {/* Property Management & Quality Standards */}
      <section id="property-management" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6D28]">
              Property Management &amp; Quality
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#141413]">
              Let Us Manage Your Property, While You Focus on What Matters
            </h2>
            <p className="text-sm text-[#57534E] leading-relaxed">
              For apartment associations, villa owners, commercial buildings, and remote landlords, our Property Management division provides end-to-end stewardship:
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {PROPERTY_MANAGEMENT_PILLARS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 p-3.5 bg-white border border-[#E7E2D8] rounded-lg text-sm font-medium text-[#141413]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#8E6D28] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 space-y-6 bg-[#141413] text-[#F5F2EC] p-8 rounded-xl border border-[#2A2824]">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#D4AF63]">
              <ShieldCheck className="w-4 h-4" />
              <span>Service Quality &amp; Safety Standards</span>
            </div>
            <div className="space-y-4 text-sm text-[#D6D1C7] leading-relaxed">
              <div>
                <h3 className="font-display text-xl font-semibold text-white mb-1">
                  Background-Checked &amp; Uniformed Staff
                </h3>
                <p>
                  Every team member undergoes identity verification, hygiene orientation, and role-specific briefing prior to entering residential or corporate premises.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-white mb-1">
                  Surface-Safe &amp; Eco-Conscious Agents
                </h3>
                <p>
                  We use appropriate solutions for natural marble, hardwood, modular kitchens, playschool playmats, and industrial epoxy flooring.
                </p>
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-white mb-1">
                  Supervised Inspection &amp; 24/7 Support
                </h3>
                <p>
                  Multi-person jobs include checklist walkthroughs and periodic inspection reports, backed by 24/7 coordination support.
                </p>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#B89347] hover:bg-[#C9A456] text-[#111111] text-xs font-semibold rounded-md transition-colors"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>Request a Property Care Consultation</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

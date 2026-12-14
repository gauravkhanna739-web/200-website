import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Check, FileText, MessageCircle, Search } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import { CLEANING_SERVICES } from '../data/services';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { SeoHead } from '../components/SeoHead';

export function CleaningServicesPage() {
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'cleaning' | 'property-care'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = CLEANING_SERVICES.filter((srv) => {
    const matchesCat = categoryFilter === 'all' || srv.category === categoryFilter;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      srv.title.toLowerCase().includes(q) ||
      srv.description.toLowerCase().includes(q) ||
      srv.whatsIncluded.some((item) => item.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  return (
    <div>
      <SeoHead
        title="Cleaning & Property Care Services | 24/7 Cleaning & Property Care"
        description="Home deep cleaning, office & corporate cleaning, Airbnb turnaround, post-construction cleaning, sofa & carpet care, pest control, tank cleaning & car wash."
      />

      {/* Page Header */}
      <section className="bg-[#141413] text-[#F5F2EC] border-b border-[#262420]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-6">
          <div className="[&_a]:text-[#A8A29E] [&_a:hover]:text-white [&_span]:text-[#F5F2EC]">
            <Breadcrumbs items={[{ label: 'Services', to: '/services' }, { label: 'Cleaning Services' }]} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF63]">
                Cleaner · Safer · Better · 24/7 Service
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight">
                Residential, Commercial &amp; Specialized Cleaning Services
              </h1>
              <p className="text-sm sm:text-base text-[#D6D1C7] leading-relaxed max-w-2xl">
                Detailed deep cleaning for homes, apartments, villas, BnB service apartments, playschools, halls, offices, and industrial facilities—plus pest control, tank cleaning, and doorstep car detailing.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#2F2D28]">
                <SmartImage
                  src={BUSINESS_CONFIG.media.residential}
                  alt="Residential deep cleaning and marble kitchen care"
                  className="w-full h-full object-cover"
                  fallbackTitle="Cleaning Services"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="bg-white border-b border-[#E7E2D8] sticky top-16 lg:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: `All Cleaning (${CLEANING_SERVICES.length})` },
              { id: 'cleaning', label: 'Core & Deep Cleaning' },
              { id: 'property-care', label: 'Pest, Tank & Car Care' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id as 'all' | 'cleaning' | 'property-care')}
                className={`px-3.5 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  categoryFilter === tab.id
                    ? 'bg-[#141413] text-[#FAF8F4]'
                    : 'bg-[#FAF8F4] text-[#57534E] hover:text-[#141413]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cleaning services..."
              aria-label="Search cleaning services"
              className="w-full pl-9 pr-3 py-2 bg-[#FAF8F4] border border-[#D8D1C4] rounded-md text-xs text-[#141413] placeholder-[#78716C] focus:outline-none focus:border-[#9A742B]"
            />
          </div>
        </div>
      </section>

      {/* Cleaning Catalog */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        {filtered.map((service, index) => {
          const waUrl = buildWhatsAppUrl(
            `Hello 24/7 Cleaning & Property Care, I would like a quote for ${service.title}.`
          );
          const categoryName =
            service.category === 'property-care'
              ? 'Property Care & Add-ons'
              : 'Cleaning Services';
          const bookUrl = `/book?category=${encodeURIComponent(categoryName)}&service=${encodeURIComponent(service.title)}`;

          return (
            <article
              key={service.id}
              id={service.id}
              className="bg-white border border-[#E7E2D8] rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div className="lg:col-span-4 min-h-[240px]">
                <SmartImage
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover"
                  fallbackTitle={service.title}
                />
              </div>

              <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs text-[#8E6D28] tabular-nums">
                      {String(index + 1).padStart(2, '0')} · {categoryName}
                    </span>
                    <span className="text-xs text-[#57534E]">
                      Recommended: {service.recommendedFrequency}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413]">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#57534E] leading-relaxed">{service.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div>
                      <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#141413] mb-2">
                        What&apos;s Included
                      </h3>
                      <ul className="space-y-1.5">
                        {service.whatsIncluded.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#57534E]">
                            <Check className="w-4 h-4 text-[#8E6D28] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#141413] mb-2">
                        Key Benefits
                      </h3>
                      <ul className="space-y-1.5">
                        {service.benefits.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-[#57534E]">
                            <Check className="w-4 h-4 text-[#1B6B46] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#F0ECE3] flex flex-wrap items-center gap-3">
                  <Link
                    to={bookUrl}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#141413] hover:bg-[#292724] text-[#FAF8F4] text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
                  >
                    <CalendarCheck className="w-3.5 h-3.5 text-[#D4AF63]" />
                    <span>Book Now</span>
                  </Link>
                  <Link
                    to={bookUrl}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#D8D1C4] hover:border-[#9A742B] text-[#141413] text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#8E6D28]" />
                    <span>Get a Quote</span>
                  </Link>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1B6B46] hover:bg-[#16593A] text-white text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>
            </article>
          );
        })}

        {filtered.length === 0 && (
          <div className="p-10 bg-white border border-[#E7E2D8] rounded-xl text-center space-y-3">
            <p className="text-sm text-[#57534E]">No cleaning services matched your search.</p>
            <button
              type="button"
              onClick={() => {
                setCategoryFilter('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-[#141413] text-white text-xs font-semibold rounded-md cursor-pointer"
            >
              Show All Services
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

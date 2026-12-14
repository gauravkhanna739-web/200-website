import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Check, FileText, MessageCircle, Search } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import { MANPOWER_ENGAGEMENT_OPTIONS, MANPOWER_SERVICES } from '../data/services';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { SeoHead } from '../components/SeoHead';

export function ManpowerServicesPage() {
  const [selectedEngagement, setSelectedEngagement] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = MANPOWER_SERVICES.filter((srv) => {
    const matchesOption =
      selectedEngagement === 'All' || srv.engagementOptions.includes(selectedEngagement);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      srv.title.toLowerCase().includes(q) ||
      srv.description.toLowerCase().includes(q) ||
      srv.suitableIndustries.some((ind) => ind.toLowerCase().includes(q));
    return matchesOption && matchesSearch;
  });

  return (
    <div>
      <SeoHead
        title="Manpower Supply Services | 24/7 Cleaning & Property Care"
        description="Skilled and unskilled manpower supply, office staff, housekeeping, security, industrial, factory, warehouse, and event staff in Coimbatore."
      />

      {/* Page Header */}
      <section className="bg-[#141413] text-[#F5F2EC] border-b border-[#262420]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-6">
          <div className="[&_a]:text-[#A8A29E] [&_a:hover]:text-white [&_span]:text-[#F5F2EC]">
            <Breadcrumbs items={[{ label: 'Services', to: '/services' }, { label: 'Manpower Services' }]} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF63]">
                24/7 Cleaning &amp; Manpower Consultancy Services
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white tracking-tight">
                Reliable Manpower Supply for Offices, Homes &amp; Industry
              </h1>
              <p className="text-sm sm:text-base text-[#D6D1C7] leading-relaxed max-w-2xl">
                From single-role daily helpers to supervised multi-shift industrial, warehouse, security, and corporate support teams—deploy trained personnel with flexible engagement options.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#2F2D28]">
                <SmartImage
                  src={BUSINESS_CONFIG.media.manpower}
                  alt="Disciplined facility supervisor and uniformed manpower staff"
                  className="w-full h-full object-cover"
                  fallbackTitle="Manpower Consultancy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Engagement Options Bar */}
      <section className="bg-white border-b border-[#E7E2D8] sticky top-16 lg:top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedEngagement('All')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                selectedEngagement === 'All'
                  ? 'bg-[#141413] text-[#FAF8F4]'
                  : 'bg-[#FAF8F4] text-[#57534E] hover:text-[#141413]'
              }`}
            >
              All Roles ({MANPOWER_SERVICES.length})
            </button>
            {MANPOWER_ENGAGEMENT_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedEngagement(opt)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selectedEngagement === opt
                    ? 'bg-[#141413] text-[#FAF8F4]'
                    : 'bg-[#FAF8F4] text-[#57534E] hover:text-[#141413]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter roles or industries..."
              aria-label="Filter manpower roles"
              className="w-full pl-9 pr-3 py-2 bg-[#FAF8F4] border border-[#D8D1C4] rounded-md text-xs text-[#141413] placeholder-[#78716C] focus:outline-none focus:border-[#9A742B]"
            />
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        {filteredServices.map((service, index) => {
          const waUrl = buildWhatsAppUrl(
            `Hello 24/7 Cleaning & Property Care, I would like to enquire about ${service.title}.`
          );
          const bookUrl = `/book?category=Manpower%20Services&service=${encodeURIComponent(service.title)}`;
          const quoteUrl = `/book?category=Manpower%20Services&service=${encodeURIComponent(service.title)}&bookingType=Monthly%20Service`;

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
                      {String(index + 1).padStart(2, '0')} · Manpower Supply
                    </span>
                    <span className="text-xs text-[#57534E]">
                      {service.engagementOptions.join(' · ')}
                    </span>
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413]">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#57534E] leading-relaxed">{service.description}</p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div>
                      <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#141413] mb-2">
                        Key Benefits
                      </h3>
                      <ul className="space-y-1.5">
                        {service.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-[#57534E]">
                            <Check className="w-4 h-4 text-[#8E6D28] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#141413] mb-1.5">
                          Suitable Industries
                        </h3>
                        <p className="text-xs sm:text-sm text-[#57534E]">
                          {service.suitableIndustries.join(' · ')}
                        </p>
                      </div>
                      <div>
                        <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#141413] mb-1">
                          Requirements &amp; Options
                        </h3>
                        <p className="text-xs text-[#57534E]">{service.requirementsNote}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#F0ECE3] flex flex-wrap items-center gap-3">
                  <Link
                    to={bookUrl}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#141413] hover:bg-[#292724] text-[#FAF8F4] text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
                  >
                    <CalendarCheck className="w-3.5 h-3.5 text-[#D4AF63]" />
                    <span>Book This Service</span>
                  </Link>
                  <Link
                    to={quoteUrl}
                    className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#D8D1C4] hover:border-[#9A742B] text-[#141413] text-xs font-semibold rounded-md transition-colors whitespace-nowrap"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#8E6D28]" />
                    <span>Request a Quotation</span>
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

        {filteredServices.length === 0 && (
          <div className="p-10 bg-white border border-[#E7E2D8] rounded-xl text-center space-y-3">
            <p className="text-sm text-[#57534E]">
              No manpower categories matched your current filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedEngagement('All');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-[#141413] text-white text-xs font-semibold rounded-md cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

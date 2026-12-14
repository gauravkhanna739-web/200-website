import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Search } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';
import { CLEANING_SERVICES, MANPOWER_SERVICES } from '../data/services';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SmartImage } from '../components/SmartImage';
import { SeoHead } from '../components/SeoHead';

export function ServicesOverviewPage() {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState<'all' | 'manpower' | 'cleaning'>('all');

  const combined = [
    ...MANPOWER_SERVICES.map((s) => ({
      id: s.id,
      title: s.title,
      group: 'Manpower Services',
      image: s.image,
      shortDescription: s.shortDescription,
      detailPath: `/manpower-services#${s.id}`,
      bookPath: `/book?category=Manpower%20Services&service=${encodeURIComponent(s.title)}`,
    })),
    ...CLEANING_SERVICES.map((s) => ({
      id: s.id,
      title: s.title,
      group: s.category === 'property-care' ? 'Property Care & Add-ons' : 'Cleaning Services',
      image: s.image,
      shortDescription: s.shortDescription,
      detailPath: `/cleaning-services#${s.id}`,
      bookPath: `/book?category=${encodeURIComponent(
        s.category === 'property-care' ? 'Property Care & Add-ons' : 'Cleaning Services'
      )}&service=${encodeURIComponent(s.title)}`,
    })),
  ];

  const filtered = combined.filter((item) => {
    const matchesTab =
      tab === 'all' ||
      (tab === 'manpower' && item.group === 'Manpower Services') ||
      (tab === 'cleaning' && item.group !== 'Manpower Services');
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q || item.title.toLowerCase().includes(q) || item.shortDescription.toLowerCase().includes(q);
    return matchesTab && matchesQuery;
  });

  return (
    <div>
      <SeoHead
        title="All Services | 24/7 Cleaning & Property Care"
        description="Search our complete directory of 35 manpower supply, residential deep cleaning, Airbnb turnaround, commercial cleaning, and property care services."
      />

      <section className="bg-[#141413] text-[#F5F2EC] border-b border-[#262420]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-5">
          <div className="[&_a]:text-[#A8A29E] [&_a:hover]:text-white [&_span]:text-[#F5F2EC]">
            <Breadcrumbs items={[{ label: 'All Services' }]} />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
            Complete Service Directory
          </h1>
          <p className="text-sm sm:text-base text-[#D6D1C7] max-w-2xl">
            Browse or search every manpower role, residential deep cleaning option, and commercial property care solution.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: `All (${combined.length})` },
              { id: 'manpower', label: `Manpower (${MANPOWER_SERVICES.length})` },
              { id: 'cleaning', label: `Cleaning & Care (${CLEANING_SERVICES.length})` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as 'all' | 'manpower' | 'cleaning')}
                className={`px-4 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  tab === t.id
                    ? 'bg-[#141413] text-[#FAF8F4]'
                    : 'bg-white border border-[#E7E2D8] text-[#57534E] hover:text-[#141413]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search any service (e.g. Airbnb, Security, Tank)..."
              className="w-full pl-9 pr-3 py-2.5 bg-white border border-[#D8D1C4] rounded-md text-xs text-[#141413] placeholder-[#78716C] focus:outline-none focus:border-[#9A742B]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="group bg-white border border-[#E7E2D8] rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#EFECE6]">
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    fallbackTitle={item.title}
                  />
                </div>
                <div className="p-6 pb-4 space-y-2">
                  <p className="text-xs font-medium text-[#8E6D28]">{item.group}</p>
                  <h2 className="font-display text-2xl font-semibold text-[#141413]">{item.title}</h2>
                  <p className="text-sm text-[#57534E] leading-relaxed">{item.shortDescription}</p>
                </div>
              </div>

              <div className="mx-6 mb-6 pt-4 border-t border-[#F0ECE3] flex flex-wrap items-center justify-between gap-2">
                <Link
                  to={item.detailPath}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] hover:text-[#8E6D28]"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <div className="flex items-center gap-2">
                  <a
                    href={buildWhatsAppUrl(`Hello, I would like to enquire about ${item.title}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-md border border-[#D8D1C4] text-[#1B6B46] hover:border-[#1B6B46]"
                    aria-label={`WhatsApp enquiry for ${item.title}`}
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                  </a>
                  <Link
                    to={item.bookPath}
                    className="px-3 py-1.5 bg-[#141413] text-[#FAF8F4] text-xs font-semibold rounded-md hover:bg-[#292724]"
                  >
                    Book
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

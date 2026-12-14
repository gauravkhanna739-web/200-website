import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck, Check, MapPin, Navigation, Search } from 'lucide-react';
import { buildDirectionsUrl } from '../config/business';
import { SERVICE_AREAS, type ServiceAreaLocation } from '../data/locations';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServiceAreasMap } from '../components/ServiceAreasMap';
import { SeoHead } from '../components/SeoHead';

export function ServiceAreasPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selected, setSelected] = useState<ServiceAreaLocation>(SERVICE_AREAS[0]);

  const filtered = SERVICE_AREAS.filter((area) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      area.name.toLowerCase().includes(q) ||
      area.zone.toLowerCase().includes(q) ||
      area.city.toLowerCase().includes(q) ||
      area.pinCodes.some((p) => p.includes(q)) ||
      area.highlights.some((h) => h.toLowerCase().includes(q))
    );
  });

  return (
    <div>
      <SeoHead
        title="Service Areas & Coverage Map | 24/7 Cleaning & Property Care"
        description="Explore our Coimbatore service areas, local response windows, PIN code coverage, and interactive Google Maps office marker."
      />

      <section className="bg-[#141413] text-[#F5F2EC] border-b border-[#262420]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-4">
          <div className="[&_a]:text-[#A8A29E] [&_a:hover]:text-white [&_span]:text-[#F5F2EC]">
            <Breadcrumbs items={[{ label: 'Service Areas' }]} />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
            Service Areas &amp; Coverage Zones
          </h1>
          <p className="text-sm sm:text-base text-[#D6D1C7] max-w-2xl">
            Operating 24/7 from our Nallampalayam, Coimbatore headquarters to serve residential neighborhoods, IT corridors, and industrial estates.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Search & Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search area, city, or 6-digit PIN code..."
                aria-label="Search service areas"
                className="w-full pl-10 pr-4 py-3 bg-white border border-[#D8D1C4] rounded-lg text-sm text-[#141413] placeholder-[#78716C] focus:outline-none focus:border-[#9A742B]"
              />
            </div>

            <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
              {filtered.map((area) => {
                const isActive = selected.id === area.id;
                return (
                  <button
                    key={area.id}
                    type="button"
                    onClick={() => setSelected(area)}
                    className={`w-full text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#141413] text-[#F5F2EC] border-[#141413]'
                        : 'bg-white text-[#141413] border-[#E7E2D8] hover:border-[#9A742B]'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <h2 className="font-sans text-sm font-semibold">{area.name}</h2>
                      {area.isHeadquarters && (
                        <span className="text-[11px] font-mono text-[#D4AF63] shrink-0">HQ</span>
                      )}
                    </div>
                    <p
                      className={`text-xs mt-1 ${
                        isActive ? 'text-[#D4AF63]' : 'text-[#8E6D28]'
                      }`}
                    >
                      {area.zone} · PIN {area.pinCodes.join(', ')}
                    </p>
                    <p
                      className={`text-xs mt-1.5 ${
                        isActive ? 'text-[#A8A29E]' : 'text-[#57534E]'
                      }`}
                    >
                      {area.responseWindow}
                    </p>
                  </button>
                );
              })}

              {filtered.length === 0 && (
                <div className="p-6 bg-white border border-[#E7E2D8] rounded-xl text-sm text-[#57534E] space-y-2">
                  <p>No listed area matched “{searchQuery}”.</p>
                  <Link to="/book" className="text-xs font-semibold text-[#8E6D28] underline">
                    Submit a custom location enquiry
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 space-y-4">
            <ServiceAreasMap
              locations={SERVICE_AREAS}
              selectedLocation={selected}
              onSelectLocation={setSelected}
            />

            {/* Selected Location Details */}
            <div className="bg-white border border-[#E7E2D8] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E6D28]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{selected.zone}</span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#141413]">
                  {selected.name}
                </h3>
                <ul className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#57534E]">
                  {selected.highlights.map((h) => (
                    <li key={h} className="inline-flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#1B6B46]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap sm:flex-col gap-2.5 shrink-0">
                <Link
                  to={`/book?city=${encodeURIComponent(selected.city)}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#141413] text-[#FAF8F4] text-xs font-semibold rounded-md hover:bg-[#292724] whitespace-nowrap"
                >
                  <CalendarCheck className="w-3.5 h-3.5 text-[#D4AF63]" />
                  <span>Book in This Area</span>
                </Link>
                <a
                  href={buildDirectionsUrl(selected.lat, selected.lng)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 border border-[#D8D1C4] hover:border-[#9A742B] text-[#141413] text-xs font-semibold rounded-md whitespace-nowrap"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#8E6D28]" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Search } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';
import { FAQ_CATEGORIES, FAQ_ITEMS, type FaqCategory } from '../data/faqs';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

export function FaqPage() {
  const [selectedCategory, setSelectedCategory] = useState<FaqCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0]?.id ?? '');

  const filtered = FAQ_ITEMS.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.question.toLowerCase().includes(q) ||
      item.answer.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div>
      <SeoHead
        title="Frequently Asked Questions | 24/7 Cleaning & Property Care"
        description="Find answers about manpower supply, home & office deep cleaning, booking confirmation, pricing, and Coimbatore service areas."
      />

      <section className="bg-[#141413] text-[#F5F2EC] border-b border-[#262420]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-4">
          <div className="[&_a]:text-[#A8A29E] [&_a:hover]:text-white [&_span]:text-[#F5F2EC]">
            <Breadcrumbs items={[{ label: 'FAQ' }]} />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-[#D6D1C7] max-w-2xl">
            Search across General, Manpower, Cleaning, Booking, Payment, and Service Area questions.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        <div className="space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g., deep cleaning, monthly staff, reschedule)..."
              aria-label="Search FAQs"
              className="w-full pl-10 pr-4 py-3 bg-white border border-[#D8D1C4] rounded-lg text-sm text-[#141413] placeholder-[#78716C] focus:outline-none focus:border-[#9A742B]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FAQ_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#141413] text-[#FAF8F4]'
                    : 'bg-white border border-[#E7E2D8] text-[#57534E] hover:text-[#141413]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white border border-[#E7E2D8] rounded-xl divide-y divide-[#E7E2D8]">
          {filtered.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id} className="px-6 py-5">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : faq.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-medium text-[#8E6D28]">{faq.category}</span>
                    <h2 className="font-sans text-base font-semibold text-[#141413]">
                      {faq.question}
                    </h2>
                  </div>
                  <span className="font-mono text-lg text-[#8E6D28] shrink-0 mt-1">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-[#57534E] leading-relaxed pr-8">{faq.answer}</p>
                )}
              </div>
            );
          })}

          {filtered.length === 0 && (
            <div className="p-8 text-center text-sm text-[#57534E] space-y-3">
              <p>No questions matched “{searchQuery}”.</p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 bg-[#141413] text-white text-xs font-semibold rounded-md cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8 rounded-xl bg-[#141413] text-[#F5F2EC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-display text-2xl font-semibold text-white">
              Still have a specific requirement?
            </h3>
            <p className="text-xs sm:text-sm text-[#A8A29E]">
              Speak directly with our 24/7 Coimbatore coordination team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={buildWhatsAppUrl('Hello 24/7 Cleaning & Property Care, I have a question.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1B6B46] text-white text-xs font-semibold rounded-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Us</span>
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#B89347] text-[#111111] text-xs font-semibold rounded-md"
            >
              <span>Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

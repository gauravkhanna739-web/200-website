import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    'Hello 24/7 Cleaning & Property Care, I need assistance with booking a service.'
  );

  return (
    <>
      {/* Desktop Floating Action Buttons */}
      <div className="hidden lg:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="w-11 h-11 rounded-full bg-white text-[#141413] border border-[#D8D1C4] shadow-md hover:border-[#9A742B] flex items-center justify-center transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <a
          href={BUSINESS_CONFIG.primaryTelHref}
          aria-label="Call Now"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#141413] text-[#FAF8F4] border border-[#2F2D28] shadow-lg hover:bg-[#292724] text-xs font-semibold transition-transform hover:-translate-y-0.5"
        >
          <Phone className="w-4 h-4 text-[#D4AF63]" />
          <span>Call Now</span>
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1B6B46] text-white shadow-lg hover:bg-[#16593A] text-xs font-semibold transition-transform hover:-translate-y-0.5"
        >
          <MessageCircle className="w-4 h-4" />
          <span>WhatsApp Us</span>
        </a>
      </div>

      {/* Mobile Compact Sticky Bar (56px height — well within 15% viewport height cap) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-[#141413] border-t border-[#2F2D28] px-3 flex items-center justify-between gap-2">
        <a
          href={BUSINESS_CONFIG.primaryTelHref}
          className="flex-1 h-10 inline-flex items-center justify-center gap-1.5 rounded bg-[#23211E] text-[#F5F2EC] text-xs font-medium"
        >
          <Phone className="w-3.5 h-3.5 text-[#D4AF63]" />
          <span>Call</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-10 inline-flex items-center justify-center gap-1.5 rounded bg-[#1B6B46] text-white text-xs font-medium"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>
        <Link
          to="/book"
          className="flex-[1.3] h-10 inline-flex items-center justify-center gap-1.5 rounded bg-[#B89347] text-[#111111] text-xs font-semibold"
        >
          <CalendarCheck className="w-3.5 h-3.5" />
          <span>Book Now</span>
        </Link>
      </div>
    </>
  );
}

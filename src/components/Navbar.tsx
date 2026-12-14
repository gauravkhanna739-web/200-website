import { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, Phone, MessageCircle, X } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import { BrandLogo } from './BrandLogo';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors pb-0.5 border-b ${
      isActive
        ? 'text-[#141413] border-[#9A742B]'
        : 'text-[#57534E] border-transparent hover:text-[#141413] hover:border-[#D4AF63]'
    }`;

  const whatsappHref = buildWhatsAppUrl(
    'Hello 24/7 Cleaning & Property Care, I would like to enquire about your services.'
  );

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E7E2D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          aria-label={BUSINESS_CONFIG.brandName}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A742B] rounded-sm shrink-0"
        >
          <BrandLogo compact />
        </Link>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main Navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-sm font-medium text-[#57534E] hover:text-[#141413] transition-colors pb-0.5 cursor-pointer"
            >
              <span>Services</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full mt-3 w-64 bg-white border border-[#E7E2D8] shadow-lg rounded-lg py-2 z-50">
                <Link
                  to="/services"
                  className="block px-4 py-2.5 text-sm text-[#141413] hover:bg-[#FAF8F4] font-medium"
                >
                  All Services Overview
                </Link>
                <Link
                  to="/manpower-services"
                  className="block px-4 py-2.5 text-sm text-[#57534E] hover:bg-[#FAF8F4] hover:text-[#141413]"
                >
                  Manpower Services
                </Link>
                <Link
                  to="/cleaning-services"
                  className="block px-4 py-2.5 text-sm text-[#57534E] hover:bg-[#FAF8F4] hover:text-[#141413]"
                >
                  Cleaning & Property Care
                </Link>
                <div className="my-1 border-t border-[#F0ECE3]" />
                <Link
                  to="/how-it-works"
                  className="block px-4 py-2 text-sm text-[#57534E] hover:bg-[#FAF8F4] hover:text-[#141413]"
                >
                  How It Works
                </Link>
                <Link
                  to="/faq"
                  className="block px-4 py-2 text-sm text-[#57534E] hover:bg-[#FAF8F4] hover:text-[#141413]"
                >
                  Frequently Asked Questions
                </Link>
              </div>
            )}
          </div>

          <NavLink to="/service-areas" className={navLinkClass}>
            Service Areas
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact Us
          </NavLink>
        </nav>

        {/* Zone 3: Primary Action & Direct Channels */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={BUSINESS_CONFIG.primaryTelHref}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#141413] border border-[#D8D1C4] rounded-md hover:border-[#9A742B] transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-3.5 h-3.5 text-[#9A742B]" />
            <span>Call Now</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#141413] border border-[#D8D1C4] rounded-md hover:border-[#9A742B] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#1B6B46]" />
            <span>WhatsApp Us</span>
          </a>
          <Link
            to="/book"
            className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-[#FAF8F4] bg-[#141413] hover:bg-[#292724] border border-[#141413] rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            Book a Service
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E7E2D8] text-[#141413] hover:bg-white transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-[#E7E2D8] px-4 py-5 space-y-4 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {[
              { label: 'Home', to: '/' },
              { label: 'About Us', to: '/about' },
              { label: 'All Services', to: '/services' },
              { label: 'Manpower Services', to: '/manpower-services' },
              { label: 'Cleaning Services', to: '/cleaning-services' },
              { label: 'Service Areas', to: '/service-areas' },
              { label: 'How It Works', to: '/how-it-works' },
              { label: 'FAQ', to: '/faq' },
              { label: 'Contact Us', to: '/contact' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#FAF8F4] text-[#141413] border border-[#E7E2D8]'
                      : 'text-[#57534E] hover:bg-[#FAF8F4] hover:text-[#141413]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#E7E2D8] grid grid-cols-1 gap-2.5">
            <Link
              to="/book"
              className="w-full py-3 px-4 text-center text-sm font-semibold text-[#FAF8F4] bg-[#141413] rounded-md"
            >
              Book a Service
            </Link>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 inline-flex items-center justify-center gap-2 text-xs font-medium border border-[#D8D1C4] rounded-md text-[#141413]"
              >
                <MessageCircle className="w-4 h-4 text-[#1B6B46]" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={BUSINESS_CONFIG.primaryTelHref}
                className="py-2.5 px-3 inline-flex items-center justify-center gap-2 text-xs font-medium border border-[#D8D1C4] rounded-md text-[#141413]"
              >
                <Phone className="w-4 h-4 text-[#9A742B]" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

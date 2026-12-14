import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [subscribed, setSubscribed] = useState(false);
  const [subError, setSubError] = useState('');

  async function handleSubscribe(e: FormEvent) {
    e.preventDefault();
    setSubError('');
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setSubError('Enter a valid email address.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error('Unable to subscribe');
      setSubscribed(true);
      setEmail('');
    } catch {
      setSubError('Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <footer className="bg-[#111111] text-[#D6D1C7] border-t border-[#262420] pb-16 lg:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Column 1: Brand & Newsletter */}
          <div className="lg:col-span-1 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo variant="dark" compact />
            </Link>
            <p className="text-sm text-[#A8A29E] leading-relaxed">
              {BUSINESS_CONFIG.divisionName}. Delivering reliable manpower, deep cleaning, and round-the-clock property care across Coimbatore.
            </p>
            <div className="flex items-center gap-4 text-xs font-medium text-[#D4AF63]">
              <a
                href={BUSINESS_CONFIG.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={BUSINESS_CONFIG.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                Facebook
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={BUSINESS_CONFIG.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                LinkedIn
              </a>
            </div>

            <form onSubmit={handleSubscribe} className="pt-2 space-y-2">
              <label htmlFor="footer-newsletter" className="block text-xs text-[#A8A29E]">
                Seasonal Maintenance Updates (Optional)
              </label>
              <div className="flex gap-1.5">
                <input
                  id="footer-newsletter"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full min-w-0 bg-[#1B1A17] border border-[#2F2D28] rounded px-3 py-2 text-xs text-white placeholder-[#78716C] focus:outline-none focus:border-[#D4AF63]"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-3 py-2 bg-[#B89347] hover:bg-[#C9A456] text-[#111111] text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
                >
                  {submitting ? '...' : 'Join'}
                </button>
              </div>
              {subscribed && (
                <p className="text-xs text-[#D4AF63] inline-flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Subscribed for updates.
                </p>
              )}
              {subError && <p className="text-xs text-red-400">{subError}</p>}
            </form>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#D4AF63] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'How It Works', to: '/how-it-works' },
                { label: 'Service Areas', to: '/service-areas' },
                { label: 'FAQ', to: '/faq' },
                { label: 'Book a Service', to: '/book' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-[#A8A29E] hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Manpower Services */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#D4AF63] mb-4">
              Manpower Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                'Skilled Manpower Supply',
                'Unskilled Manpower Supply',
                'Office & Reception Staff',
                'Housekeeping & Office Boys',
                'Security Personnel',
                'Industrial & Factory Workers',
                'Facility Management Staff',
              ].map((label) => (
                <li key={label}>
                  <Link
                    to="/manpower-services"
                    className="text-[#A8A29E] hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Cleaning Services */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#D4AF63] mb-4">
              Cleaning Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                'Home & Deep Cleaning',
                'Office & Corporate Cleaning',
                'Airbnb & BnB Turnaround',
                'Move-in / Move-out Cleaning',
                'Post-Construction Cleaning',
                'Industrial & Floor Polishing',
                'Pest Control, Tank & Car Wash',
              ].map((label) => (
                <li key={label}>
                  <Link
                    to="/cleaning-services"
                    className="text-[#A8A29E] hover:text-white transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact Details */}
          <div>
            <h3 className="font-sans text-xs font-semibold tracking-wider uppercase text-[#D4AF63] mb-4">
              Contact Details
            </h3>
            <ul className="space-y-3 text-sm text-[#A8A29E]">
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF63] shrink-0 mt-0.5" />
                <div className="space-y-1 tabular-nums">
                  <a href={BUSINESS_CONFIG.primaryTelHref} className="block hover:text-white">
                    {BUSINESS_CONFIG.primaryPhoneDisplay}
                  </a>
                  <a href={BUSINESS_CONFIG.secondaryTelHref} className="block hover:text-white">
                    {BUSINESS_CONFIG.secondaryPhoneDisplay}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF63] shrink-0 mt-0.5" />
                <a href={`mailto:${BUSINESS_CONFIG.email}`} className="hover:text-white break-all">
                  {BUSINESS_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF63] shrink-0 mt-0.5" />
                <span className="leading-relaxed">{BUSINESS_CONFIG.address.full}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 pt-8 border-t border-[#262420] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#78716C]">
          <p>
            © {new Date().getFullYear()} {BUSINESS_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link to="/legal/privacy" className="hover:text-[#D6D1C7]">
              Privacy Policy
            </Link>
            <Link to="/legal/terms" className="hover:text-[#D6D1C7]">
              Terms & Conditions
            </Link>
            <Link to="/legal/cancellation" className="hover:text-[#D6D1C7]">
              Cancellation Policy
            </Link>
            <Link to="/legal/refund" className="hover:text-[#D6D1C7]">
              Refund Policy
            </Link>
            <Link to="/legal/booking-policy" className="hover:text-[#D6D1C7]">
              Booking Policy
            </Link>
            <Link to="/legal/service-agreement" className="hover:text-[#D6D1C7]">
              Service Agreement
            </Link>
            <Link to="/legal/disclaimer" className="hover:text-[#D6D1C7]">
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

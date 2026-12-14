import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_CONFIG, buildDirectionsUrl, buildWhatsAppUrl } from '../config/business';
import { SERVICE_AREAS } from '../data/locations';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ServiceAreasMap } from '../components/ServiceAreasMap';
import { SeoHead } from '../components/SeoHead';

export function ContactPage() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Coimbatore');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [enquiryId, setEnquiryId] = useState('');
  const [selectedLoc, setSelectedLoc] = useState(SERVICE_AREAS[0]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !phone.trim() || !message.trim()) {
      setError('Please enter your name, phone number, and message.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          city: city.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unable to send enquiry.');
      setEnquiryId(data.enquiryId);
      setFullName('');
      setPhone('');
      setEmail('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send enquiry.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div>
      <SeoHead
        title="Contact Us | 24/7 Cleaning & Property Care"
        description="Contact 24/7 Cleaning & Property Care at 14 Ramasamy Street, Nallampalayam, Coimbatore – 641006. Call +91 94884 85575 or message us on WhatsApp."
      />

      <section className="bg-[#141413] text-[#F5F2EC] border-b border-[#262420]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-4">
          <div className="[&_a]:text-[#A8A29E] [&_a:hover]:text-white [&_span]:text-[#F5F2EC]">
            <Breadcrumbs items={[{ label: 'Contact Us' }]} />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
            Contact Our 24/7 Coordination Desk
          </h1>
          <p className="text-sm sm:text-base text-[#D6D1C7] max-w-2xl">
            Call, message on WhatsApp, send an enquiry, or visit our Coimbatore head office.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#E7E2D8] rounded-xl p-6 sm:p-8 space-y-6">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6D28]">
                  Direct Channels
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#141413]">
                  {BUSINESS_CONFIG.brandName}
                </h2>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#8E6D28] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#57534E]">Phone Numbers</p>
                    <p className="font-semibold text-[#141413] tabular-nums">
                      <a href={BUSINESS_CONFIG.primaryTelHref} className="hover:text-[#8E6D28]">
                        {BUSINESS_CONFIG.primaryPhoneDisplay}
                      </a>
                      {' · '}
                      <a href={BUSINESS_CONFIG.secondaryTelHref} className="hover:text-[#8E6D28]">
                        {BUSINESS_CONFIG.secondaryPhoneDisplay}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MessageCircle className="w-4 h-4 text-[#1B6B46] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#57534E]">WhatsApp Business</p>
                    <p className="font-semibold text-[#141413] tabular-nums">
                      {BUSINESS_CONFIG.primaryPhoneDisplay}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#8E6D28] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#57534E]">Email</p>
                    <a
                      href={`mailto:${BUSINESS_CONFIG.email}`}
                      className="font-semibold text-[#141413] hover:text-[#8E6D28] break-all"
                    >
                      {BUSINESS_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#8E6D28] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#57534E]">Company Address</p>
                    <p className="font-medium text-[#141413]">{BUSINESS_CONFIG.address.full}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#8E6D28] shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-[#57534E]">Business Hours</p>
                    <p className="font-medium text-[#141413]">{BUSINESS_CONFIG.officeDeskHours}</p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#F0ECE3] flex flex-wrap gap-2.5">
                <a
                  href={BUSINESS_CONFIG.primaryTelHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#141413] text-white text-xs font-semibold rounded-md"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF63]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl('Hello 24/7 Cleaning & Property Care, I would like to enquire.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1B6B46] text-white text-xs font-semibold rounded-md"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Now</span>
                </a>
                <a
                  href={buildDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#D8D1C4] hover:border-[#9A742B] text-[#141413] text-xs font-semibold rounded-md"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#8E6D28]" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Enquiry Form */}
          <div className="lg:col-span-7 bg-white border border-[#E7E2D8] rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#8E6D28]">
                Send an Enquiry
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413]">
                Message Our Team
              </h2>
            </div>

            {enquiryId ? (
              <div className="p-6 rounded-lg bg-[#FAF8F4] border border-[#E7E2D8] space-y-3">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B6B46]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Enquiry Received ({enquiryId})</span>
                </div>
                <p className="text-sm text-[#57534E]">
                  Thank you for reaching out. Our coordination desk will contact you shortly regarding your message.
                </p>
                <button
                  type="button"
                  onClick={() => setEnquiryId('')}
                  className="px-4 py-2 bg-[#141413] text-white text-xs font-semibold rounded-md cursor-pointer"
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-md">
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#141413] mb-1.5">
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm focus:outline-none focus:border-[#9A742B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#141413] mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm tabular-nums focus:outline-none focus:border-[#9A742B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#141413] mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm focus:outline-none focus:border-[#9A742B]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-city" className="block text-xs font-semibold text-[#141413] mb-1.5">
                      City / Area
                    </label>
                    <input
                      id="contact-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm focus:outline-none focus:border-[#9A742B]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g., Monthly Housekeeping Quotation, Airbnb Turnaround"
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm focus:outline-none focus:border-[#9A742B]"
                  />
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your property, required workers, or cleaning schedule..."
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm focus:outline-none focus:border-[#9A742B]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#141413] hover:bg-[#292724] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-3.5 h-3.5 text-[#D4AF63]" />
                  <span>{submitting ? 'Sending...' : 'Send Enquiry'}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Google Maps HQ View */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413]">
              Office Location Map
            </h2>
            <a
              href={buildDirectionsUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-[#8E6D28] hover:underline inline-flex items-center gap-1.5"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>Open Directions in Google Maps</span>
            </a>
          </div>
          <ServiceAreasMap
            locations={[SERVICE_AREAS[0]]}
            selectedLocation={selectedLoc}
            onSelectLocation={setSelectedLoc}
            heightClass="h-[380px] lg:h-[420px]"
          />
        </div>
      </section>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { CheckCircle2, Clock, MessageCircle, Phone, Printer } from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

interface BookingReceipt {
  referenceNumber: string;
  status: string;
  createdAt: string;
  fullName: string;
  mobileNumber: string;
  whatsappNumber: string;
  email: string;
  serviceCategory: string;
  specificService: string;
  workersRequired: number;
  siteType: string;
  bookingType: string;
  serviceFrequency: string;
  preferredDate: string;
  preferredTime: string;
  address: string;
  city: string;
  pinCode: string;
  additionalRequirements: string;
}

export function BookingConfirmationPage() {
  const { ref } = useParams<{ ref: string }>();
  const location = useLocation();
  const stateBooking = (location.state as { booking?: BookingReceipt } | null)?.booking ?? null;

  const [booking, setBooking] = useState<BookingReceipt | null>(stateBooking);
  const [loading, setLoading] = useState(!stateBooking);
  const [error, setError] = useState('');

  useEffect(() => {
    if (stateBooking || !ref) return;
    let active = true;
    fetch(`/api/bookings/${encodeURIComponent(ref)}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('Booking request reference not found.');
        return (await res.json()) as BookingReceipt;
      })
      .then((data) => {
        if (active) setBooking(data);
      })
      .catch((err) => {
        if (active) setError(err instanceof Error ? err.message : 'Unable to load booking receipt.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [ref, stateBooking]);

  const waMessage = booking
    ? [
        `Hello 24/7 Cleaning & Property Care, I submitted a booking request:`,
        `• Reference No: ${booking.referenceNumber}`,
        `• Name: ${booking.fullName}`,
        `• Service: ${booking.specificService} (${booking.serviceCategory})`,
        `• Workers: ${booking.workersRequired}`,
        `• Site: ${booking.siteType}`,
        `• Date & Time: ${booking.preferredDate} (${booking.preferredTime})`,
        `• Address: ${booking.address}, ${booking.city} - ${booking.pinCode}`,
        booking.additionalRequirements ? `• Notes: ${booking.additionalRequirements}` : '',
        `Please share quotation and team confirmation.`,
      ]
        .filter(Boolean)
        .join('\n')
    : `Hello 24/7 Cleaning & Property Care, my booking reference number is ${ref}.`;

  return (
    <div>
      <SeoHead
        title={`Booking Request ${ref || ''} | 24/7 Cleaning & Property Care`}
        description="Your service booking enquiry has been submitted and is awaiting confirmation from our coordination team."
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
        <Breadcrumbs items={[{ label: 'Book a Service', to: '/book' }, { label: 'Booking Confirmation' }]} />

        {loading && (
          <div className="p-10 bg-white border border-[#E7E2D8] rounded-xl text-center text-sm text-[#57534E]">
            Loading your booking summary...
          </div>
        )}

        {error && !loading && (
          <div className="p-8 bg-white border border-[#E7E2D8] rounded-xl space-y-4">
            <h1 className="font-display text-3xl font-semibold text-[#141413]">
              Reference Not Found
            </h1>
            <p className="text-sm text-[#57534E]">{error}</p>
            <Link
              to="/book"
              className="inline-flex px-5 py-2.5 bg-[#141413] text-white text-xs font-semibold rounded-md"
            >
              Submit a New Booking Enquiry
            </Link>
          </div>
        )}

        {booking && (
          <div className="bg-white border border-[#E7E2D8] rounded-xl overflow-hidden">
            <div className="bg-[#141413] text-[#F5F2EC] p-6 sm:p-8 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4AF63]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Booking Request Logged</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                Request Submitted — Awaiting Team Confirmation
              </h1>
              <p className="text-sm text-[#D6D1C7] max-w-2xl leading-relaxed">
                Thank you, {booking.fullName}. Your enquiry has been recorded and assigned reference number{' '}
                <strong className="font-mono text-[#D4AF63]">{booking.referenceNumber}</strong>. This request is currently awaiting company confirmation; our dispatch coordinator will reach out via phone or WhatsApp to verify availability and finalize your quotation.
              </p>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-lg bg-[#FAF8F4] border border-[#E7E2D8]">
                <div className="flex items-center gap-2.5 text-sm">
                  <Clock className="w-4 h-4 text-[#8E6D28]" />
                  <span className="font-semibold text-[#141413]">Status:</span>
                  <span className="text-[#8E6D28] font-semibold">
                    Awaiting Company Confirmation
                  </span>
                </div>
                <span className="font-mono text-xs text-[#57534E] tabular-nums">
                  Ref: {booking.referenceNumber}
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 text-sm">
                <div>
                  <dt className="text-xs text-[#57534E]">Service Category</dt>
                  <dd className="font-semibold text-[#141413] mt-0.5">{booking.serviceCategory}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#57534E]">Requested Service</dt>
                  <dd className="font-semibold text-[#141413] mt-0.5">{booking.specificService}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#57534E]">Workers / Staff Required</dt>
                  <dd className="font-semibold text-[#141413] mt-0.5 tabular-nums">
                    {booking.workersRequired}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#57534E]">Site Type &amp; Engagement</dt>
                  <dd className="font-semibold text-[#141413] mt-0.5">
                    {booking.siteType} · {booking.bookingType}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#57534E]">Preferred Date &amp; Time</dt>
                  <dd className="font-semibold text-[#141413] mt-0.5 tabular-nums">
                    {booking.preferredDate} · {booking.preferredTime}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#57534E]">Contact Phone / Email</dt>
                  <dd className="font-semibold text-[#141413] mt-0.5 tabular-nums">
                    {booking.mobileNumber} · {booking.email}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-xs text-[#57534E]">Service Location</dt>
                  <dd className="font-semibold text-[#141413] mt-0.5">
                    {booking.address}, {booking.city} – {booking.pinCode}
                  </dd>
                </div>
                {booking.additionalRequirements && (
                  <div className="sm:col-span-2">
                    <dt className="text-xs text-[#57534E]">Additional Requirements</dt>
                    <dd className="text-[#141413] mt-0.5">{booking.additionalRequirements}</dd>
                  </div>
                )}
              </dl>

              <div className="pt-6 border-t border-[#E7E2D8] flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#1B6B46] hover:bg-[#16593A] text-white text-xs font-semibold rounded-md transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Booking Summary to WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_CONFIG.primaryTelHref}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#141413] hover:bg-[#292724] text-white text-xs font-semibold rounded-md transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#D4AF63]" />
                  <span>Call Desk ({BUSINESS_CONFIG.primaryPhoneDisplay})</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-4 py-3 border border-[#D8D1C4] hover:border-[#9A742B] text-[#141413] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Summary</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

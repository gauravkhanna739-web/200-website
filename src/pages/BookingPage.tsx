import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  CalendarCheck,
  ImagePlus,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { BUSINESS_CONFIG, buildWhatsAppUrl } from '../config/business';
import {
  BOOKING_TYPES,
  CLEANING_SERVICES,
  MANPOWER_SERVICES,
  SITE_TYPES,
} from '../data/services';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

const SERVICE_CATEGORIES = [
  'Manpower Services',
  'Cleaning Services',
  'Property Care & Add-ons',
] as const;

export function BookingPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCategory = searchParams.get('category') || 'Cleaning Services';
  const initialService = searchParams.get('service') || '';
  const initialBookingType = searchParams.get('bookingType') || 'One-Time Service';
  const initialCity = searchParams.get('city') || 'Coimbatore';

  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [sameAsMobile, setSameAsMobile] = useState(true);
  const [whatsappNumber, setWhatsappNumber] = useState('');
  const [email, setEmail] = useState('');

  const [serviceCategory, setServiceCategory] = useState<string>(
    SERVICE_CATEGORIES.includes(initialCategory as (typeof SERVICE_CATEGORIES)[number])
      ? initialCategory
      : 'Cleaning Services'
  );
  const [specificService, setSpecificService] = useState(initialService);
  const [workersRequired, setWorkersRequired] = useState<number>(2);
  const [siteType, setSiteType] = useState<string>(SITE_TYPES[0]);
  const [bookingType, setBookingType] = useState<string>(
    BOOKING_TYPES.includes(initialBookingType as (typeof BOOKING_TYPES)[number])
      ? initialBookingType
      : 'One-Time Service'
  );
  const [serviceFrequency, setServiceFrequency] = useState('Single Visit / Custom');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('09:00 AM');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState(initialCity);
  const [pinCode, setPinCode] = useState('');
  const [additionalRequirements, setAdditionalRequirements] = useState('');

  const [attachmentName, setAttachmentName] = useState('');
  const [attachmentPreview, setAttachmentPreview] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableServices = useMemo(() => {
    if (serviceCategory === 'Manpower Services') {
      return MANPOWER_SERVICES.map((s) => s.title);
    }
    if (serviceCategory === 'Property Care & Add-ons') {
      return CLEANING_SERVICES.filter((s) => s.category === 'property-care').map((s) => s.title);
    }
    return CLEANING_SERVICES.filter((s) => s.category === 'cleaning').map((s) => s.title);
  }, [serviceCategory]);

  useEffect(() => {
    if (!availableServices.includes(specificService)) {
      setSpecificService(availableServices[0] || '');
    }
  }, [availableServices, specificService]);

  useEffect(() => {
    if (bookingType === 'One-Time Service') setServiceFrequency('One-Time Visit');
    else if (bookingType === 'Daily Service') setServiceFrequency('Daily Shift');
    else if (bookingType === 'Weekly Service') setServiceFrequency('Weekly Scheduled');
    else if (bookingType === 'Monthly Service') setServiceFrequency('Monthly Retainer');
    else setServiceFrequency('Annual / Long-Term Contract');
  }, [bookingType]);

  function handleImageUpload(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrors((prev) => ({ ...prev, attachment: 'Please upload an image file (JPG, PNG, WebP).' }));
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, attachment: 'Image size must be under 2 MB.' }));
      return;
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next.attachment;
      return next;
    });
    setAttachmentName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAttachmentPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function validate(): boolean {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Please enter your full name.';
    const mobileDigits = mobileNumber.replace(/\D/g, '');
    if (mobileDigits.length < 10 || mobileDigits.length > 15) {
      nextErrors.mobileNumber = 'Enter a valid 10-digit mobile number.';
    }
    if (!sameAsMobile) {
      const waDigits = whatsappNumber.replace(/\D/g, '');
      if (waDigits.length < 10 || waDigits.length > 15) {
        nextErrors.whatsappNumber = 'Enter a valid WhatsApp number.';
      }
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    if (!specificService) nextErrors.specificService = 'Select a service.';
    if (!preferredDate) nextErrors.preferredDate = 'Select a preferred date.';
    if (address.trim().length < 6) nextErrors.address = 'Enter your complete street address.';
    if (city.trim().length < 2) nextErrors.city = 'Enter city or locality.';
    if (!/^\d{6}$/.test(pinCode.trim())) {
      nextErrors.pinCode = 'Enter a valid 6-digit PIN code.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const payload = {
        fullName: fullName.trim(),
        mobileNumber: mobileNumber.trim(),
        whatsappNumber: sameAsMobile ? mobileNumber.trim() : whatsappNumber.trim(),
        email: email.trim(),
        serviceCategory,
        specificService,
        workersRequired,
        siteType,
        bookingType,
        serviceFrequency,
        preferredDate,
        preferredTime,
        address: address.trim(),
        city: city.trim(),
        pinCode: pinCode.trim(),
        additionalRequirements: additionalRequirements.trim(),
        attachmentName: attachmentName || undefined,
        attachmentPreview: attachmentPreview || undefined,
      };

      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Unable to submit booking request.');
      }

      navigate(`/booking-confirmation/${encodeURIComponent(data.referenceNumber)}`, {
        state: { booking: data.booking },
      });
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Unable to submit booking request. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const prefilledWhatsAppMessage = [
    'Hello 24/7 Cleaning & Property Care, I would like to request a service booking:',
    `• Name: ${fullName || '[Your Name]'}`,
    `• Category: ${serviceCategory}`,
    `• Service: ${specificService || '[Select Service]'}`,
    `• Workers Required: ${workersRequired}`,
    `• Property / Site Type: ${siteType}`,
    `• Booking Type: ${bookingType}`,
    `• Preferred Date & Time: ${preferredDate || '[Date]'} at ${preferredTime}`,
    `• Location: ${address ? `${address}, ` : ''}${city} ${pinCode}`,
    additionalRequirements ? `• Notes: ${additionalRequirements}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const todayIso = new Date().toISOString().split('T')[0];

  return (
    <div>
      <SeoHead
        title="Book a Service or Request Quotation | 24/7 Cleaning & Property Care"
        description="Submit a booking enquiry or request a customized quotation for manpower supply, home deep cleaning, office care, or Airbnb turnaround."
      />

      {/* Page Banner */}
      <section className="bg-[#141413] text-[#F5F2EC] border-b border-[#262420]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-4">
          <div className="[&_a]:text-[#A8A29E] [&_a:hover]:text-white [&_span]:text-[#F5F2EC]">
            <Breadcrumbs items={[{ label: 'Book a Service' }]} />
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
            Book a Service or Request a Quotation
          </h1>
          <p className="text-sm sm:text-base text-[#D6D1C7] max-w-2xl">
            Complete the booking enquiry below to receive a unique Reference Number. Our coordination desk will verify site availability and contact you to confirm your schedule and pricing.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Form Column */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="lg:col-span-8 bg-white border border-[#E7E2D8] rounded-xl p-6 sm:p-8 space-y-8"
          >
            {submitError && (
              <div
                role="alert"
                className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-800 text-sm flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            {/* Section 1: Customer Details */}
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#141413] pb-2 border-b border-[#F0ECE3]">
                01. Contact Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm focus:outline-none focus:border-[#9A742B]"
                  />
                  {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="mobileNumber" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Mobile Number *
                  </label>
                  <input
                    id="mobileNumber"
                    type="tel"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm tabular-nums focus:outline-none focus:border-[#9A742B]"
                  />
                  {errors.mobileNumber && (
                    <p className="text-xs text-red-600 mt-1">{errors.mobileNumber}</p>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="whatsappNumber" className="block text-xs font-semibold text-[#141413]">
                      WhatsApp Number
                    </label>
                    <label className="inline-flex items-center gap-1.5 text-xs text-[#57534E] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={sameAsMobile}
                        onChange={(e) => setSameAsMobile(e.target.checked)}
                        className="accent-[#141413]"
                      />
                      <span>Same as mobile</span>
                    </label>
                  </div>
                  <input
                    id="whatsappNumber"
                    type="tel"
                    disabled={sameAsMobile}
                    value={sameAsMobile ? mobileNumber : whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    placeholder="WhatsApp number"
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm tabular-nums disabled:bg-[#FAF8F4] disabled:text-[#78716C] focus:outline-none focus:border-[#9A742B]"
                  />
                  {errors.whatsappNumber && (
                    <p className="text-xs text-red-600 mt-1">{errors.whatsappNumber}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="email" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm focus:outline-none focus:border-[#9A742B]"
                  />
                  {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
                </div>
              </div>
            </div>

            {/* Section 2: Service & Workforce Specification */}
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#141413] pb-2 border-b border-[#F0ECE3]">
                02. Service &amp; Schedule Requirements
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="serviceCategory" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Service Category *
                  </label>
                  <select
                    id="serviceCategory"
                    value={serviceCategory}
                    onChange={(e) => setServiceCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm bg-white focus:outline-none focus:border-[#9A742B]"
                  >
                    {SERVICE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="specificService" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Specific Service *
                  </label>
                  <select
                    id="specificService"
                    value={specificService}
                    onChange={(e) => setSpecificService(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm bg-white focus:outline-none focus:border-[#9A742B]"
                  >
                    {availableServices.map((srv) => (
                      <option key={srv} value={srv}>
                        {srv}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="workersRequired" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Number of Workers / Staff Required
                  </label>
                  <input
                    id="workersRequired"
                    type="number"
                    min={1}
                    max={500}
                    value={workersRequired}
                    onChange={(e) => setWorkersRequired(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm tabular-nums focus:outline-none focus:border-[#9A742B]"
                  />
                </div>

                <div>
                  <label htmlFor="siteType" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Property / Office / Industrial Site Type
                  </label>
                  <select
                    id="siteType"
                    value={siteType}
                    onChange={(e) => setSiteType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm bg-white focus:outline-none focus:border-[#9A742B]"
                  >
                    {SITE_TYPES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="bookingType" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Booking Type
                  </label>
                  <select
                    id="bookingType"
                    value={bookingType}
                    onChange={(e) => setBookingType(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm bg-white focus:outline-none focus:border-[#9A742B]"
                  >
                    {BOOKING_TYPES.map((bt) => (
                      <option key={bt} value={bt}>
                        {bt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="serviceFrequency" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Service Frequency
                  </label>
                  <input
                    id="serviceFrequency"
                    type="text"
                    value={serviceFrequency}
                    onChange={(e) => setServiceFrequency(e.target.value)}
                    placeholder="e.g., Weekly, Daily Shift, Turnaround"
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm focus:outline-none focus:border-[#9A742B]"
                  />
                </div>

                <div>
                  <label htmlFor="preferredDate" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Preferred Date *
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    min={todayIso}
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm tabular-nums focus:outline-none focus:border-[#9A742B]"
                  />
                  {errors.preferredDate && (
                    <p className="text-xs text-red-600 mt-1">{errors.preferredDate}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="preferredTime" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Preferred Time Slot
                  </label>
                  <select
                    id="preferredTime"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm bg-white focus:outline-none focus:border-[#9A742B]"
                  >
                    {[
                      '06:00 AM (Early Shift)',
                      '09:00 AM',
                      '11:00 AM',
                      '02:00 PM',
                      '05:00 PM',
                      '09:00 PM (Night / Overnight)',
                      '24/7 Urgent Dispatch',
                    ].map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Section 3: Address & Additional Details */}
            <div className="space-y-4">
              <h2 className="font-display text-2xl font-semibold text-[#141413] pb-2 border-b border-[#F0ECE3]">
                03. Site Address &amp; Scope Notes
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label htmlFor="address" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Complete Address *
                  </label>
                  <textarea
                    id="address"
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="Door / Plot No., Street, Landmark, Locality"
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm focus:outline-none focus:border-[#9A742B]"
                  />
                  {errors.address && <p className="text-xs text-red-600 mt-1">{errors.address}</p>}
                </div>

                <div>
                  <label htmlFor="city" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    City *
                  </label>
                  <input
                    id="city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Coimbatore"
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm focus:outline-none focus:border-[#9A742B]"
                  />
                  {errors.city && <p className="text-xs text-red-600 mt-1">{errors.city}</p>}
                </div>

                <div>
                  <label htmlFor="pinCode" className="block text-xs font-semibold text-[#141413] mb-1.5">
                    PIN Code *
                  </label>
                  <input
                    id="pinCode"
                    type="text"
                    maxLength={6}
                    value={pinCode}
                    onChange={(e) => setPinCode(e.target.value.replace(/\D/g, ''))}
                    placeholder="641006"
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm tabular-nums focus:outline-none focus:border-[#9A742B]"
                  />
                  {errors.pinCode && <p className="text-xs text-red-600 mt-1">{errors.pinCode}</p>}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="additionalRequirements"
                    className="block text-xs font-semibold text-[#141413] mb-1.5"
                  >
                    Additional Requirements (Property size, rooms, shift hours, add-ons)
                  </label>
                  <textarea
                    id="additionalRequirements"
                    rows={3}
                    value={additionalRequirements}
                    onChange={(e) => setAdditionalRequirements(e.target.value)}
                    placeholder="e.g., 3 BHK villa deep cleaning + inside oven & fridge add-on, or 4 warehouse loaders for morning shift."
                    className="w-full px-3.5 py-2.5 rounded-md border border-[#D8D1C4] text-sm focus:outline-none focus:border-[#9A742B]"
                  />
                </div>

                {/* Optional Image Upload */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#141413] mb-1.5">
                    Optional Site / Room Photo Upload (Max 2 MB)
                  </label>
                  {!attachmentPreview ? (
                    <label className="flex items-center justify-center gap-2.5 px-4 py-5 border border-dashed border-[#C7BFAE] rounded-lg bg-[#FAF8F4] text-xs text-[#57534E] hover:border-[#9A742B] cursor-pointer transition-colors">
                      <ImagePlus className="w-4 h-4 text-[#8E6D28]" />
                      <span>Click to attach a photo of your space or site for faster quotation</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="sr-only"
                      />
                    </label>
                  ) : (
                    <div className="flex items-center justify-between gap-4 p-3 border border-[#E7E2D8] rounded-lg bg-[#FAF8F4]">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={attachmentPreview}
                          alt="Uploaded site preview"
                          className="w-14 h-14 object-cover rounded border border-[#D8D1C4]"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-[#141413] truncate">
                            {attachmentName}
                          </p>
                          <p className="text-xs text-[#57534E]">Attached for quotation review</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setAttachmentName('');
                          setAttachmentPreview('');
                        }}
                        aria-label="Remove attached photo"
                        className="p-1.5 text-[#57534E] hover:text-red-600 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                  {errors.attachment && (
                    <p className="text-xs text-red-600 mt-1">{errors.attachment}</p>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#E7E2D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-[#57534E]">
                Submitting creates an enquiry awaiting confirmation from our coordination team.
              </p>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#141413] hover:bg-[#292724] text-[#FAF8F4] text-sm font-semibold rounded-md transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
              >
                <CalendarCheck className="w-4 h-4 text-[#D4AF63]" />
                <span>{isSubmitting ? 'Submitting Request...' : 'Submit Booking Request'}</span>
              </button>
            </div>
          </form>

          {/* Live Booking Summary Sidebar */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28">
            <div className="bg-[#141413] text-[#F5F2EC] border border-[#2A2824] rounded-xl p-6 space-y-5">
              <div className="space-y-1 pb-4 border-b border-[#2A2824]">
                <p className="text-xs uppercase tracking-wider text-[#D4AF63]">
                  Live Enquiry Summary
                </p>
                <h3 className="font-display text-2xl font-semibold text-white">
                  {specificService || 'Select a Service'}
                </h3>
              </div>

              <dl className="space-y-3 text-xs">
                <div className="flex justify-between gap-4">
                  <dt className="text-[#A8A29E]">Category</dt>
                  <dd className="text-white font-medium text-right">{serviceCategory}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#A8A29E]">Workers / Crew</dt>
                  <dd className="text-white font-medium tabular-nums">{workersRequired}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#A8A29E]">Site Type</dt>
                  <dd className="text-white font-medium text-right">{siteType}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#A8A29E]">Booking Type</dt>
                  <dd className="text-white font-medium text-right">{bookingType}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#A8A29E]">Preferred Date</dt>
                  <dd className="text-white font-medium tabular-nums">
                    {preferredDate || 'Not selected'}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#A8A29E]">Preferred Time</dt>
                  <dd className="text-white font-medium text-right">{preferredTime}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-[#A8A29E]">Location</dt>
                  <dd className="text-white font-medium text-right">
                    {city} {pinCode}
                  </dd>
                </div>
              </dl>

              <div className="p-3.5 rounded-lg bg-[#1E1C18] border border-[#322E26] text-xs text-[#D6D1C7] flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#D4AF63] shrink-0 mt-0.5" />
                <span>
                  Status after submission: <strong className="text-white">Awaiting Company Confirmation</strong>. Our coordinator calls or messages you to finalize pricing &amp; dispatch.
                </span>
              </div>

              <div className="pt-2 space-y-2.5">
                <a
                  href={buildWhatsAppUrl(prefilledWhatsAppMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-[#1B6B46] hover:bg-[#16593A] text-white text-xs font-semibold rounded-md inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Send Draft Directly on WhatsApp</span>
                </a>
                <a
                  href={BUSINESS_CONFIG.primaryTelHref}
                  className="w-full py-2.5 px-4 border border-[#38342D] hover:border-[#D4AF63] text-[#F5F2EC] text-xs font-medium rounded-md inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D4AF63]" />
                  <span>Call {BUSINESS_CONFIG.primaryPhoneDisplay}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}

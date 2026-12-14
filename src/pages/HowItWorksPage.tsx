import { Link } from 'react-router-dom';
import {
  CalendarCheck,
  CheckCircle2,
  ClipboardList,
  FileCheck2,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config/business';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SeoHead } from '../components/SeoHead';

const JOURNEY_STEPS = [
  {
    number: '01',
    icon: Sparkles,
    title: 'Select Your Service',
    description:
      'Browse our Manpower Supply, Residential & Commercial Deep Cleaning, Airbnb Turnaround, or Property Care directories to choose the exact service or role you need.',
  },
  {
    number: '02',
    icon: ClipboardList,
    title: 'Submit Your Requirements',
    description:
      'Complete our online booking form with your property type, worker count, preferred date, address, and optional site photos—or send the same details on WhatsApp.',
  },
  {
    number: '03',
    icon: FileCheck2,
    title: 'Receive a Quotation or Confirmation',
    description:
      'Your enquiry enters "Awaiting Company Confirmation" status. Our coordinator reviews site scope, prepares a transparent cost estimate, and contacts you directly.',
  },
  {
    number: '04',
    icon: CalendarCheck,
    title: 'Schedule Your Service',
    description:
      'Confirm your preferred day, shift timing, or recurring calendar (one-time, daily, weekly, monthly, or long-term contract) with our dispatch desk.',
  },
  {
    number: '05',
    icon: CheckCircle2,
    title: 'Get Professional Assistance On-Site',
    description:
      'Uniformed, trained personnel arrive on time with the required checklist and supervision, completing the service cleanly before handover sign-off.',
  },
];

export function HowItWorksPage() {
  return (
    <div>
      <SeoHead
        title="How It Works | 24/7 Cleaning & Property Care"
        description="See how easy it is to select a service, submit requirements, receive a quotation, and get professional cleaning or manpower deployed."
      />

      <section className="bg-[#141413] text-[#F5F2EC] border-b border-[#262420]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-4">
          <div className="[&_a]:text-[#A8A29E] [&_a:hover]:text-white [&_span]:text-[#F5F2EC]">
            <Breadcrumbs items={[{ label: 'How It Works' }]} />
          </div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D4AF63]">
            Transparent Customer Journey
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white">
            How Booking &amp; Deployment Works
          </h1>
          <p className="text-sm sm:text-base text-[#D6D1C7] max-w-2xl">
            From your initial enquiry to supervised on-site delivery—every step is built for clarity and reliable follow-through.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-6">
        {JOURNEY_STEPS.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.number}
              className="bg-white border border-[#E7E2D8] rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-6"
            >
              <div className="w-12 h-12 rounded-lg bg-[#141413] text-[#D4AF63] flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <p className="font-mono text-xs text-[#8E6D28] font-medium tabular-nums">
                  Step {step.number}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141413]">
                  {step.title}
                </h2>
                <p className="text-sm text-[#57534E] leading-relaxed">{step.description}</p>
              </div>
            </div>
          );
        })}

        <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/book"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#141413] hover:bg-[#292724] text-[#FAF8F4] text-sm font-semibold rounded-md transition-colors"
          >
            <CalendarCheck className="w-4 h-4 text-[#D4AF63]" />
            <span>Start Your Booking Request</span>
          </Link>
          <a
            href={buildWhatsAppUrl('Hello 24/7 Cleaning & Property Care, I have a question about booking a service.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1B6B46] hover:bg-[#16593A] text-white text-sm font-semibold rounded-md transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}

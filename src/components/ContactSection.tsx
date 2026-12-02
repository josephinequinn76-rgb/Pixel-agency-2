import React, { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  FileText,
  Loader2,
  Mail,
} from 'lucide-react';
import { FIVERR_URL, SERVICES_DATA, STUDIO_EMAIL } from '../data/agencyData';
import { KineticHeading } from './KineticHeading';
import { MagneticButton } from './MagneticButton';

const enquiryFormSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid work or personal email.'),
  company: z.string().trim().max(140).optional(),
  service: z.string().min(2, 'Please choose the primary service you need.'),
  budget: z.string().min(2, 'Please select an estimated project budget.'),
  timeline: z.string().min(2, 'Please select a target launch timeline.'),
  description: z
    .string()
    .trim()
    .min(20, 'Please include at least 20 characters describing your project goals and scope.'),
  website: z.string().optional(),
});

const bookingFormSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email for the calendar invite.'),
  date: z.string().min(8, 'Please select a preferred date.'),
  timeSlot: z.string().min(3, 'Please select a 30-minute time slot.'),
  timezone: z.string().min(2, 'Please specify your time zone.'),
  topic: z.string().min(2, 'Please select what you want to discuss.'),
  notes: z.string().trim().max(2000).optional(),
  website: z.string().optional(),
});

type EnquiryFormValues = z.infer<typeof enquiryFormSchema>;
type BookingFormValues = z.infer<typeof bookingFormSchema>;

interface ContactSectionProps {
  preselectedService?: string;
  activeTab?: 'brief' | 'booking';
  onTabChange?: (tab: 'brief' | 'booking') => void;
}

const BUDGET_OPTIONS = [
  'Under $2,500',
  '$2,500 – $5,000',
  '$5,000 – $12,000',
  '$12,000 – $25,000',
  '$25,000+',
];

const TIMELINE_OPTIONS = [
  'Urgent (1–2 weeks)',
  'Standard (3–6 weeks)',
  'Full Build (6–12 weeks)',
  'Ongoing Retainer',
];

const TIME_SLOTS = [
  '09:00 – 09:30',
  '10:30 – 11:00',
  '13:00 – 13:30',
  '15:00 – 15:30',
  '17:00 – 17:30',
];

const TIMEZONE_OPTIONS = [
  'UTC / GMT (London)',
  'EST / EDT (New York)',
  'PST / PDT (Los Angeles)',
  'CET / CEST (Europe)',
  'WAT (West Africa)',
  'GST (Dubai)',
  'IST (India)',
  'AEST (Sydney)',
];

function getTomorrowIsoDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split('T')[0];
}

function buildGmailComposeUrl(subject: string, body: string): string {
  const params = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: STUDIO_EMAIL,
    su: subject,
    body,
  });
  return `https://mail.google.com/mail/?${params.toString()}`;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  preselectedService,
  activeTab = 'brief',
  onTabChange,
}) => {
  const [internalTab, setInternalTab] = useState<'brief' | 'booking'>(activeTab);
  const currentTab = onTabChange ? activeTab : internalTab;
  const setTab = (tab: 'brief' | 'booking') => {
    if (onTabChange) onTabChange(tab);
    else setInternalTab(tab);
  };

  const [submitState, setSubmitState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'error';
    message?: string;
    referenceId?: string;
    gmailUrl?: string;
  }>({ status: 'idle' });

  const [bookingState, setBookingState] = useState<{
    status: 'idle' | 'submitting' | 'success' | 'error';
    message?: string;
    referenceId?: string;
    gmailUrl?: string;
  }>({ status: 'idle' });

  const [copiedEmail, setCopiedEmail] = useState(false);

  const minDate = useMemo(() => getTomorrowIsoDate(), []);

  const briefForm = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquiryFormSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      service: preselectedService || SERVICES_DATA[0].title,
      budget: '$5,000 – $12,000',
      timeline: 'Standard (3–6 weeks)',
      description: '',
      website: '',
    },
  });

  const bookingForm = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      name: '',
      email: '',
      date: minDate,
      timeSlot: TIME_SLOTS[1],
      timezone: TIMEZONE_OPTIONS[0],
      topic: preselectedService || SERVICES_DATA[0].title,
      notes: '',
      website: '',
    },
  });

  useEffect(() => {
    if (preselectedService) {
      briefForm.setValue('service', preselectedService, { shouldValidate: true });
      bookingForm.setValue('topic', preselectedService, { shouldValidate: true });
    }
  }, [preselectedService, briefForm, bookingForm]);

  const onSubmitBrief = async (values: EnquiryFormValues) => {
    setSubmitState({ status: 'submitting' });
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok || !data?.ok) {
        setSubmitState({
          status: 'error',
          message:
            data?.error ||
            `Unable to submit your enquiry right now. Please try again or email ${STUDIO_EMAIL}.`,
        });
        return;
      }

      const gmailUrl = buildGmailComposeUrl(
        `[${data.referenceId}] Project Brief — ${values.service} (${values.name})`,
        [
          `Reference: ${data.referenceId}`,
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          `Company: ${values.company || 'N/A'}`,
          `Service: ${values.service}`,
          `Budget: ${values.budget}`,
          `Timeline: ${values.timeline}`,
          '',
          values.description,
        ].join('\n')
      );

      setSubmitState({
        status: 'success',
        message: data.message,
        referenceId: data.referenceId,
        gmailUrl,
      });
      briefForm.reset({
        name: '',
        email: '',
        company: '',
        service: values.service,
        budget: values.budget,
        timeline: values.timeline,
        description: '',
        website: '',
      });
    } catch {
      setSubmitState({
        status: 'error',
        message: `Network error while reaching our enquiry server. Please email ${STUDIO_EMAIL} directly.`,
      });
    }
  };

  const onSubmitBooking = async (values: BookingFormValues) => {
    setBookingState({ status: 'submitting' });
    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });

      const data = await response.json();

      if (!response.ok || !data?.ok) {
        setBookingState({
          status: 'error',
          message:
            data?.error ||
            `Could not reserve call slot. Please email ${STUDIO_EMAIL} directly.`,
        });
        return;
      }

      const gmailUrl = buildGmailComposeUrl(
        `[${data.referenceId}] 30-Min Discovery Call — ${values.date} (${values.timeSlot})`,
        [
          `Booking Reference: ${data.referenceId}`,
          `Name: ${values.name}`,
          `Client Email: ${values.email}`,
          `Requested Date: ${values.date}`,
          `Preferred 30-Min Slot: ${values.timeSlot}`,
          `Time Zone: ${values.timezone}`,
          `Topic / Service: ${values.topic}`,
          '',
          `Notes: ${values.notes || 'Looking forward to discussing our project.'}`,
        ].join('\n')
      );

      setBookingState({
        status: 'success',
        message: data.message,
        referenceId: data.referenceId,
        gmailUrl,
      });
      bookingForm.reset({
        name: '',
        email: '',
        date: values.date,
        timeSlot: values.timeSlot,
        timezone: values.timezone,
        topic: values.topic,
        notes: '',
        website: '',
      });
    } catch {
      setBookingState({
        status: 'error',
        message: `Network error while reserving slot. Please email ${STUDIO_EMAIL} directly.`,
      });
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Ignore clipboard permission failures gracefully
    }
  };

  const quickBookingGmailUrl = buildGmailComposeUrl(
    '30-Minute Discovery Call Request — PIXEL AGENCY',
    [
      'Hi Pixel Agency team,',
      '',
      'I would like to book a 30-minute discovery call.',
      'Preferred Date / Time:',
      'Time Zone:',
      'Project Focus:',
    ].join('\n')
  );

  const inputClass =
    'w-full rounded-sm border border-[#0a0a0d]/20 bg-[#ffffff] px-4 py-3 text-sm text-[#0a0a0d] placeholder:text-[#686d7b] transition-colors focus:border-[#0047ff] focus:outline-none';

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden section-pad hairline-t bg-[#ffffff]"
    >
      <div className="agency-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Gmail & Booking Info */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div className="space-y-5">
              <p className="text-eyebrow">11 · Project Enquiry &amp; Booking</p>
              <KineticHeading
                id="contact-heading"
                className="font-display text-[clamp(2.2rem,4.4vw,4rem)] font-extrabold leading-[0.98] tracking-tight text-[#0a0a0d]"
                segments={[
                  { text: "LET'S CREATE" },
                  { text: 'SOMETHING GREAT.', editorial: true, underline: true },
                ]}
              />
              <p className="max-w-md text-sm leading-relaxed text-[#434753] sm:text-base">
                Send a detailed brief or book a 30-minute discovery call—every request routes
                directly to our studio Gmail desk.
              </p>
            </div>

            <div className="space-y-6 rounded-lg border border-[#0a0a0d]/16 bg-[#f5f4ef] p-6 sm:p-8">
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#686d7b]">
                  Studio Gmail (Enquiries &amp; Bookings)
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${STUDIO_EMAIL}`}
                    className="inline-flex items-center gap-2 break-all font-display text-base font-semibold text-[#0a0a0d] hover:text-[#0047ff] sm:text-lg"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#0047ff]" aria-hidden="true" />
                    <span>{STUDIO_EMAIL}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex min-h-[34px] items-center gap-1.5 rounded-sm border border-[#0a0a0d]/25 bg-[#ffffff] px-2.5 font-mono text-[11px] uppercase tracking-wider text-[#434753] hover:border-[#0047ff] hover:text-[#0047ff]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3 w-3 text-[#0047ff]" />
                        <span className="text-[#0047ff]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-2 border-t border-[#0a0a0d]/12 pt-5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#686d7b]">
                  Discovery Call &amp; Marketplaces
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setTab('booking')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-sm bg-[#0047ff] px-4 text-xs font-semibold text-[#ffffff] transition-colors hover:bg-[#0035c7]"
                  >
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Book 30-Min Call</span>
                  </button>
                  <a
                    href={quickBookingGmailUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-sm border border-[#0a0a0d]/25 bg-[#ffffff] px-4 text-xs font-medium text-[#0a0a0d] hover:border-[#0047ff] hover:text-[#0047ff]"
                  >
                    <span>Book via Gmail</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={FIVERR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-sm border border-[#0a0a0d]/25 bg-[#ffffff] px-4 text-xs font-medium text-[#0a0a0d] hover:border-[#0047ff] hover:text-[#0047ff]"
                  >
                    <span>Fiverr</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.upwork.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-sm border border-[#0a0a0d]/25 bg-[#ffffff] px-4 text-xs font-medium text-[#0a0a0d] hover:border-[#0047ff] hover:text-[#0047ff]"
                  >
                    <span>Upwork</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="space-y-2 border-t border-[#0a0a0d]/12 pt-5">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#686d7b]">
                  Social Profiles
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#434753]">
                  <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0047ff]">
                    LinkedIn ↗
                  </a>
                  <a href="https://www.behance.net" target="_blank" rel="noopener noreferrer" className="hover:text-[#0047ff]">
                    Behance ↗
                  </a>
                  <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0047ff]">
                    Dribbble ↗
                  </a>
                  <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#0047ff]">
                    X / Twitter ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Tabbed Project Brief & 30-Min Booking Form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#0a0a0d]/16 bg-[#f5f4ef] p-6 sm:p-9">
              {/* Mode Switcher Tabs */}
              <div
                role="tablist"
                aria-label="Contact mode"
                className="mb-7 flex flex-wrap gap-2 border-b border-[#0a0a0d]/14 pb-5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={currentTab === 'brief'}
                  onClick={() => setTab('brief')}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-sm px-4 text-xs font-mono uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                    currentTab === 'brief'
                      ? 'bg-[#0a0a0d] font-semibold text-[#ffffff]'
                      : 'border border-[#0a0a0d]/20 bg-[#ffffff] text-[#434753] hover:border-[#0047ff] hover:text-[#0047ff]'
                  }`}
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Send Project Brief</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={currentTab === 'booking'}
                  onClick={() => setTab('booking')}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-sm px-4 text-xs font-mono uppercase tracking-wider whitespace-nowrap shrink-0 transition-colors ${
                    currentTab === 'booking'
                      ? 'bg-[#0047ff] font-semibold text-[#ffffff]'
                      : 'border border-[#0a0a0d]/20 bg-[#ffffff] text-[#434753] hover:border-[#0047ff] hover:text-[#0047ff]'
                  }`}
                >
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Book 30-Min Call</span>
                </button>
              </div>

              {currentTab === 'brief' ? (
                <form
                  onSubmit={briefForm.handleSubmit(onSubmitBrief)}
                  noValidate
                  className="space-y-6"
                >
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                    {...briefForm.register('website')}
                  />

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="contact-name" className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                        Name <span className="text-[#0047ff]">*</span>
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        placeholder="Alex Morgan"
                        className={inputClass}
                        aria-invalid={Boolean(briefForm.formState.errors.name)}
                        {...briefForm.register('name')}
                      />
                      {briefForm.formState.errors.name && (
                        <p role="alert" className="text-xs font-medium text-[#dc2626]">
                          {briefForm.formState.errors.name.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-email" className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                        Email <span className="text-[#0047ff]">*</span>
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        placeholder="alex@company.com"
                        className={inputClass}
                        aria-invalid={Boolean(briefForm.formState.errors.email)}
                        {...briefForm.register('email')}
                      />
                      {briefForm.formState.errors.email && (
                        <p role="alert" className="text-xs font-medium text-[#dc2626]">
                          {briefForm.formState.errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="contact-company" className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                        Company or Business Name
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        placeholder="Company / Brand Name"
                        className={inputClass}
                        {...briefForm.register('company')}
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-service" className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                        Service Required <span className="text-[#0047ff]">*</span>
                      </label>
                      <select
                        id="contact-service"
                        className={inputClass}
                        aria-invalid={Boolean(briefForm.formState.errors.service)}
                        {...briefForm.register('service')}
                      >
                        {SERVICES_DATA.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.number} — {s.title}
                          </option>
                        ))}
                        <option value="Full Creative Team / Multi-Service">
                          Multi-Service / Full Creative Team
                        </option>
                        <option value="Hire One Dedicated Expert">
                          Hire One Dedicated Expert
                        </option>
                      </select>
                      {briefForm.formState.errors.service && (
                        <p role="alert" className="text-xs font-medium text-[#dc2626]">
                          {briefForm.formState.errors.service.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="contact-budget" className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                        Project Budget <span className="text-[#0047ff]">*</span>
                      </label>
                      <select
                        id="contact-budget"
                        className={inputClass}
                        aria-invalid={Boolean(briefForm.formState.errors.budget)}
                        {...briefForm.register('budget')}
                      >
                        {BUDGET_OPTIONS.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                      {briefForm.formState.errors.budget && (
                        <p role="alert" className="text-xs font-medium text-[#dc2626]">
                          {briefForm.formState.errors.budget.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="contact-timeline" className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                        Project Timeline <span className="text-[#0047ff]">*</span>
                      </label>
                      <select
                        id="contact-timeline"
                        className={inputClass}
                        aria-invalid={Boolean(briefForm.formState.errors.timeline)}
                        {...briefForm.register('timeline')}
                      >
                        {TIMELINE_OPTIONS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                      {briefForm.formState.errors.timeline && (
                        <p role="alert" className="text-xs font-medium text-[#dc2626]">
                          {briefForm.formState.errors.timeline.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contact-description" className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                      Detailed Project Description <span className="text-[#0047ff]">*</span>
                    </label>
                    <textarea
                      id="contact-description"
                      rows={5}
                      placeholder="Share your goals, key deliverables, links to existing assets, and whether you prefer one specialist or a creative team..."
                      className={`${inputClass} resize-y`}
                      aria-invalid={Boolean(briefForm.formState.errors.description)}
                      {...briefForm.register('description')}
                    />
                    {briefForm.formState.errors.description && (
                      <p role="alert" className="text-xs font-medium text-[#dc2626]">
                        {briefForm.formState.errors.description.message}
                      </p>
                    )}
                  </div>

                  {submitState.status === 'success' && (
                    <div
                      role="status"
                      className="space-y-3 rounded-md border border-[#0f766e]/40 bg-[#ecfdf5] p-4 text-sm text-[#0a0a0d]"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0f766e]" aria-hidden="true" />
                        <div>
                          <p className="font-semibold text-[#0f766e]">
                            Project Brief Received ({submitState.referenceId})
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#434753]">
                            {submitState.message}
                          </p>
                        </div>
                      </div>
                      {submitState.gmailUrl && (
                        <a
                          href={submitState.gmailUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-2 rounded-sm bg-[#0047ff] px-4 text-xs font-semibold text-[#ffffff] hover:bg-[#0035c7]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send via Gmail to {STUDIO_EMAIL}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}

                  {submitState.status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-md border border-[#dc2626]/40 bg-[#fef2f2] p-4 text-sm text-[#0a0a0d]"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#dc2626]" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#dc2626]">Submission Not Completed</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#434753]">
                          {submitState.message}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-mono text-[11px] text-[#686d7b]">
                      Connected to {STUDIO_EMAIL} · Reply within 24 hours.
                    </p>

                    <MagneticButton
                      type="submit"
                      variant="primary"
                      disabled={submitState.status === 'submitting'}
                    >
                      {submitState.status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Sending Brief...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Project Brief</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </MagneticButton>
                  </div>
                </form>
              ) : (
                <form
                  onSubmit={bookingForm.handleSubmit(onSubmitBooking)}
                  noValidate
                  className="space-y-6"
                >
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                    {...bookingForm.register('website')}
                  />

                  <div className="rounded-sm border border-[#0047ff]/25 bg-[#ffffff] p-4 text-xs leading-relaxed text-[#434753]">
                    <span className="font-mono font-semibold text-[#0047ff]">
                      GMAIL BOOKING DESK · {STUDIO_EMAIL}
                    </span>
                    <p className="mt-1">
                      Reserve a 30-minute consultation slot below. Your booking request routes
                      directly to our Gmail desk for calendar confirmation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="booking-name" className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                        Your Name <span className="text-[#0047ff]">*</span>
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        placeholder="Alex Morgan"
                        className={inputClass}
                        aria-invalid={Boolean(bookingForm.formState.errors.name)}
                        {...bookingForm.register('name')}
                      />
                      {bookingForm.formState.errors.name && (
                        <p role="alert" className="text-xs font-medium text-[#dc2626]">
                          {bookingForm.formState.errors.name.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="booking-email" className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                        Email for Invite <span className="text-[#0047ff]">*</span>
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        placeholder="alex@company.com"
                        className={inputClass}
                        aria-invalid={Boolean(bookingForm.formState.errors.email)}
                        {...bookingForm.register('email')}
                      />
                      {bookingForm.formState.errors.email && (
                        <p role="alert" className="text-xs font-medium text-[#dc2626]">
                          {bookingForm.formState.errors.email.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <label htmlFor="booking-date" className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                        Preferred Date <span className="text-[#0047ff]">*</span>
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={minDate}
                        className={inputClass}
                        aria-invalid={Boolean(bookingForm.formState.errors.date)}
                        {...bookingForm.register('date')}
                      />
                      {bookingForm.formState.errors.date && (
                        <p role="alert" className="text-xs font-medium text-[#dc2626]">
                          {bookingForm.formState.errors.date.message}
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="booking-timezone" className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                        Time Zone <span className="text-[#0047ff]">*</span>
                      </label>
                      <select
                        id="booking-timezone"
                        className={inputClass}
                        aria-invalid={Boolean(bookingForm.formState.errors.timezone)}
                        {...bookingForm.register('timezone')}
                      >
                        {TIMEZONE_OPTIONS.map((tz) => (
                          <option key={tz} value={tz}>
                            {tz}
                          </option>
                        ))}
                      </select>
                      {bookingForm.formState.errors.timezone && (
                        <p role="alert" className="text-xs font-medium text-[#dc2626]">
                          {bookingForm.formState.errors.timezone.message}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <span className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                      30-Minute Time Slot <span className="text-[#0047ff]">*</span>
                    </span>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {TIME_SLOTS.map((slot) => {
                        const selected = bookingForm.watch('timeSlot') === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() =>
                              bookingForm.setValue('timeSlot', slot, { shouldValidate: true })
                            }
                            className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-sm border px-3 font-mono text-xs transition-colors ${
                              selected
                                ? 'border-[#0047ff] bg-[#0047ff] font-semibold text-[#ffffff]'
                                : 'border-[#0a0a0d]/20 bg-[#ffffff] text-[#0a0a0d] hover:border-[#0047ff]'
                            }`}
                          >
                            <Clock className="h-3 w-3" aria-hidden="true" />
                            <span>{slot}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="booking-topic" className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                      Call Topic / Service <span className="text-[#0047ff]">*</span>
                    </label>
                    <select
                      id="booking-topic"
                      className={inputClass}
                      aria-invalid={Boolean(bookingForm.formState.errors.topic)}
                      {...bookingForm.register('topic')}
                    >
                      {SERVICES_DATA.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.number} — {s.title}
                        </option>
                      ))}
                      <option value="Full Creative Team / Multi-Service">
                        Multi-Service / Full Creative Team
                      </option>
                      <option value="Hire One Dedicated Expert">
                        Hire One Dedicated Expert
                      </option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="booking-notes" className="block font-mono text-xs uppercase tracking-wider text-[#0a0a0d]">
                      Agenda or Links (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      placeholder="Website URL, product goals, or key questions you want to cover on the call..."
                      className={`${inputClass} resize-y`}
                      {...bookingForm.register('notes')}
                    />
                  </div>

                  {bookingState.status === 'success' && (
                    <div
                      role="status"
                      className="space-y-3 rounded-md border border-[#0f766e]/40 bg-[#ecfdf5] p-4 text-sm text-[#0a0a0d]"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0f766e]" aria-hidden="true" />
                        <div>
                          <p className="font-semibold text-[#0f766e]">
                            Discovery Call Request Recorded ({bookingState.referenceId})
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#434753]">
                            {bookingState.message}
                          </p>
                        </div>
                      </div>
                      {bookingState.gmailUrl && (
                        <a
                          href={bookingState.gmailUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-2 rounded-sm bg-[#0047ff] px-4 text-xs font-semibold text-[#ffffff] hover:bg-[#0035c7]"
                        >
                          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Send Booking via Gmail to {STUDIO_EMAIL}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}

                  {bookingState.status === 'error' && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-md border border-[#dc2626]/40 bg-[#fef2f2] p-4 text-sm text-[#0a0a0d]"
                    >
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#dc2626]" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#dc2626]">Booking Request Failed</p>
                        <p className="mt-1 text-xs leading-relaxed text-[#434753]">
                          {bookingState.message}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="font-mono text-[11px] text-[#686d7b]">
                      Invites confirmed via {STUDIO_EMAIL}
                    </p>

                    <MagneticButton
                      type="submit"
                      variant="accent"
                      disabled={bookingState.status === 'submitting'}
                    >
                      {bookingState.status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          <span>Reserving Slot...</span>
                        </>
                      ) : (
                        <>
                          <span>Confirm 30-Min Call</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </>
                      )}
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

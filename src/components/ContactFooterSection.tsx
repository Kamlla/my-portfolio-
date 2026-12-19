import {type FormEvent, useEffect, useState} from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Pencil,
  RotateCcw,
  Send,
} from 'lucide-react';
import {BUDGET_OPTIONS, PROJECT_TYPE_OPTIONS, SERVICES} from '../data/portfolioData';
import type {ContactDetails} from '../types/portfolio';

interface ContactFooterSectionProps {
  contactDetails: ContactDetails;
  onUpdateContactDetails: (next: ContactDetails) => void;
  onResetContactDetails: () => void;
  preselectedProjectType: string;
  preselectedBudget: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  budget: string;
  message: string;
  website: string; // honeypot
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  phone: '',
  projectType: 'Business Website',
  budget: '₹5,999 – ₹9,999',
  message: '',
  website: '',
};

function isSafeExternalUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function ContactFooterSection({
  contactDetails,
  onUpdateContactDetails,
  onResetContactDetails,
  preselectedProjectType,
  preselectedBudget,
}: ContactFooterSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<{
    type: 'success' | 'error';
    message: string;
    referenceId?: string;
  } | null>(null);
  const [editingDetails, setEditingDetails] = useState(false);

  useEffect(() => {
    if (preselectedProjectType || preselectedBudget) {
      setForm((prev) => ({
        ...prev,
        projectType: preselectedProjectType || prev.projectType,
        budget: preselectedBudget || prev.budget,
      }));
    }
  }, [preselectedProjectType, preselectedBudget]);

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (form.phone.trim() && !/^[+\d\s\-()]{7,20}$/.test(form.phone.trim())) {
      errors.phone = 'Please enter a valid phone number.';
    }
    if (form.message.trim().length < 10) {
      errors.message = 'Please share a brief overview of your project (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitResult(null);
    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        message?: string;
        referenceId?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok) {
        if (payload.fieldErrors) setFieldErrors(payload.fieldErrors);
        setSubmitResult({
          type: 'error',
          message: payload.error || 'Could not send your message. Please try again.',
        });
        return;
      }

      setSubmitResult({
        type: 'success',
        message: payload.message || 'Thank you! Your inquiry has been received.',
        referenceId: payload.referenceId,
      });
      setForm(INITIAL_FORM);
      setFieldErrors({});
    } catch {
      setSubmitResult({
        type: 'error',
        message: 'Network error while sending your message. Please check your connection and try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const digitsOnly = contactDetails.whatsappNumber.replace(/\D/g, '');
  const whatsappHref = digitsOnly ? `https://wa.me/${digitsOnly}` : '#contact';
  const linkedinHref = isSafeExternalUrl(contactDetails.linkedinUrl)
    ? contactDetails.linkedinUrl
    : '#contact';
  const instagramHref = isSafeExternalUrl(contactDetails.instagramUrl)
    ? contactDetails.instagramUrl
    : '#contact';

  const inputClass =
    'h-11 w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 text-sm text-[#0B0F19] placeholder:text-[#9CA3AF] transition-colors focus:border-[#1D4ED8] focus:outline-none dark:border-[#334155] dark:bg-[#07090E] dark:text-[#F8FAFC] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6]';

  return (
    <>
      {/* Contact Section */}
      <section
        id="contact"
        className="border-b border-[#E5E7EB] bg-white py-20 sm:py-24 dark:border-[#1F2937] dark:bg-[#0B0F17]"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Info & Editable Placeholders */}
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                Start a Conversation
              </p>
              <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[#0B0F19] sm:text-4xl dark:text-[#F8FAFC]">
                Let&rsquo;s Build Your Website
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                Share a few details about your goals, preferred timeline, and budget. I&rsquo;ll review your message and follow up to discuss the next steps.
              </p>

              <div className="mt-8 flex items-center justify-between border-t border-[#E5E7EB] pt-6 dark:border-[#1F2937]">
                <p className="text-xs font-medium text-[#6B7280] dark:text-[#94A3B8]">
                  Direct contact placeholders
                </p>
                <div className="flex items-center gap-2">
                  {editingDetails && (
                    <button
                      type="button"
                      onClick={onResetContactDetails}
                      className="inline-flex h-8 items-center gap-1 rounded-md px-2 text-xs font-medium text-[#4B5563] hover:bg-[#F3F4F6] dark:text-[#94A3B8] dark:hover:bg-[#151C29]"
                    >
                      <RotateCcw className="h-3 w-3" aria-hidden="true" />
                      Reset
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setEditingDetails((prev) => !prev)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#D1D5DB] px-2.5 text-xs font-medium text-[#0B0F19] hover:bg-[#F3F4F6] dark:border-[#334155] dark:text-[#F8FAFC] dark:hover:bg-[#151C29]"
                  >
                    <Pencil className="h-3 w-3" aria-hidden="true" />
                    {editingDetails ? 'Done' : 'Edit Details'}
                  </button>
                </div>
              </div>

              {editingDetails ? (
                <div className="mt-4 space-y-3 rounded-xl border border-[#E5E7EB] bg-[#FAFAFB] p-4 dark:border-[#1F2937] dark:bg-[#0F141E]">
                  <label className="block text-xs font-medium text-[#374151] dark:text-[#CBD5E1]">
                    Email Address
                    <input
                      type="email"
                      value={contactDetails.email}
                      onChange={(e) =>
                        onUpdateContactDetails({...contactDetails, email: e.target.value})
                      }
                      className={`${inputClass} mt-1 h-9 text-xs`}
                    />
                  </label>
                  <label className="block text-xs font-medium text-[#374151] dark:text-[#CBD5E1]">
                    WhatsApp Number (display)
                    <input
                      type="text"
                      value={contactDetails.whatsappDisplay}
                      onChange={(e) =>
                        onUpdateContactDetails({
                          ...contactDetails,
                          whatsappDisplay: e.target.value,
                          whatsappNumber: e.target.value.replace(/\D/g, ''),
                        })
                      }
                      className={`${inputClass} mt-1 h-9 text-xs`}
                    />
                  </label>
                  <label className="block text-xs font-medium text-[#374151] dark:text-[#CBD5E1]">
                    LinkedIn URL
                    <input
                      type="url"
                      value={contactDetails.linkedinUrl}
                      onChange={(e) =>
                        onUpdateContactDetails({
                          ...contactDetails,
                          linkedinUrl: e.target.value,
                          linkedinLabel: e.target.value.replace(/^https?:\/\//, ''),
                        })
                      }
                      className={`${inputClass} mt-1 h-9 text-xs`}
                    />
                  </label>
                  <label className="block text-xs font-medium text-[#374151] dark:text-[#CBD5E1]">
                    Instagram Handle
                    <input
                      type="text"
                      value={contactDetails.instagramLabel}
                      onChange={(e) => {
                        const val = e.target.value;
                        const handle = val.replace(/^@/, '').trim();
                        onUpdateContactDetails({
                          ...contactDetails,
                          instagramLabel: val,
                          instagramUrl: handle
                            ? `https://instagram.com/${encodeURIComponent(handle)}`
                            : 'https://instagram.com/',
                        });
                      }}
                      className={`${inputClass} mt-1 h-9 text-xs`}
                    />
                  </label>
                  <p className="text-[11px] text-[#6B7280] dark:text-[#94A3B8]">
                    Saved locally in your browser for preview. Update <span className="font-mono">src/data/portfolioData.ts</span> before final deployment.
                  </p>
                </div>
              ) : (
                <div className="mt-4 divide-y divide-[#E5E7EB] border-y border-[#E5E7EB] dark:divide-[#1F2937] dark:border-[#1F2937]">
                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Mail className="h-4 w-4 shrink-0 text-[#4B5563] group-hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:group-hover:text-[#60A5FA]" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs text-[#6B7280] dark:text-[#64748B]">Email</p>
                        <p className="truncate text-sm font-medium text-[#0B0F19] group-hover:text-[#1D4ED8] dark:text-[#F8FAFC] dark:group-hover:text-[#60A5FA]">
                          {contactDetails.email}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <MessageCircle className="h-4 w-4 shrink-0 text-[#4B5563] group-hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:group-hover:text-[#60A5FA]" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs text-[#6B7280] dark:text-[#64748B]">WhatsApp</p>
                        <p className="truncate text-sm font-medium text-[#0B0F19] tabular-nums group-hover:text-[#1D4ED8] dark:text-[#F8FAFC] dark:group-hover:text-[#60A5FA]">
                          {contactDetails.whatsappDisplay}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
                  </a>

                  <a
                    href={linkedinHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Linkedin className="h-4 w-4 shrink-0 text-[#4B5563] group-hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:group-hover:text-[#60A5FA]" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs text-[#6B7280] dark:text-[#64748B]">LinkedIn</p>
                        <p className="truncate text-sm font-medium text-[#0B0F19] group-hover:text-[#1D4ED8] dark:text-[#F8FAFC] dark:group-hover:text-[#60A5FA]">
                          {contactDetails.linkedinLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
                  </a>

                  <a
                    href={instagramHref}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#1D4ED8] dark:hover:text-[#60A5FA]"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <Instagram className="h-4 w-4 shrink-0 text-[#4B5563] group-hover:text-[#1D4ED8] dark:text-[#94A3B8] dark:group-hover:text-[#60A5FA]" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-xs text-[#6B7280] dark:text-[#64748B]">Instagram</p>
                        <p className="truncate text-sm font-medium text-[#0B0F19] group-hover:text-[#1D4ED8] dark:text-[#F8FAFC] dark:group-hover:text-[#60A5FA]">
                          {contactDetails.instagramLabel}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 opacity-60" aria-hidden="true" />
                  </a>
                </div>
              )}

              <p className="mt-5 text-xs text-[#6B7280] dark:text-[#94A3B8]">
                {contactDetails.locationLabel} · {contactDetails.availabilityNote}
              </p>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#E5E7EB] bg-[#FAFAFB] p-6 sm:p-8 dark:border-[#1F2937] dark:bg-[#0F141E]"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-medium text-[#0B0F19] dark:text-[#F8FAFC]"
                    >
                      Full Name <span className="text-[#1D4ED8] dark:text-[#60A5FA]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, name: e.target.value}));
                        if (fieldErrors.name) setFieldErrors((prev) => ({...prev, name: ''}));
                      }}
                      className={inputClass}
                    />
                    {fieldErrors.name && (
                      <p className="mt-1 text-xs text-[#DC2626] dark:text-[#F87171]">
                        {fieldErrors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-medium text-[#0B0F19] dark:text-[#F8FAFC]"
                    >
                      Email Address <span className="text-[#1D4ED8] dark:text-[#60A5FA]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, email: e.target.value}));
                        if (fieldErrors.email) setFieldErrors((prev) => ({...prev, email: ''}));
                      }}
                      className={inputClass}
                    />
                    {fieldErrors.email && (
                      <p className="mt-1 text-xs text-[#DC2626] dark:text-[#F87171]">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="mb-1.5 block text-sm font-medium text-[#0B0F19] dark:text-[#F8FAFC]"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="+91 00000 00000"
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, phone: e.target.value}));
                        if (fieldErrors.phone) setFieldErrors((prev) => ({...prev, phone: ''}));
                      }}
                      className={inputClass}
                    />
                    {fieldErrors.phone && (
                      <p className="mt-1 text-xs text-[#DC2626] dark:text-[#F87171]">
                        {fieldErrors.phone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-type"
                      className="mb-1.5 block text-sm font-medium text-[#0B0F19] dark:text-[#F8FAFC]"
                    >
                      Project Type
                    </label>
                    <select
                      id="contact-type"
                      name="projectType"
                      value={form.projectType}
                      onChange={(e) =>
                        setForm((prev) => ({...prev, projectType: e.target.value}))
                      }
                      className={inputClass}
                    >
                      {PROJECT_TYPE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-budget"
                      className="mb-1.5 block text-sm font-medium text-[#0B0F19] dark:text-[#F8FAFC]"
                    >
                      Project Budget
                    </label>
                    <select
                      id="contact-budget"
                      name="budget"
                      value={form.budget}
                      onChange={(e) => setForm((prev) => ({...prev, budget: e.target.value}))}
                      className={inputClass}
                    >
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-sm font-medium text-[#0B0F19] dark:text-[#F8FAFC]"
                    >
                      Project Details <span className="text-[#1D4ED8] dark:text-[#60A5FA]">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      placeholder="Tell me about your business, the pages you need, and your ideal launch window..."
                      value={form.message}
                      onChange={(e) => {
                        setForm((prev) => ({...prev, message: e.target.value}));
                        if (fieldErrors.message) setFieldErrors((prev) => ({...prev, message: ''}));
                      }}
                      className="w-full rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm leading-relaxed text-[#0B0F19] placeholder:text-[#9CA3AF] transition-colors focus:border-[#1D4ED8] focus:outline-none dark:border-[#334155] dark:bg-[#07090E] dark:text-[#F8FAFC] dark:placeholder:text-[#64748B] dark:focus:border-[#3B82F6]"
                    />
                    {fieldErrors.message && (
                      <p className="mt-1 text-xs text-[#DC2626] dark:text-[#F87171]">
                        {fieldErrors.message}
                      </p>
                    )}
                  </div>

                  {/* Honeypot field for spam bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      name="website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={form.website}
                      onChange={(e) => setForm((prev) => ({...prev, website: e.target.value}))}
                    />
                  </div>
                </div>

                {submitResult && (
                  <div
                    role={submitResult.type === 'error' ? 'alert' : 'status'}
                    className={`mt-5 flex items-start gap-3 rounded-xl border p-4 text-sm ${
                      submitResult.type === 'success'
                        ? 'border-[#16A34A]/30 bg-[#F0FDF4] text-[#166534] dark:border-[#22C55E]/30 dark:bg-[#052E16]/40 dark:text-[#86EFAC]'
                        : 'border-[#DC2626]/30 bg-[#FEF2F2] text-[#991B1B] dark:border-[#EF4444]/30 dark:bg-[#450A0A]/40 dark:text-[#FCA5A5]'
                    }`}
                  >
                    {submitResult.type === 'success' ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <div>
                      <p>{submitResult.message}</p>
                      {submitResult.referenceId && (
                        <p className="font-mono mt-1 text-xs opacity-80 tabular-nums">
                          Reference: {submitResult.referenceId}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs text-[#6B7280] dark:text-[#94A3B8]">
                    Submissions are validated on the server and ready for webhook/email forwarding.
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#1D4ED8] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1E40AF] disabled:cursor-not-allowed disabled:opacity-65 dark:bg-[#3B82F6] dark:text-[#07090E] dark:hover:bg-[#60A5FA]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {submitting ? 'Sending...' : 'Send Message'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#FAFAFB] py-14 dark:bg-[#07090E]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-10 border-b border-[#E5E7EB] pb-12 sm:grid-cols-2 lg:grid-cols-12 dark:border-[#1F2937]">
            <div className="lg:col-span-4">
              <a
                href="#top"
                className="font-display text-lg font-bold tracking-tight text-[#0B0F19] dark:text-[#F8FAFC]"
              >
                Kailash Sardar
              </a>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#4B5563] dark:text-[#94A3B8]">
                Freelance website developer helping businesses, startups, and entrepreneurs launch modern, responsive, and dependable websites.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href={`mailto:${contactDetails.email}`}
                  aria-label="Email Kailash Sardar"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:border-[#1F2937] dark:bg-[#0F141E] dark:text-[#94A3B8] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="WhatsApp"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:border-[#1F2937] dark:bg-[#0F141E] dark:text-[#94A3B8] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={linkedinHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:border-[#1F2937] dark:bg-[#0F141E] dark:text-[#94A3B8] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={instagramHref}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="Instagram"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white text-[#4B5563] transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] dark:border-[#1F2937] dark:bg-[#0F141E] dark:text-[#94A3B8] dark:hover:border-[#3B82F6] dark:hover:text-[#60A5FA]"
                >
                  <Instagram className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-semibold text-[#0B0F19] dark:text-[#F8FAFC]">
                Navigation
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563] dark:text-[#94A3B8]">
                {[
                  {label: 'About Me', href: '#about'},
                  {label: 'Services', href: '#services'},
                  {label: 'Skills', href: '#skills'},
                  {label: 'Projects', href: '#projects'},
                  {label: 'Process', href: '#process'},
                  {label: 'Pricing', href: '#pricing'},
                  {label: 'Contact', href: '#contact'},
                ].map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="transition-colors hover:text-[#0B0F19] hover:underline dark:hover:text-[#F8FAFC]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-semibold text-[#0B0F19] dark:text-[#F8FAFC]">
                Services
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563] dark:text-[#94A3B8]">
                {SERVICES.slice(0, 6).map((service) => (
                  <li key={service.index}>
                    <a
                      href="#services"
                      className="transition-colors hover:text-[#0B0F19] hover:underline dark:hover:text-[#F8FAFC]"
                    >
                      {service.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-semibold text-[#0B0F19] dark:text-[#F8FAFC]">
                Contact
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#4B5563] dark:text-[#94A3B8]">
                <li className="truncate">{contactDetails.email}</li>
                <li className="tabular-nums">{contactDetails.whatsappDisplay}</li>
                <li>{contactDetails.locationLabel}</li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-3 pt-8 text-xs text-[#6B7280] sm:flex-row sm:items-center dark:text-[#64748B]">
            <p>&copy; {new Date().getFullYear()} Kailash Sardar. All rights reserved.</p>
            <p>Sample projects and testimonials shown are placeholders awaiting final client content.</p>
          </div>
        </div>
      </footer>
    </>
  );
}

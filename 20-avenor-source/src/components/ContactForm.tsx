import React, { useEffect, useState } from 'react';
import { Check, Copy, Mail, Send } from 'lucide-react';
import { SERVICES_LIST } from '../data/avenorData';

interface ContactFormProps {
  defaultService?: string;
}

interface FormValues {
  name: string;
  email: string;
  service: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

export function ContactForm({ defaultService = '' }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    service: defaultService || SERVICES_LIST[0].title,
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedBrief, setSubmittedBrief] = useState<FormValues | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultService) {
      setValues((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  const validate = (v: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (v.name.trim().length < 2) {
      next.name = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (!v.service) {
      next.service = 'Please select a discipline.';
    }
    if (v.subject.trim().length < 3) {
      next.subject = 'Please add a short project subject.';
    }
    if (v.message.trim().length < 12) {
      next.message = 'Please share a few details about your goals (at least 12 characters).';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    setSubmittedBrief({ ...values });
  };

  const formatBriefText = (brief: FormValues) =>
    `AVENOR Enquiry Brief\nName: ${brief.name}\nEmail: ${brief.email}\nService: ${brief.service}\nSubject: ${brief.subject}\n\nMessage:\n${brief.message}`;

  const handleCopy = async () => {
    if (!submittedBrief) return;
    try {
      await navigator.clipboard.writeText(formatBriefText(submittedBrief));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  if (submittedBrief) {
    const mailtoHref = `mailto:studio@avenor.example?subject=${encodeURIComponent(
      `[AVENOR Enquiry] ${submittedBrief.subject}`
    )}&body=${encodeURIComponent(formatBriefText(submittedBrief))}`;

    return (
      <div className="rounded-xl border border-[#171717]/15 bg-white p-6 sm:p-8 text-[#171717] space-y-5">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#7A613E]">
          <Check className="w-4 h-4" />
          <span>Validated Enquiry Preview</span>
        </div>
        <h3 className="font-display text-3xl font-semibold">
          Thank you, {submittedBrief.name}.
        </h3>
        <p className="text-sm leading-relaxed text-[#454545]">
          Your enquiry details have been validated and formatted below. Because no live email server or CRM endpoint is configured in this standalone showcase, no email has been transmitted automatically.
        </p>

        <div className="rounded-lg bg-[#F7F5F0] border border-[#171717]/10 p-5 text-sm space-y-2">
          <div>
            <span className="font-semibold">Discipline:</span> {submittedBrief.service}
          </div>
          <div>
            <span className="font-semibold">Subject:</span> {submittedBrief.subject}
          </div>
          <div>
            <span className="font-semibold">Reply Email:</span> {submittedBrief.email}
          </div>
          <div className="pt-2 border-t border-[#171717]/10 text-[#454545] whitespace-pre-line">
            {submittedBrief.message}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={mailtoHref}
            className="min-h-[44px] px-5 py-2.5 rounded-md bg-[#171717] text-[#F7F5F0] text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 hover:bg-[#454545] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Open in Email Client</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] px-4 py-2.5 rounded-md border border-[#171717]/25 text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-2 hover:bg-[#171717]/5 transition-colors"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Brief' : 'Copy Summary'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmittedBrief(null);
              setValues({
                name: '',
                email: '',
                service: SERVICES_LIST[0].title,
                subject: '',
                message: '',
              });
            }}
            className="min-h-[44px] px-4 py-2.5 text-xs font-medium underline underline-offset-4 text-[#454545] hover:text-[#171717]"
          >
            Edit or Start New Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#171717]/15 bg-white p-6 sm:p-8 text-[#171717] space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-[#454545] mb-2">
            Full Name *
          </label>
          <input
            id="contact-name"
            type="text"
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Elena Rostova"
            aria-invalid={Boolean(errors.name)}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-md bg-[#F7F5F0] border border-[#171717]/18 text-sm text-[#171717] placeholder:text-[#454545]/60 focus:outline-none focus:border-[#171717]"
          />
          {errors.name && <p className="mt-1.5 text-xs text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wider text-[#454545] mb-2">
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="elena@studio.com"
            aria-invalid={Boolean(errors.email)}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-md bg-[#F7F5F0] border border-[#171717]/18 text-sm text-[#171717] placeholder:text-[#454545]/60 focus:outline-none focus:border-[#171717]"
          />
          {errors.email && <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="contact-service" className="block text-xs font-semibold uppercase tracking-wider text-[#454545] mb-2">
            Service Selection *
          </label>
          <select
            id="contact-service"
            value={values.service}
            onChange={(e) => handleChange('service', e.target.value)}
            aria-invalid={Boolean(errors.service)}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-md bg-[#F7F5F0] border border-[#171717]/18 text-sm text-[#171717] focus:outline-none focus:border-[#171717]"
          >
            {SERVICES_LIST.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
            <option value="Full Digital Flagship">Full Digital Flagship</option>
          </select>
          {errors.service && <p className="mt-1.5 text-xs text-red-700">{errors.service}</p>}
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wider text-[#454545] mb-2">
            Subject *
          </label>
          <input
            id="contact-subject"
            type="text"
            value={values.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
            placeholder="Autumn 2026 Flagship Launch"
            aria-invalid={Boolean(errors.subject)}
            className="w-full min-h-[44px] px-4 py-2.5 rounded-md bg-[#F7F5F0] border border-[#171717]/18 text-sm text-[#171717] placeholder:text-[#454545]/60 focus:outline-none focus:border-[#171717]"
          />
          {errors.subject && <p className="mt-1.5 text-xs text-red-700">{errors.subject}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-[#454545] mb-2">
          Project Details *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Tell us about your vision, timeline, and desired deliverables..."
          aria-invalid={Boolean(errors.message)}
          className="w-full px-4 py-3 rounded-md bg-[#F7F5F0] border border-[#171717]/18 text-sm text-[#171717] placeholder:text-[#454545]/60 focus:outline-none focus:border-[#171717] resize-y"
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-700">{errors.message}</p>}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-[#454545]">
          Client-side validated preview. Connect an API endpoint to route live emails.
        </p>
        <button
          type="submit"
          className="min-h-[46px] px-6 py-3 rounded-md bg-[#171717] text-[#F7F5F0] text-xs font-semibold uppercase tracking-[0.12em] inline-flex items-center justify-center gap-2 hover:bg-[#454545] transition-colors whitespace-nowrap shrink-0"
        >
          <span>Send Your Enquiry</span>
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>
    </form>
  );
}

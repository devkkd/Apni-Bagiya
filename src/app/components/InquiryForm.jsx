'use client';

import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
} from 'lucide-react';
import { SITE } from '../../data/siteData';

const FORMSUBMIT_ENDPOINT =
  'https://formsubmit.co/ajax/developmentkontentkraftdigital@gmail.com';

export default function InquiryForm({
  heading = 'Send us a quick note',
  subheading = 'Share your requirement and our team will receive it by email and get back to you shortly.',
  contextLabel = 'Enquiry',
  fields = ['name', 'phone', 'city', 'requirement', 'message'],
  requirementOptions = [
    'Home Packs (1 kg / 2 kg / 5 kg)',
    'Nursery / Bulk Bags (25 kg / 50 kg)',
    'Dealership / Distribution',
    'Export Enquiry',
    'General Gardening Question',
  ],
  submitLabel = 'Send Enquiry',
}) {
  const initialForm = {
    name: '',
    phone: '',
    email: '',
    city: '',
    company: '',
    requirement: requirementOptions[0] || '',
    quantity: '',
    message: '',
    website: '', // honeypot
  };

  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [statusMsg, setStatusMsg] = useState('');
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('');

  const update = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
    if (status === 'error') {
      setStatus('idle');
      setStatusMsg('');
    }
  };

  const buildWhatsappUrl = (data) => {
    const lines = [
      `Namaste Apni Bagiya (${contextLabel})`,
      data.name && `Name: ${data.name}`,
      data.company && `Company / Nursery: ${data.company}`,
      data.phone && `Phone: ${data.phone}`,
      data.email && `Email: ${data.email}`,
      data.city && `City / Country: ${data.city}`,
      fields.includes('requirement') && data.requirement && `Requirement: ${data.requirement}`,
      data.quantity && `Estimated Quantity: ${data.quantity}`,
      data.message && `Message: ${data.message}`,
    ].filter(Boolean);

    return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Silent drop if bot fills honeypot
    if (form.website.trim()) {
      setStatus('success');
      setStatusMsg('Thank you! Your enquiry has been sent.');
      setForm(initialForm);
      return;
    }

    setStatus('submitting');
    setStatusMsg('');

    const payload = {
      _subject: `[Apni Bagiya] ${contextLabel} — ${form.name}`,
      _template: 'table',
      _captcha: 'false',
      _honey: '',
      'Enquiry Type': contextLabel,
      'Full Name': form.name,
      'Phone / WhatsApp': form.phone,
      ...(form.email ? { Email: form.email } : {}),
      ...(form.company ? { 'Company / Nursery': form.company } : {}),
      ...(form.city ? { 'City / State / Country': form.city } : {}),
      ...(fields.includes('requirement') && form.requirement
        ? { Requirement: form.requirement }
        : {}),
      ...(form.quantity ? { 'Estimated Quantity': form.quantity } : {}),
      ...(form.message ? { Message: form.message } : {}),
    };

    const whatsappUrl = buildWhatsappUrl(form);

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || data.success === 'false' || data.success === false) {
        setLastWhatsappUrl(whatsappUrl);
        setStatus('error');
        setStatusMsg(
          data.message ||
            'Could not send your enquiry right now. Please try again or use WhatsApp.'
        );
        return;
      }

      setLastWhatsappUrl(whatsappUrl);
      setStatus('success');
      setStatusMsg(
        'Thank you! Your enquiry has been sent to our team. We will get back to you soon.'
      );
      setForm(initialForm);
    } catch {
      setLastWhatsappUrl(whatsappUrl);
      setStatus('error');
      setStatusMsg('Network error. Please check your connection and try again.');
    }
  };

  const inputCls =
    'w-full rounded-xl border border-line bg-paper px-4 py-3 text-[0.92rem] text-ink placeholder:text-mute/70 transition focus:border-forest focus:bg-white focus:outline-none disabled:opacity-60';
  const labelCls =
    'mb-1.5 block text-[0.74rem] font-semibold uppercase tracking-[0.14em] text-ink/75';
  const fieldIdPrefix = contextLabel.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-line bg-white p-7 sm:p-9"
    >
      <h2 className="font-display text-[1.75rem] font-medium leading-tight text-ink">
        {heading}
      </h2>
      <p className="mt-2 text-[0.9rem] leading-7 text-mute">{subheading}</p>

      {/* Hidden honeypot for spam bots */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={form.website}
        onChange={update('website')}
        className="hidden"
        aria-hidden="true"
      />

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        {fields.includes('name') && (
          <div>
            <label htmlFor={`${fieldIdPrefix}-name`} className={labelCls}>Full Name *</label>
            <input
              id={`${fieldIdPrefix}-name`}
              required
              disabled={status === 'submitting'}
              type="text"
              placeholder="e.g. Rajesh Patel"
              value={form.name}
              onChange={update('name')}
              className={inputCls}
            />
          </div>
        )}

        {fields.includes('company') && (
          <div>
            <label htmlFor={`${fieldIdPrefix}-company`} className={labelCls}>Company / Nursery</label>
            <input
              id={`${fieldIdPrefix}-company`}
              disabled={status === 'submitting'}
              type="text"
              placeholder="Optional"
              value={form.company}
              onChange={update('company')}
              className={inputCls}
            />
          </div>
        )}

        {fields.includes('phone') && (
          <div>
            <label htmlFor={`${fieldIdPrefix}-phone`} className={labelCls}>Phone / WhatsApp *</label>
            <input
              id={`${fieldIdPrefix}-phone`}
              required
              disabled={status === 'submitting'}
              type="tel"
              placeholder="+91 ..."
              value={form.phone}
              onChange={update('phone')}
              className={inputCls}
            />
          </div>
        )}

        {fields.includes('email') && (
          <div>
            <label htmlFor={`${fieldIdPrefix}-email`} className={labelCls}>Email Address</label>
            <input
              id={`${fieldIdPrefix}-email`}
              disabled={status === 'submitting'}
              type="email"
              placeholder="name@example.com"
              value={form.email}
              onChange={update('email')}
              className={inputCls}
            />
          </div>
        )}

        {fields.includes('city') && (
          <div>
            <label htmlFor={`${fieldIdPrefix}-city`} className={labelCls}>City / State / Country</label>
            <input
              id={`${fieldIdPrefix}-city`}
              disabled={status === 'submitting'}
              type="text"
              placeholder="e.g. Ahmedabad, Gujarat"
              value={form.city}
              onChange={update('city')}
              className={inputCls}
            />
          </div>
        )}

        {fields.includes('quantity') && (
          <div>
            <label htmlFor={`${fieldIdPrefix}-qty`} className={labelCls}>Estimated Quantity</label>
            <input
              id={`${fieldIdPrefix}-qty`}
              disabled={status === 'submitting'}
              type="text"
              placeholder="e.g. 50 bags / 5 tonnes"
              value={form.quantity}
              onChange={update('quantity')}
              className={inputCls}
            />
          </div>
        )}

        {fields.includes('requirement') && (
          <div className="sm:col-span-2">
            <label htmlFor={`${fieldIdPrefix}-req`} className={labelCls}>What are you looking for?</label>
            <select
              id={`${fieldIdPrefix}-req`}
              disabled={status === 'submitting'}
              value={form.requirement}
              onChange={update('requirement')}
              className={inputCls}
            >
              {requirementOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {fields.includes('message') && (
          <div className="sm:col-span-2">
            <label htmlFor={`${fieldIdPrefix}-msg`} className={labelCls}>Message / Details</label>
            <textarea
              id={`${fieldIdPrefix}-msg`}
              disabled={status === 'submitting'}
              rows={4}
              placeholder="Tell us about your garden, crop, or order requirement..."
              value={form.message}
              onChange={update('message')}
              className={inputCls}
            />
          </div>
        )}
      </div>

      {/* Feedback messages */}
      {status === 'success' && (
        <div
          role="status"
          className="mt-6 flex flex-col gap-3 rounded-xl border border-forest/25 bg-sage-soft p-4 text-[0.88rem] text-forest-deep sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="inline-flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" strokeWidth={2} aria-hidden="true" />
            <span>{statusMsg}</span>
          </span>
          {lastWhatsappUrl && (
            <a
              href={lastWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-forest underline underline-offset-4 hover:text-forest-deep"
            >
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              Also send on WhatsApp
            </a>
          )}
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className="mt-6 flex flex-col gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-[0.87rem] text-red-800"
        >
          <span className="inline-flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" strokeWidth={2} aria-hidden="true" />
            <span>{statusMsg}</span>
          </span>
          {lastWhatsappUrl && (
            <a
              href={lastWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-6 inline-flex w-fit items-center gap-1.5 font-semibold text-red-900 underline underline-offset-4"
            >
              <MessageCircle className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              Send via WhatsApp instead
            </a>
          )}
        </div>
      )}

      <div className="mt-7 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-forest-deep px-7 py-3.5 text-[0.9rem] font-semibold text-white transition hover:bg-forest disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} aria-hidden="true" />
              Sending...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
              {submitLabel}
            </>
          )}
        </button>
      </div>
    </form>
  );
}

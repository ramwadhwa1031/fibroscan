import React, { useState } from 'react';
import { Calendar, CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '@/data/business';

export const ContactForm: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'whatsapp' | 'formspree' | null>(null);
  const [lastWaUrl, setLastWaUrl] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    setError('');

    const endpoint = BUSINESS.placeholders.formspreeEndpoint;
    if (endpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            phone: phone.trim(),
            preferredDate,
            preferredTime,
            message: message.trim(),
            sourcePage: 'Contact Page',
          }),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('formspree');
      } catch {
        setError('Could not reach the form endpoint. Please call +91 84276 43831 or continue via WhatsApp.');
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const url = buildWhatsAppUrl({
      name: name.trim(),
      phone: phone.trim(),
      preferredDate,
      preferredTime,
      message: message.trim(),
      sourcePage: 'Contact Page',
    });
    setLastWaUrl(url);
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.assign(url);
    }
    setStatus('whatsapp');
  };

  if (status) {
    return (
      <div className="rounded-[1.75rem] border border-botanical/15 bg-ivory-light p-8 text-center sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-botanical/10 text-botanical">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="mt-5 font-serif text-3xl text-botanical-deep">
          {status === 'whatsapp' ? 'WhatsApp Enquiry Opened' : 'Request Submitted'}
        </h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-charcoal-soft">
          {status === 'whatsapp'
            ? 'Please review and tap Send in WhatsApp so our Mohali desk receives your details.'
            : 'Thank you. Our desk will reach out with available slots and preparation guidance.'}
        </p>
        <p className="mt-3 text-[13px] font-medium text-charcoal-muted">
          Reminder: an online enquiry is not a confirmed appointment until the centre confirms.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <a
            href={lastWaUrl || buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <MessageCircle className="h-4 w-4 text-champagne-light" /> Open WhatsApp
          </a>
          <a href={BUSINESS.phoneHref} className="btn-outline">
            <Phone className="h-4 w-4" /> Call {BUSINESS.phoneShort}
          </a>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-[1.75rem] border border-botanical/15 bg-ivory-light p-6 shadow-editorial sm:p-9"
      noValidate
    >
      <div>
        <span className="eyebrow">Appointment Request</span>
        <h2 className="mt-3 font-serif text-[2rem] leading-tight text-botanical-deep">
          Send an Enquiry
        </h2>
        <p className="mt-2 text-[14.5px] leading-relaxed text-charcoal-soft">
          {BUSINESS.placeholders.formspreeEndpoint
            ? 'Complete the details below and our centre will respond to confirm availability.'
            : 'Because this website runs statically without a server database, submitting this form opens a pre-filled WhatsApp enquiry addressed directly to our centre.'}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal-soft">
            Full Name *
          </span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="mt-1.5 w-full rounded-xl border border-botanical/20 bg-white/80 px-4 py-3 text-[15px] text-charcoal transition focus:border-botanical focus:bg-white"
          />
        </label>

        <label className="block">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal-soft">
            Phone Number *
          </span>
          <input
            type="tel"
            name="phone"
            autoComplete="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="mt-1.5 w-full rounded-xl border border-botanical/20 bg-white/80 px-4 py-3 text-[15px] text-charcoal transition focus:border-botanical focus:bg-white"
          />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal-soft">
            Preferred Date
          </span>
          <input
            type="date"
            name="preferredDate"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-botanical/20 bg-white/80 px-4 py-3 text-[15px] text-charcoal transition focus:border-botanical focus:bg-white"
          />
        </label>

        <label className="block">
          <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal-soft">
            Preferred Time (preference only)
          </span>
          <select
            name="preferredTime"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-botanical/20 bg-white/80 px-4 py-3 text-[15px] text-charcoal transition focus:border-botanical focus:bg-white"
          >
            <option value="">Flexible</option>
            <option value="Morning (preference only)">Morning</option>
            <option value="Afternoon (preference only)">Afternoon</option>
            <option value="Evening (preference only)">Evening</option>
          </select>
        </label>
      </div>

      <label className="block">
        <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal-soft">
          Message
        </span>
        <textarea
          name="message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask about available appointment slots, fasting instructions, or directions in Mohali."
          className="mt-1.5 w-full resize-none rounded-xl border border-botanical/20 bg-white/80 px-4 py-3 text-[15px] text-charcoal transition focus:border-botanical focus:bg-white"
        />
      </label>

      {error && (
        <p role="alert" className="rounded-xl border border-red-800/20 bg-red-50 px-4 py-2.5 text-[13.5px] font-medium text-red-900">
          {error}
        </p>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button type="submit" disabled={submitting} className="btn-primary flex-1 disabled:opacity-60">
          {BUSINESS.placeholders.formspreeEndpoint ? (
            <>
              <Calendar className="h-4 w-4" />
              {submitting ? 'Sending...' : 'Request Appointment'}
            </>
          ) : (
            <>
              <MessageCircle className="h-4 w-4" />
              Send Enquiry on WhatsApp
            </>
          )}
        </button>
        <a href={BUSINESS.phoneHref} className="btn-outline">
          <Phone className="h-4 w-4" /> Call Centre
        </a>
      </div>
    </form>
  );
};

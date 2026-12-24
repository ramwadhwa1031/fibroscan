import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '@/data/business';
import { setSmoothScrollPaused } from '@/scripts/motion';

const POPUP_DISMISSED_KEY = 'tfd_popup_closed';

/**
 * Appointment Request Popup:
 * - Fields: Name, Phone, Preferred Date, Message
 * - Opens from every Book button
 * - Auto-opens ONCE after 45s OR 50% scroll; never again in that session once closed
 * - Submits to WhatsApp with pre-filled message
 */
export const AppointmentSheet: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [lastWaUrl, setLastWaUrl] = useState('');
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const wasDismissed = () => {
    try {
      return window.sessionStorage.getItem(POPUP_DISMISSED_KEY) === '1';
    } catch {
      return false;
    }
  };

  const markDismissed = () => {
    try {
      window.sessionStorage.setItem(POPUP_DISMISSED_KEY, '1');
    } catch {
      // ignore storage errors
    }
  };

  useEffect(() => {
    const openManually = (e: Event) => {
      const topic = (e as CustomEvent<{ topic?: string }>).detail?.topic;
      if (topic) setMessage(`Enquiry about ${topic}`);
      setSubmitted(false);
      setError('');
      setOpen(true);
    };

    const handleClick = (e: MouseEvent) => {
      const trigger = (e.target as HTMLElement | null)?.closest('[data-open-appointment]') as HTMLElement | null;
      if (trigger) {
        e.preventDefault();
        const topic = trigger.getAttribute('data-topic') || undefined;
        window.dispatchEvent(new CustomEvent('tfd:open-booking', { detail: { topic } }));
      }
    };

    window.addEventListener('tfd:open-booking', openManually);
    document.addEventListener('click', handleClick);

    // Auto-open once per session after 45s OR 50% scroll
    let triggered = false;
    const autoTrigger = () => {
      if (triggered || wasDismissed()) return;
      triggered = true;
      markDismissed();
      setOpen(true);
    };

    const timer = window.setTimeout(autoTrigger, 45000);
    const onScroll = () => {
      if (triggered || wasDismissed()) return;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      if (window.scrollY / maxScroll >= 0.5) {
        autoTrigger();
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('tfd:open-booking', openManually);
      document.removeEventListener('click', handleClick);
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!open) {
      setSmoothScrollPaused(false);
      return;
    }
    setSmoothScrollPaused(true);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 80);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      setSmoothScrollPaused(false);
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const handleClose = () => {
    markDismissed();
    setOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (phone.replace(/\D/g, '').length < 10) {
      setError('Please enter a valid phone number.');
      return;
    }
    setError('');
    markDismissed();

    const url = buildWhatsAppUrl({
      name: name.trim(),
      phone: phone.trim(),
      preferredDate,
      message: message.trim(),
    });
    setLastWaUrl(url);
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) {
      window.location.assign(url);
    }
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[120] flex items-end justify-center lg:items-center lg:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            onClick={handleClose}
            className="absolute inset-0 bg-botanical-deep/58 backdrop-blur-[5px]"
          />

          <motion.div
            initial={{ y: '100%', opacity: 0.9 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0.85 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[92dvh] w-full max-w-[490px] overflow-y-auto rounded-t-[2rem] bg-ivory-light px-6 pb-[calc(1.75rem+env(safe-area-inset-bottom,0px))] pt-4 text-charcoal shadow-sheet lg:rounded-[2rem] lg:px-8 lg:pb-8 lg:pt-7"
          >
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-stone/80 lg:hidden" aria-hidden="true" />

            <div className="flex items-start justify-between gap-4 border-b border-botanical/12 pb-4">
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-botanical/75">
                  Phase 11 · Mohali
                </p>
                <h2 id="booking-modal-title" className="mt-1 font-serif text-[1.9rem] leading-tight text-botanical-deep">
                  Book an Appointment
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={handleClose}
                aria-label="Close appointment popup"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-botanical/18 bg-ivory text-botanical-deep transition hover:bg-sage active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-botanical/12 text-botanical">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h3 className="mt-4 font-serif text-2xl text-botanical-deep">WhatsApp Ready</h3>
                <p className="mx-auto mt-2 max-w-sm text-[14.5px] leading-relaxed text-charcoal-soft">
                  Tap Send in WhatsApp to share your request. This is an appointment request, not a confirmed booking.
                </p>
                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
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
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
                <label className="block">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal-soft">
                    Name *
                  </span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-botanical/22 bg-white/75 px-4 py-3 text-[15px] text-charcoal placeholder:text-charcoal-muted/60 focus:border-botanical focus:bg-white"
                  />
                </label>

                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal-soft">
                      Phone *
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="mt-1.5 w-full rounded-xl border border-botanical/22 bg-white/75 px-4 py-3 text-[15px] text-charcoal placeholder:text-charcoal-muted/60 focus:border-botanical focus:bg-white"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal-soft">
                      Preferred Date
                    </span>
                    <input
                      type="date"
                      name="preferredDate"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-botanical/22 bg-white/75 px-4 py-3 text-[15px] text-charcoal focus:border-botanical focus:bg-white"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-charcoal-soft">
                    Message
                  </span>
                  <textarea
                    name="message"
                    rows={2}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Any question about fasting or visiting Phase 11..."
                    className="mt-1.5 w-full resize-none rounded-xl border border-botanical/22 bg-white/75 px-4 py-3 text-[15px] text-charcoal placeholder:text-charcoal-muted/60 focus:border-botanical focus:bg-white"
                  />
                </label>

                {error && (
                  <p role="alert" className="rounded-xl border border-red-800/20 bg-red-50 px-3.5 py-2.5 text-[13px] font-medium text-red-900">
                    {error}
                  </p>
                )}

                <button type="submit" className="btn-primary w-full">
                  <MessageCircle className="h-4 w-4 text-champagne-light" />
                  Request via WhatsApp
                </button>

                <p className="text-center text-[12px] leading-relaxed text-charcoal-muted">
                  This is an <strong className="font-semibold text-charcoal-soft">appointment request, not a confirmed booking</strong>. Call{' '}
                  <a href={BUSINESS.phoneHref} className="font-semibold text-botanical underline decoration-champagne/60 underline-offset-2">
                    {BUSINESS.phoneDisplay}
                  </a>{' '}
                  for immediate confirmation.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Instagram,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND_INFO } from '../data/catalog';
import { Reveal } from '../components/ui/Reveal';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    document.title = 'Contact Us — SSM INFOTECH | Moradabad, India';
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus('idle');
    setFeedback('');

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name,
          email,
          phone,
          subject,
          message,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not send message.');
      }

      setStatus('success');
      setFeedback(data.message || 'Your message has been saved.');
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error
          ? `${err.message} (Ensure the local Express API is running via "npm run dev".)`
          : 'Unable to reach local contact API.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#101827] pt-24 pb-24 text-white">
      {/* Animated Header */}
      <section className="relative overflow-hidden py-16 tech-grid-dark">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 h-96 w-96 rounded-full bg-[#087FD1]/25 blur-[130px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#16B9E9]/20 blur-[130px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#16B9E9]/35 bg-[#16B9E9]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#16B9E9]">
            Contact SSM INFOTECH
          </span>
          <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Let&apos;s Find the Right Laptop for You
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">
            Reach out for new or refurbished laptop recommendations, single-unit pricing, or wholesale inquiries
            in Moradabad, India.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Contact Cards + Map Placeholder */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="rounded-3xl border border-white/10 bg-[#162238]/75 p-7 backdrop-blur-md">
                <h2 className="font-display text-xl font-bold text-white">
                  Direct Channels &amp; Placeholders
                </h2>
                <p className="mt-1.5 text-xs text-slate-400">
                  Editable placeholder fields below can be updated with verified showroom phone, email, and
                  WhatsApp numbers.
                </p>

                <div className="mt-6 space-y-4 text-sm">
                  <div className="flex items-start gap-3.5">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#16B9E9]" />
                    <div>
                      <p className="font-semibold text-white">{BRAND_INFO.location}</p>
                      <p className="text-xs text-slate-400">{BRAND_INFO.addressPlaceholder}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#16B9E9]" />
                    <div>
                      <p className="font-semibold text-white">Phone (Placeholder)</p>
                      <p className="text-xs text-slate-400">{BRAND_INFO.phonePlaceholder}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#16B9E9]" />
                    <div>
                      <p className="font-semibold text-white">WhatsApp (Placeholder)</p>
                      <a
                        href={BRAND_INFO.whatsappPlaceholder}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-[#16B9E9] hover:underline"
                      >
                        {BRAND_INFO.whatsappLabelPlaceholder}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#16B9E9]" />
                    <div>
                      <p className="font-semibold text-white">Email (Placeholder)</p>
                      <p className="text-xs text-slate-400">{BRAND_INFO.emailPlaceholder}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Instagram className="mt-0.5 h-5 w-5 shrink-0 text-[#16B9E9]" />
                    <div>
                      <p className="font-semibold text-white">Instagram</p>
                      <a
                        href={BRAND_INFO.instagramUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-xs text-[#16B9E9] hover:underline"
                      >
                        {BRAND_INFO.instagramHandle}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#16B9E9]" />
                    <div>
                      <p className="font-semibold text-white">Business Hours</p>
                      <p className="text-xs text-slate-400">{BRAND_INFO.hoursPlaceholder}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Google Maps Embed Placeholder */}
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-3xl border border-[#16B9E9]/30 bg-[#0d1422] p-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#16B9E9]">
                    Google Maps Embed Placeholder
                  </span>
                  <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] text-slate-300">
                    Moradabad, IN
                  </span>
                </div>
                <div className="mt-4 flex h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-[#16B9E9]/35 bg-[#101827]/90 p-6 text-center tech-grid-dark">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#16B9E9]/15 text-[#16B9E9] animate-pulse-ring">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <p className="mt-3 font-display text-sm font-bold text-white">
                    SSM INFOTECH — Moradabad, Uttar Pradesh
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-slate-400">
                    Drop your verified Google Maps Embed iframe URL here when exact showroom coordinates are
                    supplied.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#16B9E9]/30 bg-[#162238]/85 p-7 shadow-2xl backdrop-blur-xl sm:p-10">
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Send Us a Message
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Questions about a specific configuration, refurbished grading, or wholesale pricing? Send your
                message below.
              </p>

              {status === 'success' ? (
                <div className="mt-8 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                  <h3 className="mt-4 font-display text-xl font-bold text-white">Message Recorded</h3>
                  <p className="mt-2 text-sm text-slate-300">{feedback}</p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-6 cursor-pointer rounded-full bg-[#087FD1] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#16B9E9]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-name" className="mb-1.5 block text-xs font-semibold text-slate-300">
                        Name *
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl border border-white/15 bg-[#101827] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#16B9E9] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-phone" className="mb-1.5 block text-xs font-semibold text-slate-300">
                        Phone *
                      </label>
                      <input
                        id="c-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full rounded-xl border border-white/15 bg-[#101827] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#16B9E9] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="c-email" className="mb-1.5 block text-xs font-semibold text-slate-300">
                        Email *
                      </label>
                      <input
                        id="c-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-white/15 bg-[#101827] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#16B9E9] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="c-subject" className="mb-1.5 block text-xs font-semibold text-slate-300">
                        Subject *
                      </label>
                      <input
                        id="c-subject"
                        type="text"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="e.g., Refurbished ThinkPad Availability"
                        className="w-full rounded-xl border border-white/15 bg-[#101827] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#16B9E9] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="c-message" className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Message *
                    </label>
                    <textarea
                      id="c-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can SSM INFOTECH assist you today?"
                      className="w-full rounded-xl border border-white/15 bg-[#101827] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#16B9E9] focus:outline-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-200">
                      {feedback}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0756A5] via-[#087FD1] to-[#16B9E9] py-3.5 text-sm font-bold text-white shadow-[0_10px_30px_rgba(22,185,233,0.35)] transition-all hover:brightness-110 disabled:opacity-60"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" /> Submit
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { Building2, CheckCircle2, Loader2, PackageCheck, Send, Truck, Users } from 'lucide-react';
import { Reveal } from '../components/ui/Reveal';

export function WholesalePage() {
  const [name, setName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState<number>(10);
  const [requirements, setRequirements] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    document.title = 'Wholesale & Bulk Orders — SSM INFOTECH';
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus('idle');
    setFeedback('');

    try {
      const response = await fetch('/api/wholesale', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          businessName,
          email,
          phone,
          quantity,
          requirements,
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not submit wholesale enquiry.');
      }

      setStatus('success');
      setFeedback(data.message || 'Wholesale enquiry received.');
      setName('');
      setBusinessName('');
      setEmail('');
      setPhone('');
      setQuantity(10);
      setRequirements('');
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error
          ? `${err.message} (Ensure the local Express API is running via "npm run dev".)`
          : 'Unable to connect to local wholesale API.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#101827] pt-24 pb-24 text-white">
      {/* Header */}
      <section className="relative overflow-hidden py-16 tech-grid-dark">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-10 h-96 w-96 rounded-full bg-[#16B9E9]/20 blur-[140px]"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#16B9E9]/35 bg-[#16B9E9]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#16B9E9]">
            SSM INFOTECH Wholesale Desk
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            SMARTER TECHNOLOGY. BETTER WHOLESALE DEALS.
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300">
            Dedicated laptop supply for dealers, IT resellers, coaching centers, startups, and enterprise
            procurement teams across Moradabad and India.
          </p>
        </div>
      </section>

      <div className="mx-auto mt-6 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Pillars */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="overflow-hidden rounded-3xl border border-[#16B9E9]/25 bg-[#162238] p-2">
                <img
                  src="/images/laptop-wholesale-fleet.jpg"
                  alt="SSM INFOTECH Bulk Laptop Supply"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              </div>
            </Reveal>

            {[
              {
                icon: PackageCheck,
                title: 'Bulk Laptop Purchasing',
                text: 'Source uniform batches of refurbished business laptops or brand-new systems tailored to your deployment size.',
              },
              {
                icon: Users,
                title: 'Dealer & Reseller Enquiries',
                text: 'Consistent lot grading, transparent pricing tiers, and responsive coordination for regional hardware partners.',
              },
              {
                icon: Building2,
                title: 'Business Laptop Requirements',
                text: 'Specify RAM, SSD, screen size, and processor requirements for offices, labs, or remote teams.',
              },
              {
                icon: Truck,
                title: 'Structured Dispatch Coordination',
                text: 'Pre-dispatch inspection summaries and clear communication from Moradabad.',
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#162238]/60 p-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#16B9E9]/15 text-[#16B9E9]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="font-display text-base font-bold text-white">{item.title}</h2>
                      <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Right Conversion Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#16B9E9]/30 bg-[#162238]/85 p-7 shadow-2xl backdrop-blur-xl sm:p-10">
              <h2 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                Wholesale &amp; Bulk Quotation Form
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Tell us your unit count and target specifications. Submissions are stored locally in the demo
                SQLite database when the Express server is running.
              </p>

              {status === 'success' ? (
                <div className="mt-8 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-8 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                  <h3 className="mt-4 font-display text-xl font-bold text-white">
                    Wholesale Enquiry Recorded
                  </h3>
                  <p className="mt-2 text-sm text-slate-300">{feedback}</p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-6 cursor-pointer rounded-full bg-[#087FD1] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#16B9E9]"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ws-name" className="mb-1.5 block text-xs font-semibold text-slate-300">
                        Name *
                      </label>
                      <input
                        id="ws-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-white/15 bg-[#101827] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#16B9E9] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="ws-business"
                        className="mb-1.5 block text-xs font-semibold text-slate-300"
                      >
                        Business Name *
                      </label>
                      <input
                        id="ws-business"
                        type="text"
                        required
                        value={businessName}
                        onChange={(e) => setBusinessName(e.target.value)}
                        placeholder="Company / Dealership / Institute"
                        className="w-full rounded-xl border border-white/15 bg-[#101827] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#16B9E9] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ws-email" className="mb-1.5 block text-xs font-semibold text-slate-300">
                        Email *
                      </label>
                      <input
                        id="ws-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="procurement@company.com"
                        className="w-full rounded-xl border border-white/15 bg-[#101827] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#16B9E9] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="ws-phone" className="mb-1.5 block text-xs font-semibold text-slate-300">
                        Phone *
                      </label>
                      <input
                        id="ws-phone"
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full rounded-xl border border-white/15 bg-[#101827] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-[#16B9E9] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ws-qty" className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Quantity Required *
                    </label>
                    <input
                      id="ws-qty"
                      type="number"
                      min={2}
                      max={50000}
                      required
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value) || 2)}
                      className="w-full rounded-xl border border-white/15 bg-[#101827] px-4 py-3 text-sm text-white focus:border-[#16B9E9] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="ws-req" className="mb-1.5 block text-xs font-semibold text-slate-300">
                      Product Requirements *
                    </label>
                    <textarea
                      id="ws-req"
                      rows={4}
                      required
                      value={requirements}
                      onChange={(e) => setRequirements(e.target.value)}
                      placeholder="Specify New or Refurbished preference, processor generation, RAM/SSD targets, brands, and delivery timeline..."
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
                        <Loader2 className="h-4 w-4 animate-spin" /> Submitting Enquiry...
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" /> Submit Enquiry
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

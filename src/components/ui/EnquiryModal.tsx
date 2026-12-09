import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, X } from 'lucide-react';
import { Product } from '../../data/catalog';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  product?: Product | null;
  defaultSubject?: string;
}

export function EnquiryModal({
  isOpen,
  onClose,
  product = null,
  defaultSubject = 'Laptop Quote Request',
}: EnquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (isOpen) {
      setStatus('idle');
      setFeedback('');
      if (product) {
        setMessage(
          `Interested in ${product.name} (${product.condition} · ${product.processor} · ${product.ram}). Please share live availability and best pricing.`
        );
      } else {
        setMessage('');
      }
    }
  }, [isOpen, product]);

  if (!isOpen) return null;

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
          type: product ? 'product_quote' : 'contact',
          name,
          email,
          phone,
          quantity,
          productId: product?.id,
          productName: product?.name,
          subject: product ? `Quote: ${product.name}` : defaultSubject,
          message,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not submit enquiry.');
      }

      setStatus('success');
      setFeedback(data.message || 'Your enquiry has been logged.');
      setName('');
      setEmail('');
      setPhone('');
      setQuantity(1);
    } catch (err) {
      setStatus('error');
      setFeedback(
        err instanceof Error
          ? `${err.message} (Ensure the local Express API is running via "npm run dev".)`
          : 'Unable to reach local enquiry API.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
    >
      <div className="relative w-full max-w-lg rounded-3xl border border-[#16B9E9]/30 bg-[#101827] p-6 sm:p-8 text-white shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <span className="inline-flex items-center rounded-full bg-[#16B9E9]/15 px-3 py-1 text-xs font-semibold text-[#16B9E9]">
          SSM INFOTECH · Quick Quote
        </span>
        <h3 id="enquiry-modal-title" className="mt-3 font-display text-2xl font-bold">
          {product ? `Enquire: ${product.name}` : 'Get a Custom Laptop Quote'}
        </h3>
        <p className="mt-1 text-sm text-slate-400">
          {product
            ? `${product.brand} · ${product.condition} · Demo listing enquiry`
            : 'Share your single-unit or bulk requirement and our Moradabad team will follow up.'}
        </p>

        {status === 'success' ? (
          <div className="mt-6 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" />
            <h4 className="mt-3 font-display text-lg font-bold text-white">Enquiry Saved Locally</h4>
            <p className="mt-2 text-sm text-slate-300">{feedback}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 rounded-full bg-[#087FD1] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#16B9E9] cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">Full Name</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#16B9E9] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">Phone / WhatsApp</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#16B9E9] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-medium text-slate-300">Email Address</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#16B9E9] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-medium text-slate-300">Units</label>
                <input
                  type="number"
                  min={1}
                  max={5000}
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value) || 1)}
                  className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white focus:border-[#16B9E9] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">Requirements / Message</label>
              <textarea
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us preferred specs, budget, or bulk requirements..."
                className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#16B9E9] focus:outline-none"
              />
            </div>

            {status === 'error' && (
              <p className="rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200">
                {feedback}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#0756A5] via-[#087FD1] to-[#16B9E9] py-3 text-sm font-semibold text-white shadow-lg shadow-[#087FD1]/30 transition-all hover:brightness-110 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Sending Enquiry...
                </>
              ) : (
                'Submit Enquiry'
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

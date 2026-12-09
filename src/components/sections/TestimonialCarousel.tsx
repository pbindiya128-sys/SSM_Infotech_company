import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIAL_PLACEHOLDERS } from '../../data/catalog';

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const items = TESTIMONIAL_PLACEHOLDERS;

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);
  const current = items[index];

  return (
    <section className="relative bg-[#F3F8FC] py-20 text-[#101827]">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center rounded-full border border-[#0756A5]/20 bg-[#0756A5]/8 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0756A5]">
            Client Stories · Editable Placeholders
          </span>
          <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            Built for Long-Term Customer Trust
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600">
            Below are clearly marked placeholder testimonial slots ready to be replaced with verified customer
            and reseller reviews.
          </p>
        </div>

        <div className="relative mt-10 overflow-hidden rounded-3xl border border-[#0756A5]/15 bg-white p-8 shadow-[0_24px_60px_-24px_rgba(7,86,165,0.22)] sm:p-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#16B9E9]/12 px-3 py-1 text-xs font-semibold text-[#0756A5]">
              <Quote className="h-3.5 w-3.5 text-[#087FD1]" />
              {current.tag}
            </span>
            <span className="text-xs font-medium text-slate-400">
              Slot {index + 1} of {items.length}
            </span>
          </div>

          <blockquote className="mt-6 font-display text-xl font-semibold leading-relaxed text-[#101827] sm:text-2xl">
            “{current.quote}”
          </blockquote>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-display text-base font-bold text-[#101827]">{current.author}</p>
              <p className="text-xs text-slate-500">{current.role}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial placeholder"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#0756A5]/20 bg-[#F3F8FC] text-[#0756A5] transition-colors hover:bg-[#0756A5] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial placeholder"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#0756A5]/20 bg-[#F3F8FC] text-[#0756A5] transition-colors hover:bg-[#0756A5] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

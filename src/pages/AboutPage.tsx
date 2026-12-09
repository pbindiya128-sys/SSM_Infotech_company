import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Compass, Cpu, Eye, Headset, Layers, ShieldCheck } from 'lucide-react';
import { About3DCanvas } from '../components/three/About3DCanvas';
import { GlowButton } from '../components/ui/GlowButton';
import { Reveal } from '../components/ui/Reveal';

interface AboutPageProps {
  onOpenQuote: () => void;
}

export function AboutPage({ onOpenQuote }: AboutPageProps) {
  useEffect(() => {
    document.title = 'About Us — SSM INFOTECH | Moradabad, India';
  }, []);

  return (
    <div className="bg-[#101827] pt-24 text-white">
      {/* Split Hero with 3D Laptop Illustration */}
      <section className="relative overflow-hidden py-20 tech-grid-dark">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-10 top-10 h-80 w-80 rounded-full bg-[#0756A5]/30 blur-[130px]"
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-[#16B9E9]/35 bg-[#16B9E9]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#16B9E9]">
                About SSM INFOTECH · Moradabad
              </span>
              <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
                TECHNOLOGY THAT CONNECTS YOU TO MORE POSSIBILITIES.
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
                SSM INFOTECH is a modern, customer-focused laptop and technology business based in Moradabad,
                India. We bridge performance and affordability by offering quality-tested refurbished laptops,
                brand-new machines, and dependable wholesale supply.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <GlowButton to="/products" variant="primary">
                  Explore Catalogue
                  <ArrowRight className="h-4 w-4" />
                </GlowButton>
                <GlowButton onClick={onOpenQuote} variant="secondary">
                  Speak With Us
                </GlowButton>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#16B9E9]/25 bg-[#162238]/55 p-4 backdrop-blur-md">
              <About3DCanvas />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-[#F3F8FC] py-20 text-[#101827]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-3xl border border-[#0756A5]/15 bg-white p-8 shadow-sm">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0756A5]/10 text-[#0756A5]">
                  <Compass className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-extrabold">Our Mission</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  To make dependable computing accessible to students, professionals, businesses, and dealers
                  through honest configuration advice, quality-verified laptops, and competitive pricing across
                  both new and refurbished tiers.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl border border-[#0756A5]/15 bg-white p-8 shadow-sm">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16B9E9]/15 text-[#087FD1]">
                  <Eye className="h-6 w-6" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-extrabold">Our Vision</h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  To become a trusted regional technology partner known for long-term reliability, transparent
                  hardware sourcing, and seamless wholesale fulfillment for growing businesses and resellers.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quality Commitment & Customer Approach */}
      <section className="bg-[#101827] py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#16B9E9]">
                How We Operate
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold sm:text-4xl">
                Product Quality &amp; Customer Service Approach
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
            <Reveal>
              <div className="h-full rounded-3xl border border-white/10 bg-[#162238]/70 p-7">
                <ShieldCheck className="h-7 w-7 text-[#16B9E9]" />
                <h3 className="mt-4 font-display text-xl font-bold">Product Quality Commitment</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Before any refurbished laptop reaches a buyer, it goes through structured checks covering
                  display clarity, keyboard response, SSD health, port connectivity, and thermal stability.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="h-full rounded-3xl border border-white/10 bg-[#162238]/70 p-7">
                <Headset className="h-7 w-7 text-[#16B9E9]" />
                <h3 className="mt-4 font-display text-xl font-bold">Customer Service Approach</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  No pushy upselling — we match processor, RAM, and storage specs to your real workload,
                  whether you need coding performance, office productivity, or creative rendering.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="h-full rounded-3xl border border-white/10 bg-[#162238]/70 p-7">
                <Layers className="h-7 w-7 text-[#16B9E9]" />
                <h3 className="mt-4 font-display text-xl font-bold">New &amp; Refurbished Solutions</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  Explore sealed new-generation laptops alongside enterprise-grade refurbished systems — plus
                  flexible bulk sourcing for institutions and technology resellers.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Two Solutions Strip */}
          <div className="mt-12 grid grid-cols-1 gap-6 rounded-3xl border border-[#16B9E9]/25 bg-gradient-to-r from-[#0756A5]/30 via-[#162238] to-[#087FD1]/25 p-8 lg:grid-cols-2 lg:items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#16B9E9]">
                <Cpu className="h-4 w-4" /> Complete Laptop Solutions
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold">
                From Single Devices to Wholesale Bulk Orders
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#16B9E9]" />
                  New ultrabooks, student laptops, and creator workstations
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#16B9E9]" />
                  Quality-tested refurbished business laptops
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-[#16B9E9]" />
                  Wholesale lots and custom B2B quotations in Moradabad &amp; beyond
                </li>
              </ul>
            </div>
            <div className="flex flex-wrap gap-4 lg:justify-end">
              <GlowButton to="/products" variant="primary">
                Browse Laptops
              </GlowButton>
              <GlowButton to="/wholesale" variant="secondary">
                Wholesale Enquiries
              </GlowButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

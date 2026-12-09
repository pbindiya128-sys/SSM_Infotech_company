import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import {
  ArrowRight,
  BadgeIndianRupee,
  Boxes,
  CheckCircle2,
  Headset,
  Instagram,
  Layers,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Hero3DCanvas } from '../components/three/Hero3DCanvas';
import { GlowButton } from '../components/ui/GlowButton';
import { Reveal } from '../components/ui/Reveal';
import { ProductCard3D } from '../components/ui/ProductCard3D';
import { TestimonialCarousel } from '../components/sections/TestimonialCarousel';
import { BRAND_INFO, DEMO_CATALOG, Product } from '../data/catalog';
import { useMotionPreference } from '../context/MotionContext';

interface HomePageProps {
  onOpenQuote: (product?: Product | null) => void;
}

const TRUST_CARDS = [
  {
    icon: ShieldCheck,
    title: 'Quality Tested Products',
    description:
      'Every refurbished and new unit undergoes multi-point hardware, display, thermal, and battery verification before handover.',
  },
  {
    icon: BadgeIndianRupee,
    title: 'Competitive Pricing',
    description:
      'Transparent pricing built for students, creators, and growing teams without inflated showroom markups.',
  },
  {
    icon: Boxes,
    title: 'Wholesale & Bulk Orders',
    description:
      'Dedicated bulk procurement for dealers, institutions, coaching centers, and corporate IT deployments.',
  },
  {
    icon: Headset,
    title: 'Customer-Focused Support',
    description:
      'Honest configuration guidance before purchase and dependable post-sale assistance from Moradabad.',
  },
];

const WHY_CHOOSE_POINTS = [
  {
    title: 'Affordable Technology Solutions',
    text: 'Balanced configurations across budgets — from everyday study laptops to high-RAM business workstations.',
    icon: BadgeIndianRupee,
  },
  {
    title: 'Quality-Focused Selection',
    text: 'Curated models from trusted enterprise lines such as Dell, HP, Lenovo, Apple, and ASUS.',
    icon: ShieldCheck,
  },
  {
    title: 'Multiple Laptop Options',
    text: 'Compare brand-new sealed devices alongside value-focused refurbished corporate laptops in one place.',
    icon: Layers,
  },
  {
    title: 'Wholesale Opportunities',
    text: 'Scalable unit quantities and custom quotation support for resellers and regional B2B partners.',
    icon: TrendingUp,
  },
  {
    title: 'Reliable Customer Assistance',
    text: 'Direct consultation in Moradabad and online via WhatsApp or Instagram @ssm_infotech.',
    icon: Headset,
  },
];

export function HomePage({ onOpenQuote }: HomePageProps) {
  const { reducedMotion } = useMotionPreference();
  const heroTextRef = useRef<HTMLDivElement>(null);

  const [products, setProducts] = useState<Product[]>(DEMO_CATALOG);
  const [conditionFilter, setConditionFilter] = useState<'All' | 'New' | 'Refurbished'>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  useEffect(() => {
    document.title = 'SSM INFOTECH — Power Your World With The Right Technology';
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/products')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.products?.length) {
          setProducts(data.products);
        }
      })
      .catch(() => {
        // Fallback silently to DEMO_CATALOG when running static preview
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (reducedMotion || !heroTextRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
      });
    }, heroTextRef);
    return () => ctx.revert();
  }, [reducedMotion]);

  const featuredProducts = useMemo(() => {
    const filtered = products.filter((item) =>
      conditionFilter === 'All' ? true : item.condition === conditionFilter
    );
    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceInr - b.priceInr;
      if (sortBy === 'price-desc') return b.priceInr - a.priceInr;
      return Number(b.featured) - Number(a.featured);
    });
    return sorted.slice(0, 6);
  }, [products, conditionFilter, sortBy]);

  return (
    <div className="bg-[#101827] text-white">
      {/* B. HERO SECTION */}
      <section className="relative overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-24 tech-grid-dark">
        {/* Ambient Radial Lights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/4 h-[480px] w-[480px] rounded-full bg-[#0756A5]/30 blur-[140px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-1/5 h-[420px] w-[420px] rounded-full bg-[#16B9E9]/20 blur-[140px]"
        />

        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div ref={heroTextRef} className="lg:col-span-6">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#16B9E9]/35 bg-[#16B9E9]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[#16B9E9] backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5" />
              Moradabad · New, Refurbished &amp; Wholesale Laptops
            </div>

            <h1 className="hero-stagger mt-6 font-display text-4xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-5xl xl:text-[56px]">
              POWER YOUR WORLD WITH THE{' '}
              <span className="bg-gradient-to-r from-[#087FD1] via-[#16B9E9] to-white bg-clip-text text-transparent">
                RIGHT TECHNOLOGY.
              </span>
            </h1>

            <p className="hero-stagger mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Discover premium new and refurbished laptops at competitive prices. Quality technology, reliable
              service, and unbeatable wholesale opportunities.
            </p>

            <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
              <GlowButton to="/products" variant="primary">
                Explore Products
                <ArrowRight className="h-4 w-4" />
              </GlowButton>
              <GlowButton to="/wholesale" variant="secondary">
                Get a Wholesale Quote
              </GlowButton>
            </div>

            <div className="hero-stagger mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-slate-400">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#16B9E9]" />
                New &amp; Quality-Tested Refurbished Systems
              </span>
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[#16B9E9] hover:underline"
              >
                <Instagram className="h-3.5 w-3.5" />
                {BRAND_INFO.instagramHandle}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Hero3DCanvas />
          </div>
        </div>
      </section>

      {/* C. TRUST SECTION */}
      <section className="relative border-y border-white/10 bg-[#0d1422] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#16B9E9]">
                  The SSM INFOTECH Standard
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Built Around Trust, Quality &amp; Value
                </h2>
              </div>
              <p className="max-w-md text-sm text-slate-400">
                Whether buying one dependable laptop or sourcing a bulk business fleet, every device is backed by
                transparent guidance.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <Reveal key={card.title} delay={idx * 0.08}>
                  <div className="group h-full rounded-3xl border border-white/10 bg-[#162238]/60 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:border-[#16B9E9]/50 hover:shadow-[0_20px_50px_-15px_rgba(22,185,233,0.28)]">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0756A5] to-[#16B9E9] text-white shadow-lg shadow-[#087FD1]/30 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-white">{card.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{card.description}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* D. FEATURED PRODUCTS */}
      <section className="relative bg-[#F3F8FC] py-24 text-[#101827] tech-grid-light">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <span className="inline-flex items-center rounded-full bg-[#0756A5]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#0756A5]">
                  Featured Catalogue · Demo Listings
                </span>
                <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Precision Laptops for Every Workload
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-slate-600">
                  Illustrative demo specifications and pricing shown below. Contact SSM INFOTECH for live
                  Moradabad stock and custom quotes.
                </p>
              </div>

              {/* Filters & Sort */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex rounded-full border border-[#0756A5]/15 bg-white p-1 shadow-sm">
                  {(['All', 'New', 'Refurbished'] as const).map((cond) => (
                    <button
                      key={cond}
                      type="button"
                      onClick={() => setConditionFilter(cond)}
                      className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                        conditionFilter === cond
                          ? 'bg-gradient-to-r from-[#0756A5] to-[#087FD1] text-white shadow-sm'
                          : 'text-slate-600 hover:text-[#101827]'
                      }`}
                    >
                      {cond}
                    </button>
                  ))}
                </div>

                <select
                  aria-label="Sort featured laptops"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
                  className="cursor-pointer rounded-full border border-[#0756A5]/20 bg-white px-4 py-2 text-xs font-semibold text-[#101827] shadow-sm focus:border-[#087FD1] focus:outline-none"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} delay={(idx % 3) * 0.08}>
                <ProductCard3D product={product} onEnquire={(p) => onOpenQuote(p)} tone="light" />
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <GlowButton to="/products" variant="primary">
              View Full Product Catalogue
              <ArrowRight className="h-4 w-4" />
            </GlowButton>
          </div>
        </div>
      </section>

      {/* E. NEW & REFURBISHED COLLECTION (Two visually distinct sections) */}
      {/* E1: New Laptops - Dark Futuristic Showcase */}
      <section className="relative overflow-hidden bg-[#101827] py-24 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-12 h-96 w-96 rounded-full bg-[#087FD1]/25 blur-[130px]"
        />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#16B9E9]/35 bg-[#16B9E9]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#16B9E9]">
                Collection 01 · Factory Sealed
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                New-Generation Laptops
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Latest-generation ultrabooks, creator OLED rigs, and enterprise machines sourced for peak
                battery efficiency, sleek chassis engineering, and modern workflows.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16B9E9]" />
                  Current-gen Intel Core Ultra, Apple Silicon &amp; AMD Ryzen series
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16B9E9]" />
                  Tailored recommendations for creators, coders &amp; executives
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#16B9E9]" />
                  Competitive single-unit and business procurement pricing
                </li>
              </ul>
              <div className="mt-8">
                <GlowButton to="/products?condition=New" variant="primary">
                  Explore New Laptops
                  <ArrowRight className="h-4 w-4" />
                </GlowButton>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="relative overflow-hidden rounded-3xl border border-[#16B9E9]/30 bg-gradient-to-br from-[#162238] to-[#0a101c] p-3 cyan-glow-shadow">
                <img
                  src="/images/laptop-creator-oled.jpg"
                  alt="New generation OLED creator laptop"
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* E2: Refurbished Laptops - Crisp Light Minimalist Showcase */}
      <section className="relative overflow-hidden bg-white py-24 text-[#101827]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="relative overflow-hidden rounded-3xl border border-[#0756A5]/15 bg-[#F3F8FC] p-3 shadow-[0_24px_60px_-20px_rgba(7,86,165,0.25)]">
                <img
                  src="/images/laptop-refurb-classic.jpg"
                  alt="Quality-tested refurbished corporate laptop"
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              </div>
            </Reveal>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0756A5]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#0756A5]">
                Collection 02 · Quality Tested
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                Refurbished Enterprise Laptops
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Corporate-class hardware tested across display, keyboard, ports, thermals, and storage —
                delivering flagship build quality at an approachable price point.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#087FD1]" />
                  ThinkPad, EliteBook &amp; Latitude business-grade durability
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#087FD1]" />
                  Smart value for students, startups, and office teams
                </li>
                <li className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#087FD1]" />
                  Ready in single units or consistent multi-unit lots
                </li>
              </ul>
              <div className="mt-8">
                <GlowButton to="/products?condition=Refurbished" variant="outline-light">
                  Explore Refurbished Laptops
                  <ArrowRight className="h-4 w-4" />
                </GlowButton>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* F. WHY CHOOSE SSM INFOTECH? */}
      <section className="relative bg-[#0f172a] py-24 text-white tech-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#16B9E9]">
                Why Choose SSM INFOTECH
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                Designed for Buyers Who Demand Reliability
              </h2>
            </div>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_POINTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#162238]/70 p-7 backdrop-blur-md transition-colors hover:border-[#16B9E9]/45">
                    <div>
                      <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[#16B9E9]/15 text-[#16B9E9]">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-bold text-white">{item.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{item.text}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}

            <Reveal delay={0.3}>
              <div className="flex h-full flex-col justify-between rounded-3xl border border-[#16B9E9]/35 bg-gradient-to-br from-[#0756A5] via-[#087FD1] to-[#16B9E9] p-7 text-white shadow-xl">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-white/80">
                    Moradabad, India
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-extrabold">
                    Need Help Matching Specs to Your Budget?
                  </h3>
                  <p className="mt-2.5 text-sm text-white/90">
                    Share your workflow and target budget — we will recommend the best new or refurbished match.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenQuote(null)}
                  className="mt-6 inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#101827] px-5 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.02]"
                >
                  Request Recommendation
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* G. WHOLESALE & BULK ORDERS */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#071428] via-[#0756A5]/35 to-[#101827] py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-[#16B9E9]/40 bg-[#16B9E9]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#16B9E9]">
                B2B · Dealers · Institutions
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
                SMARTER TECHNOLOGY. BETTER WHOLESALE DEALS.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-300">
                Partner with SSM INFOTECH for consistent multi-unit sourcing. We support dealers, resellers,
                coaching institutes, and corporate offices with tailored configurations and bulk quotations.
              </p>

              <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  { label: 'Bulk Laptop Enquiries', sub: 'Multi-unit stock sourcing' },
                  { label: 'Business & Resellers', sub: 'Dealer-friendly coordination' },
                  { label: 'Custom Quotations', sub: 'Spec & quantity tailored' },
                ].map((box) => (
                  <div
                    key={box.label}
                    className="rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-md"
                  >
                    <p className="font-display text-sm font-bold text-white">{box.label}</p>
                    <p className="mt-1 text-xs text-slate-400">{box.sub}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <GlowButton to="/wholesale" variant="primary">
                  Contact Sales
                  <ArrowRight className="h-4 w-4" />
                </GlowButton>
                <GlowButton onClick={() => onOpenQuote(null)} variant="secondary">
                  Quick Bulk Quote
                </GlowButton>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.12}>
              <div className="overflow-hidden rounded-3xl border border-[#16B9E9]/30 bg-[#101827] p-3 cyan-glow-shadow">
                <img
                  src="/images/laptop-wholesale-fleet.jpg"
                  alt="Wholesale laptop bulk fulfillment fleet"
                  loading="lazy"
                  className="aspect-[16/10] w-full rounded-2xl object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* H. TESTIMONIALS */}
      <TestimonialCarousel />

      {/* I. CALL TO ACTION */}
      <section className="relative overflow-hidden bg-[#101827] py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0756A5]/25 via-[#087FD1]/15 to-[#16B9E9]/25"
        />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              READY TO UPGRADE YOUR TECHNOLOGY?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base text-slate-300">
              Browse our curated demo catalogue of new and refurbished machines, or connect with our team in
              Moradabad for personalised guidance and wholesale quotes.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <GlowButton to="/products" variant="primary">
                Browse Products
                <ArrowRight className="h-4 w-4" />
              </GlowButton>
              <GlowButton to="/contact" variant="secondary">
                Contact Our Team
              </GlowButton>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

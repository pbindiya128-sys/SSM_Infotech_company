import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BatteryCharging,
  Boxes,
  CheckCircle2,
  Cpu,
  HardDrive,
  Info,
  Laptop,
  MemoryStick,
  Monitor,
  Scale,
  Sparkles,
} from 'lucide-react';
import { DEMO_CATALOG, Product, formatInr } from '../data/catalog';
import { GlowButton } from '../components/ui/GlowButton';

interface ProductDetailPageProps {
  onOpenQuote: (product?: Product | null) => void;
}

export function ProductDetailPage({ onOpenQuote }: ProductDetailPageProps) {
  const { slug } = useParams();
  const initial = DEMO_CATALOG.find((p) => p.slug === slug || p.id === slug) || null;
  const [product, setProduct] = useState<Product | null>(initial);
  const [activeImg, setActiveImg] = useState<string>(initial?.image || '');

  useEffect(() => {
    const localMatch = DEMO_CATALOG.find((p) => p.slug === slug || p.id === slug) || null;
    setProduct(localMatch);
    if (localMatch) {
      setActiveImg(localMatch.image);
      document.title = `${localMatch.name} — SSM INFOTECH`;
    }

    if (!slug) return;
    fetch(`/api/products/${slug}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.product) {
          setProduct(data.product);
          setActiveImg(data.product.image);
          document.title = `${data.product.name} — SSM INFOTECH`;
        }
      })
      .catch(() => {});
  }, [slug]);

  if (!product) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center bg-[#101827] px-4 pt-28 text-center text-white">
        <h1 className="font-display text-3xl font-extrabold">Product Not Found</h1>
        <p className="mt-2 text-sm text-slate-400">
          The requested laptop configuration could not be located in the demo catalogue.
        </p>
        <div className="mt-6">
          <GlowButton to="/products" variant="primary">
            Back to All Products
          </GlowButton>
        </div>
      </div>
    );
  }

  const gallery = product.gallery?.length ? product.gallery : [product.image];

  const specs = [
    { icon: Cpu, label: 'Processor', value: product.processor },
    { icon: MemoryStick, label: 'Memory (RAM)', value: product.ram },
    { icon: HardDrive, label: 'Storage', value: product.storage },
    { icon: Monitor, label: 'Display', value: product.display },
    { icon: Laptop, label: 'Graphics', value: product.graphics },
    { icon: BatteryCharging, label: 'Battery', value: product.battery },
    { icon: Scale, label: 'Weight', value: product.weight },
    { icon: Sparkles, label: 'Operating System', value: product.os },
  ];

  return (
    <div className="min-h-screen bg-[#F3F8FC] pt-28 pb-24 text-[#101827]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0756A5] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Catalogue
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Gallery */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-[#0756A5]/15 bg-[#101827] p-3 shadow-xl">
              <img
                src={activeImg || product.image}
                alt={product.name}
                className="aspect-[16/11] w-full rounded-2xl object-cover"
              />
            </div>

            <div className="mt-4 grid grid-cols-3 gap-3">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImg(imgUrl)}
                  className={`cursor-pointer overflow-hidden rounded-2xl border-2 bg-[#101827] p-1 transition-all ${
                    activeImg === imgUrl
                      ? 'border-[#087FD1] shadow-md'
                      : 'border-transparent opacity-75 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} view ${idx + 1}`}
                    className="aspect-[16/10] w-full rounded-xl object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Info */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-[#0756A5]/15 bg-white p-7 shadow-sm sm:p-9">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-[#0756A5] px-3.5 py-1 text-xs font-semibold text-white">
                  {product.condition}
                </span>
                <span className="rounded-full bg-[#F3F8FC] px-3.5 py-1 text-xs font-semibold text-[#0756A5] border border-[#0756A5]/15">
                  {product.brand} · {product.category}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#101827] sm:text-4xl">
                {product.name}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {product.description}
              </p>

              <div className="mt-6 rounded-2xl border border-[#0756A5]/15 bg-[#F3F8FC] p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Demo Reference Price
                    </span>
                    <div className="mt-1 font-display text-3xl font-extrabold text-[#101827]">
                      {formatInr(product.priceInr)}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Availability
                    </span>
                    <span className="mt-1 inline-block text-xs font-semibold text-[#087FD1]">
                      {product.availability}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-amber-300/60 bg-amber-50 p-3.5 text-xs text-amber-900">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>
                  Demo listing data shown for showcase purposes. Contact SSM INFOTECH for confirmed real-time
                  stock, warranty/testing details, and bulk pricing.
                </span>
              </div>

              {/* Highlights */}
              <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                {product.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#087FD1]" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              {/* Actions */}
              <div className="mt-8 flex flex-wrap gap-3">
                <GlowButton onClick={() => onOpenQuote(product)} variant="primary" className="flex-1">
                  Enquire About This Laptop
                </GlowButton>
                <Link
                  to="/wholesale"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0756A5]/25 bg-[#F3F8FC] px-6 py-3.5 text-sm font-semibold text-[#0756A5] hover:bg-[#0756A5] hover:text-white transition-colors"
                >
                  <Boxes className="h-4 w-4" />
                  Bulk ({product.wholesaleMinQty}+ units)
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Full Specs Table */}
        <div className="mt-12 rounded-3xl border border-[#0756A5]/15 bg-white p-7 shadow-sm sm:p-9">
          <h2 className="font-display text-2xl font-extrabold text-[#101827]">
            Technical Specifications (Demo)
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {specs.map((spec) => {
              const Icon = spec.icon;
              return (
                <div
                  key={spec.label}
                  className="rounded-2xl border border-[#0756A5]/10 bg-[#F3F8FC] p-4"
                >
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Icon className="h-4 w-4 text-[#087FD1]" />
                    {spec.label}
                  </div>
                  <p className="mt-2 font-display text-sm font-bold text-[#101827]">{spec.value}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

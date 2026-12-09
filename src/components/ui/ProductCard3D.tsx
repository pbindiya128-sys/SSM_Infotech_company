import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Cpu, HardDrive, MemoryStick, Sparkles } from 'lucide-react';
import { Product, formatInr } from '../../data/catalog';
import { useMotionPreference } from '../../context/MotionContext';

interface ProductCard3DProps {
  product: Product;
  onEnquire: (product: Product) => void;
  tone?: 'dark' | 'light';
}

export function ProductCard3D({ product, onEnquire, tone = 'light' }: ProductCard3DProps) {
  const { reducedMotion } = useMotionPreference();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 7, ry: x * 7 });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });

  const isDark = tone === 'dark';

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl transition-all duration-300 ${
        isDark
          ? 'bg-[#162238]/80 border border-white/10 hover:border-[#16B9E9]/50 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.65)]'
          : 'bg-white border border-[#0756A5]/12 hover:border-[#087FD1]/45 shadow-[0_18px_45px_-20px_rgba(7,86,165,0.22)]'
      }`}
    >
      {/* Top visual stage */}
      <div
        className={`relative aspect-[16/10] w-full overflow-hidden ${
          isDark ? 'bg-[#0c1322]' : 'bg-[#F3F8FC]'
        }`}
      >
        <img
          src={product.image}
          alt={`${product.brand} ${product.name}`}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-500 ${
            reducedMotion ? '' : 'group-hover:scale-105'
          }`}
        />

        <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide backdrop-blur-md ${
              product.condition === 'New'
                ? 'bg-[#0756A5]/90 text-white border border-[#16B9E9]/40'
                : 'bg-[#101827]/85 text-[#16B9E9] border border-[#16B9E9]/40'
            }`}
          >
            <Sparkles className="h-3 w-3" />
            {product.condition}
          </span>
          <span className="rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
            {product.brand}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087FD1]">
              {product.category}
            </p>
            <h3
              className={`mt-1 font-display text-lg font-bold leading-snug ${
                isDark ? 'text-white' : 'text-[#101827]'
              }`}
            >
              {product.name}
            </h3>
          </div>
        </div>

        {/* Spec grid */}
        <dl
          className={`mt-4 grid grid-cols-1 gap-2 rounded-2xl p-3.5 text-xs ${
            isDark
              ? 'bg-[#101827]/80 text-slate-300 border border-white/5'
              : 'bg-[#F3F8FC] text-slate-700 border border-[#0756A5]/8'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <dt className="inline-flex items-center gap-1.5 text-slate-400">
              <Cpu className="h-3.5 w-3.5 text-[#087FD1]" /> Processor
            </dt>
            <dd className="font-medium text-right">{product.processor}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="inline-flex items-center gap-1.5 text-slate-400">
              <MemoryStick className="h-3.5 w-3.5 text-[#087FD1]" /> RAM
            </dt>
            <dd className="font-medium text-right">{product.ram}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt className="inline-flex items-center gap-1.5 text-slate-400">
              <HardDrive className="h-3.5 w-3.5 text-[#087FD1]" /> Storage
            </dt>
            <dd className="font-medium text-right">{product.storage}</dd>
          </div>
        </dl>

        {/* Price + Demo note */}
        <div className="mt-5 flex items-baseline justify-between gap-2">
          <div>
            <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-400">
              Demo Reference Price
            </span>
            <span
              className={`font-display text-2xl font-extrabold ${
                isDark ? 'text-white' : 'text-[#101827]'
              }`}
            >
              {formatInr(product.priceInr)}
            </span>
          </div>
          <span className="text-[11px] font-medium text-[#087FD1]">
            Bulk Min: {product.wholesaleMinQty}+ units
          </span>
        </div>

        {/* Actions */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 pt-2">
          <Link
            to={`/products/${product.slug}`}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors ${
              isDark
                ? 'bg-white/10 text-white hover:bg-white/15 border border-white/15'
                : 'bg-[#F3F8FC] text-[#101827] hover:bg-[#0756A5]/10 border border-[#0756A5]/15'
            }`}
          >
            View Details
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => onEnquire(product)}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0756A5] to-[#087FD1] px-3.5 py-2.5 text-xs font-semibold text-white shadow-md shadow-[#087FD1]/25 transition-all hover:from-[#087FD1] hover:to-[#16B9E9]"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </div>
  );
}

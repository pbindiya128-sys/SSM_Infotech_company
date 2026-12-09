import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Info, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { DEMO_CATALOG, Product, formatInr } from '../data/catalog';
import { ProductCard3D } from '../components/ui/ProductCard3D';

interface ProductsPageProps {
  onOpenQuote: (product?: Product | null) => void;
}

export function ProductsPage({ onOpenQuote }: ProductsPageProps) {
  const [searchParams, setSearchParams] = useSearchParams();

  const [catalog, setCatalog] = useState<Product[]>(DEMO_CATALOG);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [condition, setCondition] = useState<string>(searchParams.get('condition') || 'All');
  const [brand, setBrand] = useState<string>('All');
  const [processor, setProcessor] = useState<string>('All');
  const [minRam, setMinRam] = useState<string>('All');
  const [minStorage, setMinStorage] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(200000);
  const [sortBy, setSortBy] = useState<string>('featured');

  useEffect(() => {
    document.title = 'Products Catalogue — SSM INFOTECH';
  }, []);

  // Sync URL query params into state when navbar links change
  useEffect(() => {
    const cond = searchParams.get('condition');
    const q = searchParams.get('search');
    setCondition(cond === 'New' || cond === 'Refurbished' ? cond : 'All');
    if (q !== null) setSearch(q);
  }, [searchParams]);

  // Fetch from Express SQLite API if running
  useEffect(() => {
    let cancelled = false;
    fetch('/api/products')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.products?.length) {
          setCatalog(data.products);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const brands = useMemo(() => ['All', ...Array.from(new Set(catalog.map((p) => p.brand)))], [catalog]);
  const processors = useMemo(
    () => ['All', ...Array.from(new Set(catalog.map((p) => p.processorFamily)))],
    [catalog]
  );

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return catalog
      .filter((item) => {
        if (condition !== 'All' && item.condition !== condition) return false;
        if (brand !== 'All' && item.brand !== brand) return false;
        if (processor !== 'All' && item.processorFamily !== processor) return false;
        if (minRam !== 'All' && item.ramGb < Number(minRam)) return false;
        if (minStorage !== 'All' && item.storageGb < Number(minStorage)) return false;
        if (item.priceInr > maxPrice) return false;
        if (
          q &&
          !`${item.name} ${item.brand} ${item.processor} ${item.category} ${item.condition}`
            .toLowerCase()
            .includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.priceInr - b.priceInr;
        if (sortBy === 'price-desc') return b.priceInr - a.priceInr;
        if (sortBy === 'name-asc') return a.name.localeCompare(b.name);
        return Number(b.featured) - Number(a.featured) || a.priceInr - b.priceInr;
      });
  }, [catalog, search, condition, brand, processor, minRam, minStorage, maxPrice, sortBy]);

  const resetFilters = () => {
    setSearch('');
    setCondition('All');
    setBrand('All');
    setProcessor('All');
    setMinRam('All');
    setMinStorage('All');
    setMaxPrice(200000);
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-[#F3F8FC] pt-24 pb-24 text-[#101827]">
      {/* Dark Header Banner */}
      <section className="bg-[#101827] py-14 text-white tech-grid-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-[#16B9E9]/35 bg-[#16B9E9]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#16B9E9]">
            Product Catalogue
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
            Explore New &amp; Refurbished Laptops
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            Filter by brand, processor, memory, storage, condition, or price. Request a single-unit quote or
            wholesale slab on any configuration.
          </p>

          <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-[#16B9E9]/30 bg-[#0756A5]/20 p-4 text-xs text-slate-200">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#16B9E9]" />
            <span>
              <strong>Demo Inventory Notice:</strong> Product specifications, stock statuses, and INR prices
              displayed below are clearly marked demo listings until SSM INFOTECH supplies live inventory.
            </span>
          </div>
        </div>
      </section>

      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Search & Filter Panel */}
        <div className="rounded-3xl border border-[#0756A5]/15 bg-white p-6 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by model, brand, processor, or category..."
                aria-label="Search laptops"
                className="w-full rounded-2xl border border-[#0756A5]/15 bg-[#F3F8FC] py-3 pl-11 pr-4 text-sm text-[#101827] placeholder:text-slate-400 focus:border-[#087FD1] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Condition Toggle + Sort */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-2xl border border-[#0756A5]/15 bg-[#F3F8FC] p-1">
                {(['All', 'New', 'Refurbished'] as const).map((cond) => (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => {
                      setCondition(cond);
                      if (cond === 'All') searchParams.delete('condition');
                      else searchParams.set('condition', cond);
                      setSearchParams(searchParams);
                    }}
                    className={`cursor-pointer rounded-xl px-4 py-2 text-xs font-semibold transition-all ${
                      condition === cond
                        ? 'bg-gradient-to-r from-[#0756A5] to-[#087FD1] text-white shadow-sm'
                        : 'text-slate-600 hover:text-[#101827]'
                    }`}
                  >
                    {cond}
                  </button>
                ))}
              </div>

              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="cursor-pointer rounded-2xl border border-[#0756A5]/15 bg-[#F3F8FC] px-4 py-2.5 text-xs font-semibold text-[#101827] focus:border-[#087FD1] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
              </select>
            </div>
          </div>

          {/* Secondary Specs Filters */}
          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2 lg:grid-cols-5">
            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Brand
              </label>
              <select
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-[#0756A5]/15 bg-[#F3F8FC] px-3 py-2 text-xs font-medium text-[#101827] focus:border-[#087FD1] focus:outline-none"
              >
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b === 'All' ? 'All Brands' : b}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Processor
              </label>
              <select
                value={processor}
                onChange={(e) => setProcessor(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-[#0756A5]/15 bg-[#F3F8FC] px-3 py-2 text-xs font-medium text-[#101827] focus:border-[#087FD1] focus:outline-none"
              >
                {processors.map((p) => (
                  <option key={p} value={p}>
                    {p === 'All' ? 'All Processors' : p}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                RAM (Minimum)
              </label>
              <select
                value={minRam}
                onChange={(e) => setMinRam(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-[#0756A5]/15 bg-[#F3F8FC] px-3 py-2 text-xs font-medium text-[#101827] focus:border-[#087FD1] focus:outline-none"
              >
                <option value="All">Any RAM</option>
                <option value="8">8GB &amp; above</option>
                <option value="16">16GB &amp; above</option>
                <option value="32">32GB &amp; above</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Storage (Minimum)
              </label>
              <select
                value={minStorage}
                onChange={(e) => setMinStorage(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-[#0756A5]/15 bg-[#F3F8FC] px-3 py-2 text-xs font-medium text-[#101827] focus:border-[#087FD1] focus:outline-none"
              >
                <option value="All">Any Storage</option>
                <option value="256">256GB &amp; above</option>
                <option value="512">512GB &amp; above</option>
                <option value="1024">1TB &amp; above</option>
              </select>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                <span>Max Price</span>
                <span className="text-[#0756A5]">{formatInr(maxPrice)}</span>
              </div>
              <input
                type="range"
                min={25000}
                max={200000}
                step={5000}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                aria-label="Maximum demo price"
                className="mt-2 w-full accent-[#087FD1] cursor-pointer"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#087FD1]" />
              Showing <strong className="text-[#101827]">{filteredProducts.length}</strong> of{' '}
              {catalog.length} demo listings
            </span>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex cursor-pointer items-center gap-1.5 font-semibold text-[#0756A5] hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset All Filters
            </button>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-[#0756A5]/15 bg-white p-12 text-center">
            <h2 className="font-display text-xl font-bold text-[#101827]">
              No Matching Demo Configurations Found
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Try widening your price range or resetting filters — or contact SSM INFOTECH directly for a custom
              hardware configuration.
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                type="button"
                onClick={resetFilters}
                className="cursor-pointer rounded-full bg-[#0756A5] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#087FD1]"
              >
                Reset Filters
              </button>
              <button
                type="button"
                onClick={() => onOpenQuote(null)}
                className="cursor-pointer rounded-full border border-[#0756A5]/25 px-5 py-2.5 text-xs font-semibold text-[#0756A5] hover:bg-[#F3F8FC]"
              >
                Request Custom Spec
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard3D
                key={product.id}
                product={product}
                onEnquire={(p) => onOpenQuote(p)}
                tone="light"
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Accessibility, Menu, Sparkles, X } from 'lucide-react';
import { SsmLogo } from '../ui/SsmLogo';
import { useMotionPreference } from '../../context/MotionContext';

interface NavbarProps {
  onOpenQuote: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'New Laptops', to: '/products?condition=New' },
  { label: 'Refurbished Laptops', to: '/products?condition=Refurbished' },
  { label: 'Wholesale', to: '/wholesale' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar({ onOpenQuote }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname, search } = useLocation();
  const { reducedMotion, toggleReducedMotion } = useMotionPreference();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname, search]);

  const isActiveItem = (to: string) => {
    if (to === '/') return pathname === '/';
    if (to.includes('?condition=')) {
      const cond = to.split('?condition=')[1];
      return pathname === '/products' && search.includes(`condition=${cond}`);
    }
    if (to === '/products') {
      return pathname === '/products' && !search.includes('condition=');
    }
    return pathname.startsWith(to);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#101827]/88 backdrop-blur-xl border-b border-[#16B9E9]/20 shadow-[0_12px_40px_rgba(0,0,0,0.45)] py-3'
          : 'bg-[#101827]/35 backdrop-blur-md border-b border-white/10 py-4'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <SsmLogo showTagline={false} />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 xl:gap-2 lg:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const active = isActiveItem(item.to);
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={`relative rounded-full px-3 py-1.5 text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'text-white bg-white/10 border border-[#16B9E9]/35'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={toggleReducedMotion}
            title={reducedMotion ? 'Enable full 3D & motion effects' : 'Enable reduced motion for accessibility'}
            aria-pressed={reducedMotion}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              reducedMotion
                ? 'border-[#16B9E9] bg-[#16B9E9]/15 text-[#16B9E9]'
                : 'border-white/15 bg-white/5 text-slate-300 hover:border-white/30 hover:text-white'
            }`}
          >
            <Accessibility className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">{reducedMotion ? 'Motion: Reduced' : 'Reduce Motion'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenQuote}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0756A5] via-[#087FD1] to-[#16B9E9] px-5 py-2.5 text-xs xl:text-sm font-semibold text-white shadow-[0_6px_24px_rgba(22,185,233,0.35)] transition-all hover:brightness-110 hover:shadow-[0_8px_30px_rgba(22,185,233,0.55)] whitespace-nowrap"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Get a Quote
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={onOpenQuote}
            className="rounded-full bg-gradient-to-r from-[#0756A5] to-[#087FD1] px-3.5 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            Get a Quote
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="rounded-xl border border-white/15 bg-white/5 p-2 text-white cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#101827]/95 px-4 pb-6 pt-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => {
              const active = isActiveItem(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    active
                      ? 'bg-[#087FD1]/20 text-white border border-[#16B9E9]/35'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={toggleReducedMotion}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-200"
            >
              <Accessibility className="h-4 w-4 text-[#16B9E9]" />
              {reducedMotion ? 'Reduced Motion: On' : 'Reduce Motion: Off'}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenQuote();
              }}
              className="rounded-full bg-[#16B9E9] px-4 py-2 text-xs font-bold text-[#101827] cursor-pointer"
            >
              Request Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

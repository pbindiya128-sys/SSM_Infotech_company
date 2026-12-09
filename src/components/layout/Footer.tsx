import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, MessageCircle, Mail, Phone } from 'lucide-react';
import { SsmLogo } from '../ui/SsmLogo';
import { BRAND_INFO } from '../../data/catalog';
import { useMotionPreference } from '../../context/MotionContext';

interface FooterProps {
  onOpenQuote: () => void;
}

export function Footer({ onOpenQuote }: FooterProps) {
  const { reducedMotion, toggleReducedMotion } = useMotionPreference();

  return (
    <footer className="relative border-t border-white/10 bg-[#0b111d] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <SsmLogo showTagline />
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              A modern, customer-focused laptop and technology company in Moradabad, India — delivering
              quality-tested new and refurbished laptops along with wholesale bulk solutions.
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#16B9E9] hover:text-[#16B9E9]"
              >
                <Instagram className="h-4 w-4 text-[#16B9E9]" />
                {BRAND_INFO.instagramHandle}
              </a>
              <a
                href={BRAND_INFO.whatsappPlaceholder}
                target="_blank"
                rel="noreferrer"
                title="WhatsApp Contact Placeholder"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#16B9E9] hover:text-[#16B9E9]"
              >
                <MessageCircle className="h-4 w-4 text-[#16B9E9]" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition-colors hover:text-[#16B9E9]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#16B9E9]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/products" className="transition-colors hover:text-[#16B9E9]">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/wholesale" className="transition-colors hover:text-[#16B9E9]">
                  Wholesale &amp; Bulk Orders
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#16B9E9]">
                  Contact Us
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenQuote}
                  className="cursor-pointer text-left font-medium text-[#16B9E9] hover:underline"
                >
                  Request a Custom Quote
                </button>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Product Categories
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/products?condition=New" className="transition-colors hover:text-[#16B9E9]">
                  New Laptops
                </Link>
              </li>
              <li>
                <Link to="/products?condition=Refurbished" className="transition-colors hover:text-[#16B9E9]">
                  Refurbished Laptops
                </Link>
              </li>
              <li>
                <Link to="/products?search=Ultrabook" className="transition-colors hover:text-[#16B9E9]">
                  Ultrabooks &amp; Creators
                </Link>
              </li>
              <li>
                <Link to="/products?search=Business" className="transition-colors hover:text-[#16B9E9]">
                  Business &amp; Enterprise
                </Link>
              </li>
              <li>
                <Link to="/wholesale" className="transition-colors hover:text-[#16B9E9]">
                  Reseller &amp; Institutional Bulk
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div>
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Contact Information
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#16B9E9]" />
                <span>
                  {BRAND_INFO.location}
                  <span className="block text-xs text-slate-500">{BRAND_INFO.addressPlaceholder}</span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#16B9E9]" />
                <span>{BRAND_INFO.phonePlaceholder}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[#16B9E9]" />
                <span>WhatsApp: {BRAND_INFO.whatsappLabelPlaceholder}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#16B9E9]" />
                <span>{BRAND_INFO.emailPlaceholder}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} SSM INFOTECH · Moradabad, India. Demo catalogue &amp; placeholder
            contact slots active until live details are supplied.
          </p>
          <button
            type="button"
            onClick={toggleReducedMotion}
            className="cursor-pointer rounded-full border border-white/10 px-3 py-1 text-slate-400 hover:border-[#16B9E9]/50 hover:text-white"
          >
            Accessibility: {reducedMotion ? 'Reduced Motion Enabled' : 'Standard Animations'}
          </button>
        </div>
      </div>
    </footer>
  );
}

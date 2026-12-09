import React from 'react';
import { Link } from 'react-router-dom';

interface SsmLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  className?: string;
}

/**
 * Custom vector brand mark for SSM INFOTECH using the specified Royal Blue -> Cyan palette.
 * Replace the icon/image inside with the uploaded brand mark file if desired.
 */
export function SsmLogo({ variant = 'dark', showTagline = false, className = '' }: SsmLogoProps) {
  const isLight = variant === 'light';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-3 group focus:outline-none ${className}`}
      aria-label="SSM INFOTECH Home"
    >
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-[#101827] border border-[#16B9E9]/40 shadow-[0_0_20px_rgba(22,185,233,0.28)] transition-transform duration-300 group-hover:scale-105">
        <img src="/logo.svg" alt="SSM INFOTECH Emblem" className="h-8 w-8 object-contain" />
      </div>
      <div className="flex flex-col leading-none">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-display text-lg font-extrabold tracking-tight ${
              isLight ? 'text-[#101827]' : 'text-white'
            }`}
          >
            SSM
          </span>
          <span className="font-display text-lg font-extrabold tracking-tight bg-gradient-to-r from-[#087FD1] to-[#16B9E9] bg-clip-text text-transparent">
            INFOTECH
          </span>
        </div>
        {showTagline && (
          <span
            className={`mt-1 text-[10px] font-medium tracking-[0.18em] uppercase ${
              isLight ? 'text-[#0756A5]/80' : 'text-[#16B9E9]/85'
            }`}
          >
            Laptops &amp; Technology
          </span>
        )}
      </div>
    </Link>
  );
}

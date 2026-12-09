import React from 'react';
import { Link } from 'react-router-dom';
import { useMotionPreference } from '../../context/MotionContext';

interface GlowButtonProps {
  children: React.ReactNode;
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline-light';
  className?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export function GlowButton({
  children,
  to,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  disabled = false,
}: GlowButtonProps) {
  const { reducedMotion } = useMotionPreference();

  const variantClasses =
    variant === 'primary'
      ? 'bg-gradient-to-r from-[#0756A5] via-[#087FD1] to-[#16B9E9] text-white shadow-[0_8px_30px_rgba(22,185,233,0.35)] hover:shadow-[0_10px_38px_rgba(22,185,233,0.55)] border border-white/20'
      : variant === 'outline-light'
        ? 'bg-[#0756A5]/8 text-[#0756A5] border border-[#0756A5]/30 hover:bg-[#0756A5] hover:text-white'
        : 'bg-white/10 text-white border border-white/20 hover:bg-white/15 hover:border-[#16B9E9]/60 backdrop-blur-md';

  const baseClasses = `group relative inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 overflow-hidden ${
    reducedMotion ? '' : 'hover:-translate-y-0.5 active:translate-y-0'
  } ${disabled ? 'opacity-60 cursor-not-allowed' : 'cursor-pointer'} ${variantClasses} ${className}`;

  const shimmer = !reducedMotion && (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
    />
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses}>
        {shimmer}
        <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={baseClasses}>
      {shimmer}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </button>
  );
}

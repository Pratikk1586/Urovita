import React from 'react';

export const SectionEyebrow = ({ children, className = '' }) => (
  <span className={`text-[12px] lg:text-[13px] font-extrabold text-brand-blue tracking-[0.08em] uppercase block mb-3 font-sans ${className}`}>
    {children}
  </span>
);

export const Button = ({
  children,
  variant = 'filled',
  className = '',
  onClick,
  type = 'button',
  disabled = false
}) => {
  const baseStyles = 'rounded-full font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 transform cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    filled: 'bg-brand-blue hover:bg-brand-blueDark text-white px-7 py-3.5 shadow-md hover:shadow-lg hover:-translate-y-0.5',
    outline: 'border-2 border-brand-blue text-brand-blue hover:bg-brand-skyTint/30 px-7 py-3.5 hover:-translate-y-0.5',
    white: 'bg-white hover:bg-brand-skyTint text-brand-navy px-7 py-3.5 shadow-md hover:shadow-lg hover:-translate-y-0.5',
    whiteOutline: 'border-2 border-white/30 hover:border-white text-white hover:bg-white/10 px-7 py-3.5 hover:-translate-y-0.5'
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export const Card = ({ children, className = '', hoverEffect = true }) => {
  return (
    <div
      className={`bg-brand-surface border border-brand-border rounded-3xl p-6 sm:p-8 transition-all duration-300 ${
        hoverEffect ? 'shadow-glass hover:shadow-premium hover:-translate-y-1' : 'shadow-glass'
      } ${className}`}
    >
      {children}
    </div>
  );
};

export const IconBadge = ({ children, size = 'md', className = '' }) => {
  const sizes = {
    sm: 'w-10 h-10',
    md: 'w-12 h-12',
    lg: 'w-14 h-14'
  };

  return (
    <div className={`${sizes[size]} rounded-full bg-brand-skyTint flex items-center justify-center text-brand-blue shrink-0 ${className}`}>
      {children}
    </div>
  );
};

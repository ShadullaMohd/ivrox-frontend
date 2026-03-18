import React from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Loader2 } from 'lucide-react';

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className, 
  isLoading = false,
  disabled,
  ...props 
}) {
  const baseStyles = 'inline-flex items-center justify-center font-bold rounded-xl transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-offset-1 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:transform-none disabled:hover:shadow-none font-outfit tracking-wide group overflow-hidden relative';
  
  const variants = {
    primary: 'bg-gradient-to-r from-brand-500 to-blue-600 text-white hover:shadow-lg hover:-translate-y-0.5 focus:ring-brand-500/30 border border-transparent shadow-md',
    secondary: 'bg-surface-800 text-white hover:bg-surface-900 border border-surface-900 hover:shadow-lg focus:ring-surface-900/30',
    danger: 'bg-gradient-to-r from-red-500 to-rose-600 text-white hover:shadow-lg border border-transparent focus:ring-red-500/30',
    outline: 'border-2 border-surface-200 text-surface-700 bg-white hover:bg-surface-50 hover:border-surface-300 focus:ring-surface-200',
    ghost: 'text-surface-600 hover:bg-brand-50 hover:text-brand-600 focus:ring-brand-500/20',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3.5 text-lg',
  };

  return (
    <button
      className={twMerge(clsx(baseStyles, variants[variant], sizes[size], className))}
      disabled={disabled || isLoading}
      {...props}
    >
      {/* Subtle shine effect wrapper */}
      <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 z-0 hidden lg:block"></div>
      
      <div className="relative z-10 flex items-center justify-center">
        {isLoading && <Loader2 className="w-5 h-5 mr-3 animate-spin text-white/80" />}
        {children}
      </div>
    </button>
  );
}

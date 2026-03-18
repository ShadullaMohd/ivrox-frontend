import React, { forwardRef } from 'react';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const Input = forwardRef(({ 
  label, 
  error, 
  className, 
  id,
  type = 'text',
  ...props 
}, ref) => {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
  
  return (
    <div className={twMerge(clsx('w-full relative group', className))}>
      {label && (
        <label htmlFor={inputId} className="block text-sm font-semibold text-surface-700 mb-2 tracking-wide">
          {label} {props.required && <span className="text-red-500">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          id={inputId}
          ref={ref}
          type={type}
          className={clsx(
            'block w-full rounded-xl shadow-sm sm:text-sm px-4 py-3 transition-all duration-300 outline-none',
            'border bg-surface-50/50 hover:bg-white focus:bg-white text-surface-900 font-medium',
            error 
              ? 'border-red-400 focus:border-red-500 focus:ring-4 focus:ring-red-500/10' 
              : 'border-surface-300 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/20'
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="absolute -bottom-5 left-1 text-xs font-medium text-red-500 flex items-center gap-1">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" viewBox="0 0 20 20" fill="currentColor">
             <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
           </svg>
           {error.message || error}
        </p>
      )}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;

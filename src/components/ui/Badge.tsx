import React from 'react';

type BadgeVariant = 'default' | 'success' | 'warning' | 'error' | 'outline';

interface BadgeProps {
  variant?: BadgeVariant;
  className?: string;
  children: React.ReactNode;
}

export default function Badge({ variant = 'default', className = '', children }: BadgeProps) {
  const baseClasses = 'inline-flex items-center px-2 py-0.5 rounded font-bold uppercase tracking-wide text-[10px] w-max';
  
  const variants = {
    default: 'bg-surface-variant text-on-surface-variant',
    success: 'bg-tertiary-container/30 text-tertiary-container',
    warning: 'bg-[#fef3c7] text-[#92400e]',
    error: 'bg-error-container text-on-error-container',
    outline: 'bg-surface border border-outline-variant text-on-surface-variant',
  };

  const classes = `${baseClasses} ${variants[variant]} ${className}`;

  return (
    <span className={classes}>
      {children}
    </span>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import type { LinkProps } from 'react-router-dom';

type ButtonVariant = 'primary' | 'outline' | 'solid-inverse';
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

interface ButtonBaseProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButtonProps = ButtonBaseProps & React.ButtonHTMLAttributes<HTMLButtonElement> & { to?: never };
type ButtonAsLinkProps = ButtonBaseProps & LinkProps & { to: string };

type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps;

export default function Button({ variant = 'primary', size = 'md', className = '', children, ...props }: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-primary text-on-primary hover:bg-primary/90 shadow-sm focus:ring-primary',
    outline: 'bg-surface border border-outline-variant text-on-surface hover:bg-surface-container-low shadow-sm focus:ring-on-surface',
    'solid-inverse': 'bg-on-surface text-surface hover:bg-on-surface/90 focus:ring-on-surface',
  };

  const sizes = {
    sm: 'text-label-md px-md py-sm rounded',
    md: 'text-label-md px-lg py-sm rounded-full',
    lg: 'text-lg px-xl py-md rounded-lg',
    xl: 'text-lg px-2xl py-lg rounded-xl',
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  if (props.to) {
    return (
      <Link className={classes} {...(props as LinkProps)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}

import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/utils/format';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ivory' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonAsButton = BaseButtonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    to?: never;
  };

type ButtonAsLink = BaseButtonProps & {
  to: string;
  onClick?: () => void;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-charcoal text-ivory border border-charcoal hover:bg-charcoal/90 focus-visible:ring-2 focus-visible:ring-charcoal focus-visible:ring-offset-2 focus-visible:ring-offset-ivory',
  secondary:
    'bg-stone text-charcoal border border-stone hover:bg-stone/80 focus-visible:ring-2 focus-visible:ring-olive focus-visible:ring-offset-2 focus-visible:ring-offset-ivory',
  outline:
    'bg-transparent text-charcoal border border-charcoal/30 hover:border-charcoal hover:bg-charcoal hover:text-ivory focus-visible:ring-2 focus-visible:ring-charcoal',
  ivory:
    'bg-ivory text-charcoal border border-ivory hover:bg-white focus-visible:ring-2 focus-visible:ring-ivory',
  ghost:
    'bg-transparent text-charcoal border border-transparent hover:bg-stone/50 focus-visible:ring-2 focus-visible:ring-olive',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs tracking-[0.16em]',
  md: 'px-6 py-3 text-xs tracking-[0.18em]',
  lg: 'px-8 py-4 text-xs tracking-[0.2em]',
};

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  children,
  ...rest
}: ButtonProps) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2.5 uppercase font-medium transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && 'w-full',
    className
  );

  if ('to' in rest && rest.to) {
    return (
      <Link to={rest.to} onClick={rest.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  const { type = 'button', ...buttonProps } = rest as ButtonAsButton;

  return (
    <button type={type} className={classes} {...buttonProps}>
      {children}
    </button>
  );
}

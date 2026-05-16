import { ButtonHTMLAttributes, forwardRef } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cn } from '@/lib/utils';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gold';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : 'button';
    return (
      <Comp
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center rounded-lg font-medium transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed tracking-wide',
          {
            'bg-charcoal-800 text-ivory-100 hover:bg-charcoal-900 focus:ring-charcoal-500 shadow-sm hover:shadow-md': variant === 'primary',
            'bg-charcoal-100 text-charcoal-800 hover:bg-charcoal-200 focus:ring-charcoal-400': variant === 'secondary',
            'border border-charcoal-300 text-charcoal-700 hover:bg-charcoal-50 focus:ring-charcoal-400': variant === 'outline',
            'text-charcoal-600 hover:bg-charcoal-50 focus:ring-charcoal-400': variant === 'ghost',
            'bg-gold-500 text-white hover:bg-gold-600 focus:ring-gold-400 shadow-sm hover:shadow-md': variant === 'gold',
            'px-3 py-1.5 text-sm': size === 'sm',
            'px-5 py-2.5 text-base': size === 'md',
            'px-7 py-3.5 text-base': size === 'lg',
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export default Button;

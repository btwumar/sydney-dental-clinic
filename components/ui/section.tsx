import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  variant?: 'default' | 'light' | 'dark' | 'accent' | 'ivory';
}

const variants = {
  default: 'bg-white',
  light: 'bg-ivory-50',
  dark: 'bg-charcoal-900 text-ivory-100',
  accent: 'bg-ivory-100',
  ivory: 'bg-ivory-100',
};

export default function Section({
  children,
  className,
  id,
  variant = 'default',
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn('py-16 sm:py-20 lg:py-24', variants[variant], className)}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 sm:px-6"
      >
        {children}
      </motion.div>
    </section>
  );
}

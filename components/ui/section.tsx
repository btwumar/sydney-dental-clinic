import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionProps {
  children: ReactNode;
  className?: string;
  id?: string;
  variant?: 'default' | 'light' | 'dark' | 'accent';
}

const variants = {
  default: 'bg-white',
  light: 'bg-gray-50',
  dark: 'bg-gray-900 text-white',
  accent: 'bg-primary-50',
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
      className={cn('py-16 md:py-24', variants[variant], className)}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4"
      >
        {children}
      </motion.div>
    </section>
  );
}

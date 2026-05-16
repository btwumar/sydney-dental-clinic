'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAVIGATION, BUSINESS_INFO } from '@/lib/constants';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-ivory-100/90 backdrop-blur-xl border-t border-gold-500/30 shadow-sm'
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6">
          <nav className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex flex-col items-start flex-shrink-0">
              <span className="font-sans text-sm sm:text-base tracking-widest uppercase text-charcoal-800 transition-colors duration-500">
                Sydney Dental
              </span>
              <span
                className={`font-display italic text-xs sm:text-sm transition-colors duration-500 ${
                  isScrolled ? 'text-gold-600' : 'text-gold-500'
                }`}
              >
                Aesthetics & Implants
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
              {NAVIGATION.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`group relative font-sans text-xs uppercase tracking-wider transition-colors duration-300 ${
                    pathname === item.href
                      ? 'text-charcoal-800'
                      : isScrolled
                        ? 'text-charcoal-500 hover:text-charcoal-800'
                        : 'text-charcoal-600 hover:text-charcoal-800'
                  }`}
                >
                  {item.name}
                  {/* Gold underline — always visible when active, appears on hover otherwise */}
                  <span
                    className={`absolute -bottom-1 left-0 h-[1.5px] bg-gold-500 transition-all duration-300 ${
                      pathname === item.href ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center space-x-3">
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-wider font-sans font-medium rounded border border-charcoal-300 text-charcoal-700 hover:border-gold-500 hover:text-gold-700 transition-all duration-300"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Now
              </a>
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-wider font-sans font-semibold bg-charcoal-800 text-gold-500 rounded hover:bg-charcoal-700 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <Calendar className="h-3.5 w-3.5" />
                Book Now
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden flex items-center justify-center w-11 h-11 rounded-lg text-charcoal-800 hover:bg-charcoal-100/50 active:bg-charcoal-200/50 transition-colors"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Full-Screen Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-charcoal-800/95 backdrop-blur-2xl md:hidden flex flex-col items-center justify-center"
          >
            {/* Close button — top right */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-5 right-5 w-11 h-11 flex items-center justify-center text-ivory-100 hover:text-gold-500 transition-colors"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>

            {/* Centered nav links with staggered entrance */}
            <nav className="flex flex-col items-center space-y-6">
              {NAVIGATION.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <Link
                    href={item.href}
                    className={`font-sans text-lg uppercase tracking-[0.2em] transition-colors duration-300 ${
                      pathname === item.href
                        ? 'text-gold-500'
                        : 'text-ivory-100 hover:text-gold-400'
                    }`}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* CTA buttons — staggered */}
            <div className="mt-12 flex flex-col items-center space-y-4">
              <motion.a
                href={`tel:${BUSINESS_INFO.phone}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, delay: NAVIGATION.length * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm uppercase tracking-wider font-sans font-medium border border-ivory-100/30 text-ivory-100 rounded hover:border-gold-500 hover:text-gold-500 transition-all duration-300"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </motion.a>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{
                  duration: 0.4,
                  delay: (NAVIGATION.length + 1) * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                <Link
                  href="/booking"
                  className="inline-flex items-center gap-2 px-8 py-3.5 text-sm uppercase tracking-wider font-sans font-semibold bg-gold-500 text-charcoal-800 rounded hover:bg-gold-400 transition-all duration-300"
                >
                  <Calendar className="h-4 w-4" />
                  Book Now
                </Link>
              </motion.div>
            </div>

            {/* Bottom branding */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute bottom-8 font-display italic text-xs text-ivory-100 tracking-wider"
            >
              Sydney Dental Aesthetics & Implants
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

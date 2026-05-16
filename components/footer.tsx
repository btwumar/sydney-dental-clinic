import Link from 'next/link';
import { Phone, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO, NAVIGATION } from '@/lib/constants';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-800 text-ivory-100 safe-area-bottom">
      {/* Gold divider at top */}
      <div className="h-[1px] bg-gradient-to-r from-transparent via-gold-500 to-transparent" />

      <div className="container mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex flex-col mb-6">
              <span className="font-sans text-sm tracking-widest uppercase text-ivory-100">
                Sydney Dental
              </span>
              <span className="font-display italic text-sm text-gold-500">
                Aesthetics & Implants
              </span>
            </div>
            <p className="text-sm text-ivory-300/70 leading-relaxed mb-6 max-w-xs">
              Premium dental care where precision meets artistry. We are committed to creating
              beautiful, lasting results in an environment of comfort and trust.
            </p>
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-sm ${
                    i < Math.floor(BUSINESS_INFO.rating)
                      ? 'text-gold-500'
                      : 'text-charcoal-600'
                  }`}
                >
                  ★
                </span>
              ))}
              <span className="ml-2 text-xs text-ivory-300/60">
                {BUSINESS_INFO.rating} ({BUSINESS_INFO.reviewCount} reviews)
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-widest text-gold-500 mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {NAVIGATION.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-ivory-300/70 hover:text-gold-500 transition-colors duration-300"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-widest text-gold-500 mb-6">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="h-4 w-4 text-gold-500/60 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-ivory-300/70 leading-relaxed">
                  {BUSINESS_INFO.address}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gold-500/60 flex-shrink-0" />
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="text-sm text-ivory-300/70 hover:text-gold-500 transition-colors duration-300"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gold-500/60 flex-shrink-0" />
                <a
                  href={`mailto:info@${BUSINESS_INFO.website}`}
                  className="text-sm text-ivory-300/70 hover:text-gold-500 transition-colors duration-300"
                >
                  info@{BUSINESS_INFO.website}
                </a>
              </li>
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="font-sans text-xs uppercase tracking-widest text-gold-500 mb-6">
              Hours
            </h4>
            <ul className="space-y-2.5">
              {Object.entries(BUSINESS_INFO.businessHours).map(([day, hours]) => (
                <li
                  key={day}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-ivory-300/60 capitalize font-sans text-xs tracking-wider">
                    {day}
                  </span>
                  <span className={`text-xs font-sans ${
                    hours === 'Closed' ? 'text-ivory-300/40' : 'text-ivory-300/70'
                  }`}>
                    {hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-charcoal-700 mt-12 pt-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-ivory-300/40 font-sans tracking-wider">
              &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
            </p>
            <p className="text-xs text-ivory-300/30 font-display italic">
              Designed with care
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

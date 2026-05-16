import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { BUSINESS_INFO, NAVIGATION } from '@/lib/constants';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white safe-area-bottom">
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-600">
                <span className="text-xl font-bold text-white">SD</span>
              </div>
              <div>
                <h3 className="font-semibold">Sydney Dental Aesthetics</h3>
                <p className="text-sm text-gray-400">& Implants</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Premium dental care with precision, artistry, and patient comfort at the heart of everything we do.
            </p>
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-lg ${
                    i < Math.floor(BUSINESS_INFO.rating)
                      ? 'text-yellow-400'
                      : 'text-gray-600'
                  }`}
                >
                  ★
                </span>
              ))}
              <span className="ml-2 text-sm text-gray-400">
                {BUSINESS_INFO.rating} ({BUSINESS_INFO.reviewCount} reviews)
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {NAVIGATION.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-sm text-gray-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">
                  {BUSINESS_INFO.address}
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-400 flex-shrink-0" />
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-400 flex-shrink-0" />
                <a
                  href={`mailto:info@${BUSINESS_INFO.website}`}
                  className="text-sm text-gray-400 hover:text-white transition-colors"
                >
                  info@{BUSINESS_INFO.website}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Business Hours</h4>
            <ul className="space-y-2">
              {Object.entries(BUSINESS_INFO.businessHours).map(([day, hours]) => (
                <li
                  key={day}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-gray-400 capitalize">{day}</span>
                  <span className="text-gray-300">{hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

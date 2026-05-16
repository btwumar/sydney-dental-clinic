import type { Metadata } from 'next';
import { Outfit, Playfair_Display } from 'next/font/google';
import './globals.css';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { BUSINESS_INFO } from '@/lib/constants';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--font-outfit',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-playfair',
  display: 'swap',
});

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
};

export const metadata: Metadata = {
  title: 'Sydney Dental Aesthetics and Implants | Premium Dental Care',
  description: 'Expert dental implants and cosmetic dentistry in Sydney CBD. Dr Dean Licenblat, Head Lecturer of the Australasian Implant Academy. Book your consultation today.',
  keywords: ['dental implants Sydney', 'cosmetic dentistry', 'wisdom teeth removal', 'dentist Sydney CBD', 'Dr Dean Licenblat'],
  authors: [{ name: BUSINESS_INFO.name }],
  openGraph: {
    title: BUSINESS_INFO.name,
    description: 'Premium dental care with precision, artistry, and patient comfort.',
    type: 'website',
    locale: 'en_AU',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-AU" className="scroll-smooth">
      <head>
        <link rel="canonical" href={`https://${BUSINESS_INFO.website}`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Dentist',
              name: BUSINESS_INFO.name,
              address: {
                '@type': 'PostalAddress',
                streetAddress: '1202/14 Martin Pl',
                addressLocality: 'Sydney',
                addressRegion: 'NSW',
                postalCode: '2000',
                addressCountry: 'AU',
              },
              telephone: BUSINESS_INFO.phone,
              url: `https://${BUSINESS_INFO.website}`,
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: BUSINESS_INFO.rating,
                reviewCount: BUSINESS_INFO.reviewCount,
              },
              priceRange: '$$$',
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '09:00',
                  closes: '17:00',
                },
              ],
            }),
          }}
        />
      </head>
      <body className={`${outfit.variable} ${playfair.variable} font-sans antialiased safe-area-top grain-overlay`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <div className="safe-area-bottom" />
      </body>
    </html>
  );
}

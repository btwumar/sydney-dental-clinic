'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Calendar, ArrowRight, Clock } from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '@/lib/constants';
import Section from '@/components/ui/section';
import Button from '@/components/ui/button';

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-b from-ivory-100 to-ivory-50 pt-24 sm:pt-32 pb-12 sm:pb-16">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-gold-500 font-medium tracking-widest uppercase text-sm mb-4">
              What We Offer
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-charcoal-900 mb-6 tracking-tight leading-tight">
              Our Services
            </h1>
            <div className="w-16 h-px bg-gold-500 mx-auto mb-6" />
            <p className="text-lg sm:text-xl text-charcoal-500 font-light leading-relaxed">
              Comprehensive dental care tailored to your unique needs, delivered with precision and compassion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Detail Sections */}
      {SERVICES.map((service, index) => (
        <Section key={service.id} variant={index % 2 === 0 ? 'default' : 'light'}>
          <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
            index % 2 === 1 ? 'lg:direction-rtl' : ''
          }`}>
            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={index % 2 === 1 ? 'order-2 lg:order-2' : ''}
            >
              <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-charcoal-800 to-charcoal-900 flex items-center justify-center overflow-hidden">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
                    <span className="text-2xl font-display font-bold text-gold-500">
                      {service.name.split(' ').map(w => w[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-ivory-100 mb-1 tracking-tight">
                    {service.name}
                  </h3>
                  <div className="flex items-center justify-center text-charcoal-400 text-sm">
                    <Clock className="h-3.5 w-3.5 mr-1.5" />
                    {service.duration} min appointment
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={index % 2 === 1 ? 'order-1 lg:order-1' : ''}
            >
              <p className="text-gold-500 font-medium tracking-widest uppercase text-sm mb-3">
                Service
              </p>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal-900 mb-5 tracking-tight">
                {service.name}
              </h2>
              <div className="w-12 h-px bg-gold-500 mb-6" />
              <p className="text-lg text-charcoal-600 mb-8 leading-relaxed">
                {service.description}
              </p>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-charcoal-900 uppercase tracking-widest mb-4">
                  Benefits
                </h3>
                <ul className="space-y-3">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center text-charcoal-600">
                      <CheckCircle2 className="h-5 w-5 text-gold-500 mr-3 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-8">
                <h3 className="text-sm font-semibold text-charcoal-900 uppercase tracking-widest mb-3">
                  Who This Is For
                </h3>
                <p className="text-charcoal-500 leading-relaxed">{service.whoFor}</p>
              </div>

              <Button variant="gold" size="lg" asChild>
                <a href="/booking">
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Consultation
                </a>
              </Button>
            </motion.div>
          </div>
        </Section>
      ))}

      {/* CTA Section */}
      <section className="bg-charcoal-800 py-16 sm:py-20 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-ivory-100 mb-6 tracking-tight">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-charcoal-300 mb-10 leading-relaxed">
              Book a consultation today and let us help you achieve your perfect smile.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="gold" size="lg" asChild>
                <a href="/booking">
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Appointment
                </a>
              </Button>
              <Button variant="outline" size="lg" className="border-charcoal-500 text-ivory-200 hover:bg-charcoal-700" asChild>
                <a href={`tel:${BUSINESS_INFO.phone}`}>
                  Call {BUSINESS_INFO.phone}
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

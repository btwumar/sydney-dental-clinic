'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Calendar, ArrowRight, Clock, Shield, Sparkles } from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '@/lib/constants';
import Section from '@/components/ui/section';
import Button from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function Services() {
  return (
    <>
      <section className="bg-gradient-to-br from-primary-50 via-white to-accent-50 pt-24 sm:pt-32 pb-12 sm:pb-16">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4 sm:mb-6">
              Our Services
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              Comprehensive dental care tailored to your unique needs, delivered with precision and compassion.
            </p>
          </motion.div>
        </div>
      </section>

      {SERVICES.map((service, index) => (
        <Section key={service.id} variant={index % 2 === 0 ? 'default' : 'light'}>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={index % 2 === 1 ? 'order-2 lg:order-1' : ''}
            >
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-white shadow-lg flex items-center justify-center">
                    <span className="text-3xl font-display font-bold text-primary-600">
                      {service.name.split(' ').map(w => w[0]).join('')}
                    </span>
                  </div>
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-2">
                    {service.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {service.duration} min appointment
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: index % 2 === 0 ? 30 : -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={index % 2 === 1 ? 'order-1 lg:order-2' : ''}
            >
              <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">
                {service.name}
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                {service.description}
              </p>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Benefits</h3>
                <ul className="space-y-2">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center text-gray-600">
                      <CheckCircle2 className="h-5 w-5 text-primary-600 mr-3 flex-shrink-0" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Who This Is For</h3>
                <p className="text-gray-600">{service.whoFor}</p>
              </div>

              <Button size="lg" asChild>
                <a href="/booking">
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Consultation
                </a>
              </Button>
            </motion.div>
          </div>
        </Section>
      ))}

      <Section variant="accent">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4 sm:mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8">
            Book a consultation today and let us help you achieve your perfect smile.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Button size="lg" asChild>
              <a href="/booking">
                <Calendar className="mr-2 h-5 w-5" />
                Book Appointment
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href={`tel:${BUSINESS_INFO.phone}`}>
                Call {BUSINESS_INFO.phone}
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

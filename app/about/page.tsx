'use client';

import { motion } from 'framer-motion';
import { Award, Users, Heart, Target, Calendar, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/constants';
import Section from '@/components/ui/section';
import Button from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function About() {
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
              About Sydney Dental Aesthetics and Implants
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              Where precision meets artistry, and patient comfort is at the heart of everything we do.
            </p>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-6">
              Our Story
            </h2>
            <p className="text-gray-600 mb-4">
              Sydney Dental Aesthetics and Implants was founded with a singular vision: to provide Sydney with dental care that combines clinical excellence with genuine patient comfort.
            </p>
            <p className="text-gray-600 mb-4">
              Located in the heart of Sydney CBD at 1202/14 Martin Place, our clinic has become a trusted destination for patients seeking premium dental implants and cosmetic dentistry.
            </p>
            <p className="text-gray-600">
              We believe that exceptional dental care is about more than just procedures—it's about building lasting relationships, understanding each patient's unique needs, and delivering results that transform lives.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-white shadow-lg flex items-center justify-center">
                  <span className="text-4xl font-display font-bold text-primary-600">SD</span>
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                  {BUSINESS_INFO.name}
                </h3>
                <p className="text-primary-600 font-medium mb-4">
                  Excellence in Dental Care
                </p>
                <p className="text-sm text-gray-600">
                  {BUSINESS_INFO.address}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      <Section variant="light">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3 sm:mb-4">
            Meet Dr Dean Licenblat
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Leading expert in implant and cosmetic dentistry
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-primary-100 to-accent-100 flex items-center justify-center">
              <div className="text-center p-8">
                <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-white shadow-lg flex items-center justify-center">
                  <span className="text-4xl font-display font-bold text-primary-600">DL</span>
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                  Dr Dean Licenblat
                </h3>
                <p className="text-primary-600 font-medium mb-4">
                  {BUSINESS_INFO.principalDentist.title}
                </p>
                <p className="text-sm text-gray-600">
                  Specialist in Dental Implants & Cosmetic Dentistry
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-display font-bold text-gray-900 mb-4">
              Expertise & Authority
            </h3>
            <p className="text-gray-600 mb-4">
              As the Head Lecturer of the Australasian Implant Academy (AIA), Dr Licenblat is at the forefront of dental implant education and practice in Australia.
            </p>
            <p className="text-gray-600 mb-4">
              His expertise spans complex implant procedures, full mouth reconstructions, and advanced cosmetic treatments. Patients consistently praise his precision, gentle approach, and ability to put them at ease.
            </p>
            <p className="text-gray-600 mb-6">
              Dr Licenblat believes in evidence-based dentistry combined with artistic vision—ensuring every treatment is both clinically sound and aesthetically beautiful.
            </p>
            <div className="flex items-center space-x-4">
              <Button asChild>
                <a href={`tel:${BUSINESS_INFO.phone}`}>
                  <Calendar className="mr-2 h-4 w-5" />
                  Book Consultation
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </Section>

      <Section>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4">
            Our Values
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Award,
              title: 'Excellence',
              description: 'We deliver the highest standard of dental care using proven techniques and modern technology.',
            },
            {
              icon: Heart,
              title: 'Compassion',
              description: 'Every patient is treated with warmth, respect, and genuine care for their comfort.',
            },
            {
              icon: Target,
              title: 'Precision',
              description: 'Meticulous attention to detail ensures optimal outcomes for every procedure.',
            },
            {
              icon: Users,
              title: 'Trust',
              description: 'Building lasting relationships through transparency, honesty, and consistent results.',
            },
          ].map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-100 mb-4">
                    <value.icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section variant="accent">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4 sm:mb-6">
            Experience the Difference
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8">
            Book a consultation with Dr Licenblat and discover how premium dental care can transform your smile and your confidence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Button size="lg" asChild>
              <a href="/booking">
                <Calendar className="mr-2 h-5 w-5" />
                Book Appointment
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/services">
                View Services
                <ArrowRight className="ml-2 h-4 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

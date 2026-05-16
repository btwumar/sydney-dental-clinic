'use client';

import { motion } from 'framer-motion';
import { Award, Users, Heart, Target, Calendar, ArrowRight, GraduationCap, Shield, Stethoscope } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/constants';
import Section from '@/components/ui/section';
import Button from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function About() {
  const values = [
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
  ];

  const credentials = [
    'Head Lecturer, Australasian Implant Academy (AIA)',
    'Specialist in Dental Implants & Cosmetic Dentistry',
    'Advanced Training in Full Mouth Reconstruction',
    'Fellow of the International Congress of Oral Implantologists',
  ];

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
              Our Story
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-charcoal-900 mb-6 tracking-tight leading-tight">
              About Sydney Dental
              <span className="block">Aesthetics & Implants</span>
            </h1>
            <div className="w-16 h-px bg-gold-500 mx-auto mb-6" />
            <p className="text-lg sm:text-xl text-charcoal-500 font-light leading-relaxed">
              Where precision meets artistry, and patient comfort is at the heart of everything we do.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story + Clinic Visual */}
      <Section variant="default">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold-500 font-medium tracking-widest uppercase text-sm mb-3">
              Established in Sydney CBD
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal-900 mb-6 tracking-tight">
              A Legacy of Dental Excellence
            </h2>
            <div className="space-y-4 text-charcoal-600 leading-relaxed">
              <p>
                Sydney Dental Aesthetics and Implants was founded with a singular vision: to provide Sydney with dental care that combines clinical excellence with genuine patient comfort.
              </p>
              <p>
                Located in the heart of Sydney CBD at 1202/14 Martin Place, our clinic has become a trusted destination for patients seeking premium dental implants and cosmetic dentistry.
              </p>
              <p>
                We believe that exceptional dental care is about more than just procedures — it is about building lasting relationships, understanding each patient&apos;s unique needs, and delivering results that transform lives.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-charcoal-800 to-charcoal-900 flex items-center justify-center overflow-hidden">
              <div className="text-center p-10">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center">
                  <Stethoscope className="h-10 w-10 text-gold-500" />
                </div>
                <h3 className="text-2xl font-display font-bold text-ivory-100 mb-2 tracking-tight">
                  {BUSINESS_INFO.name}
                </h3>
                <div className="w-10 h-px bg-gold-500 mx-auto my-4" />
                <p className="text-gold-400 font-medium text-sm tracking-widest uppercase mb-4">
                  Excellence in Dental Care
                </p>
                <p className="text-charcoal-300 text-sm leading-relaxed">
                  {BUSINESS_INFO.address}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      {/* Dr Dean Section */}
      <Section variant="light">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative order-2 lg:order-1"
          >
            <div className="aspect-[4/5] rounded-2xl bg-gradient-to-br from-ivory-200 to-ivory-300 flex items-center justify-center overflow-hidden">
              <div className="text-center p-10">
                <div className="w-28 h-28 mx-auto mb-6 rounded-full bg-white shadow-lg flex items-center justify-center">
                  <span className="text-4xl font-display font-bold text-gold-600">DL</span>
                </div>
                <h3 className="text-2xl font-display font-bold text-charcoal-900 mb-2 tracking-tight">
                  Dr Dean Licenblat
                </h3>
                <div className="w-10 h-px bg-gold-500 mx-auto my-4" />
                <p className="text-gold-600 font-medium text-sm tracking-wide">
                  {BUSINESS_INFO.principalDentist.title}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="order-1 lg:order-2"
          >
            <p className="text-gold-500 font-medium tracking-widest uppercase text-sm mb-3">
              Principal Dentist
            </p>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal-900 mb-6 tracking-tight">
              Meet Dr Dean Licenblat
            </h2>
            <div className="space-y-4 text-charcoal-600 leading-relaxed mb-8">
              <p>
                As the Head Lecturer of the Australasian Implant Academy (AIA), Dr Licenblat is at the forefront of dental implant education and practice in Australia.
              </p>
              <p>
                His expertise spans complex implant procedures, full mouth reconstructions, and advanced cosmetic treatments. Patients consistently praise his precision, gentle approach, and ability to put them at ease.
              </p>
              <p>
                Dr Licenblat believes in evidence-based dentistry combined with artistic vision — ensuring every treatment is both clinically sound and aesthetically beautiful.
              </p>
            </div>

            {/* Credentials */}
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-charcoal-900 uppercase tracking-widest mb-4">
                Credentials & Qualifications
              </h3>
              <ul className="space-y-3">
                {credentials.map((credential) => (
                  <li key={credential} className="flex items-start text-charcoal-600">
                    <GraduationCap className="h-5 w-5 text-gold-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{credential}</span>
                  </li>
                ))}
              </ul>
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

      {/* Values Section */}
      <Section variant="default">
        <div className="text-center mb-12 lg:mb-16">
          <p className="text-gold-500 font-medium tracking-widest uppercase text-sm mb-3">
            What Guides Us
          </p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal-900 mb-4 tracking-tight">
            Our Values
          </h2>
          <div className="w-16 h-px bg-gold-500 mx-auto mb-6" />
          <p className="text-lg text-charcoal-500 max-w-2xl mx-auto">
            The principles that guide everything we do
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full text-center border-charcoal-100 bg-ivory-50 hover:bg-white group">
                <CardContent className="pt-8 pb-6">
                  <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gold-50 border border-gold-200 mx-auto mb-5 group-hover:bg-gold-100 transition-colors duration-300">
                    <value.icon className="h-6 w-6 text-gold-500" />
                  </div>
                  <h3 className="text-lg font-display font-semibold text-charcoal-900 mb-2 tracking-tight">
                    {value.title}
                  </h3>
                  <p className="text-sm text-charcoal-500 leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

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
              Experience the Difference
            </h2>
            <p className="text-lg text-charcoal-300 mb-10 leading-relaxed">
              Book a consultation with Dr Licenblat and discover how premium dental care can transform your smile and your confidence.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="gold" size="lg" asChild>
                <a href="/booking">
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Appointment
                </a>
              </Button>
              <Button variant="outline" size="lg" className="border-charcoal-500 text-ivory-200 hover:bg-charcoal-700" asChild>
                <a href="/services">
                  View Services
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

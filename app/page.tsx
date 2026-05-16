'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Star,
  Phone,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Shield,
  Award,
  Heart,
} from 'lucide-react';
import { BUSINESS_INFO, SERVICES, TESTIMONIALS } from '@/lib/constants';
import Button from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] },
  }),
};

const features = [
  {
    icon: Shield,
    title: 'Uncompromising Safety',
    description:
      'Evidence-based protocols and hospital-grade sterilisation for complete peace of mind.',
  },
  {
    icon: Sparkles,
    title: 'Artistry & Precision',
    description:
      'Every restoration is sculpted to harmonise with your facial features and natural anatomy.',
  },
  {
    icon: Award,
    title: 'Academic Excellence',
    description:
      'Led by Dr Dean Licenblat, Head Lecturer of the Australasian Implant Academy.',
  },
  {
    icon: Heart,
    title: 'Gentle Patient Care',
    description:
      'A calm, unhurried environment where your comfort is our foremost priority.',
  },
];

export default function Home() {
  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/*  HERO                                                               */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative min-h-screen flex items-center bg-gradient-to-b from-ivory-100 to-ivory-200 pt-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center">
            {/* Rating Badge */}
            <motion.div
              custom={0}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="inline-flex items-center gap-2 bg-charcoal-700/90 backdrop-blur-sm rounded-full px-4 py-2 mb-8"
            >
              <Star className="h-4 w-4 text-gold-400 fill-gold-400" />
              <span className="text-sm font-medium text-ivory-100">
                {BUSINESS_INFO.rating} from {BUSINESS_INFO.reviewCount} reviews
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              custom={1}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="font-display text-5xl md:text-7xl font-bold text-charcoal-800 mb-6 leading-[1.1] tracking-tight"
            >
              World-Class Dental
              <br />
              <span className="relative inline-block">
                Excellence
                <span className="absolute -bottom-2 left-0 w-full h-[3px] bg-gold-500 rounded-full" />
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              custom={2}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-charcoal-400 font-light text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed"
            >
              Expert dental implants and cosmetic dentistry in Sydney CBD,
              led by {BUSINESS_INFO.principalDentist.name}.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              custom={3}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto bg-charcoal-800 text-ivory-100 hover:bg-charcoal-700 rounded-full px-8"
                asChild
              >
                <Link href="/booking">
                  <Calendar className="mr-2 h-5 w-5" />
                  Book Appointment
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-charcoal-800 text-charcoal-800 hover:bg-charcoal-800 hover:text-ivory-100 rounded-full px-8"
                asChild
              >
                <a href={`tel:${BUSINESS_INFO.phone}`}>
                  <Phone className="mr-2 h-5 w-5" />
                  Call Now
                </a>
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  WHY CHOOSE US                                                      */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 md:py-28 bg-ivory-50">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal-800 mb-4">
              Why Choose Us
            </h2>
            <p className="text-charcoal-400 max-w-lg mx-auto leading-relaxed">
              Experience dental care that combines precision, artistry, and genuine patient comfort.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="h-full border-none shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-white">
                  <CardContent className="pt-8 pb-7 px-6">
                    <div className="w-11 h-11 rounded-full bg-gold-50 flex items-center justify-center mb-5">
                      <feature.icon className="h-5 w-5 text-gold-500" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-charcoal-800 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-charcoal-400 leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  SERVICES PREVIEW                                                   */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal-800 mb-4">
              Our Services
            </h2>
            <p className="text-charcoal-400 max-w-lg mx-auto leading-relaxed">
              Comprehensive dental care tailored to your unique needs.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.slice(0, 3).map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="h-full border border-ivory-300 hover:border-gold-400 hover:-translate-y-1 transition-all duration-300 group">
                  <CardContent className="p-8">
                    <h3 className="font-display text-xl font-semibold text-charcoal-800 mb-3">
                      {service.name}
                    </h3>
                    <p className="text-sm text-charcoal-400 mb-5 leading-relaxed">
                      {service.description}
                    </p>
                    <ul className="space-y-2.5 mb-6">
                      {service.benefits.slice(0, 3).map((benefit) => (
                        <li
                          key={benefit}
                          className="flex items-center text-sm text-charcoal-500"
                        >
                          <CheckCircle2 className="h-4 w-4 text-gold-500 mr-2.5 flex-shrink-0" />
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href="/services"
                      className="inline-flex items-center text-sm font-medium text-charcoal-800 group-hover:text-gold-600 transition-colors"
                    >
                      Learn More
                      <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center mt-12"
          >
            <Link
              href="/services"
              className="relative inline-flex items-center text-charcoal-800 font-medium group"
            >
              View All Services
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              <span className="absolute -bottom-1 left-0 w-full h-[1.5px] bg-gold-500 scale-x-100 group-hover:scale-x-100 transition-transform origin-left" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  ABOUT DR DEAN                                                      */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 md:py-28 bg-ivory-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal-800 mb-3">
                Meet Dr Dean Licenblat
              </h2>

              {/* Gold separator */}
              <div className="w-16 h-[2px] bg-gold-500 mb-6" />

              <p className="text-charcoal-400 text-lg mb-5 leading-relaxed italic">
                &ldquo;Precision is not merely a technique &mdash; it is a philosophy that
                guides every restoration, every implant, every smile we create.&rdquo;
              </p>

              <p className="text-charcoal-400 mb-5 leading-relaxed">
                As the Head Lecturer of the Australasian Implant Academy (AIA),
                Dr Licenblat brings unparalleled expertise in implant and cosmetic
                dentistry to Sydney CBD. His approach combines advanced techniques
                with genuine patient comfort.
              </p>

              <ul className="space-y-3 mb-8">
                {[
                  'Head Lecturer, Australasian Implant Academy',
                  'Specialist in Dental Implants & Cosmetic Dentistry',
                  'Years of advanced clinical experience',
                  'Published researcher and educator',
                ].map((credential) => (
                  <li
                    key={credential}
                    className="flex items-start text-sm text-charcoal-500"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-gold-500 mt-1.5 mr-3 flex-shrink-0" />
                    {credential}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  className="bg-charcoal-800 text-ivory-100 hover:bg-charcoal-700 rounded-full px-7"
                  asChild
                >
                  <Link href="/about">
                    Learn More
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  className="border-charcoal-800 text-charcoal-800 hover:bg-charcoal-800 hover:text-ivory-100 rounded-full px-7"
                  asChild
                >
                  <Link href="/booking">Book Consultation</Link>
                </Button>
              </div>
            </motion.div>

            {/* Decorative visual placeholder */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-ivory-300 via-ivory-200 to-gold-100 relative">
                {/* Subtle decorative lines */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-28 h-28 mx-auto mb-6 rounded-full bg-white/70 backdrop-blur-sm flex items-center justify-center border border-gold-200">
                      <span className="text-4xl font-display font-bold text-charcoal-800">
                        DL
                      </span>
                    </div>
                    <h3 className="text-2xl font-display font-bold text-charcoal-800 mb-1">
                      Dr Dean Licenblat
                    </h3>
                    <p className="text-gold-600 font-medium text-sm tracking-wide uppercase">
                      Head Lecturer, AIA
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  TESTIMONIALS                                                       */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-14"
          >
            <h2 className="font-display text-3xl md:text-4xl font-bold text-charcoal-800 mb-4">
              What Our Patients Say
            </h2>
            <p className="text-charcoal-400 max-w-lg mx-auto leading-relaxed">
              Trusted by hundreds of patients across Sydney.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TESTIMONIALS.slice(0, 3).map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Card className="h-full border border-ivory-300 shadow-sm">
                  <CardContent className="p-8">
                    {/* Gold quote mark */}
                    <span className="block text-5xl font-display text-gold-400 leading-none mb-4">
                      &ldquo;
                    </span>
                    <p className="text-charcoal-500 mb-6 leading-relaxed text-[15px]">
                      {testimonial.text}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-charcoal-800 text-sm">
                        {testimonial.name}
                      </span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 text-gold-400 fill-gold-400"
                          />
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="text-center mt-12"
          >
            <Link
              href="/reviews"
              className="relative inline-flex items-center text-charcoal-800 font-medium group"
            >
              Read All Reviews
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              <span className="absolute -bottom-1 left-0 w-full h-[1.5px] bg-gold-500" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/*  CTA                                                                */}
      {/* ------------------------------------------------------------------ */}
      <section className="py-20 md:py-28 bg-charcoal-800">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-display text-3xl md:text-4xl font-bold text-ivory-100 mb-4">
                Ready to Transform Your Smile?
              </h2>
              <p className="text-ivory-400 mb-10 leading-relaxed">
                Book your consultation today and take the first step towards your perfect smile.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-gold-500 text-charcoal-900 hover:bg-gold-400 rounded-full px-8 font-semibold"
                  asChild
                >
                  <Link href="/booking">
                    <Calendar className="mr-2 h-5 w-5" />
                    Book Appointment
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto border-ivory-400 text-ivory-200 hover:bg-ivory-100 hover:text-charcoal-800 rounded-full px-8"
                  asChild
                >
                  <a href={`tel:${BUSINESS_INFO.phone}`}>
                    <Phone className="mr-2 h-5 w-5" />
                    {BUSINESS_INFO.phone}
                  </a>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

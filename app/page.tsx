'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Star, Phone, Calendar, CheckCircle2, ArrowRight, Sparkles, Shield, Clock, Heart } from 'lucide-react';
import { BUSINESS_INFO, SERVICES, TESTIMONIALS } from '@/lib/constants';
import Section from '@/components/ui/section';
import Button from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

export default function Home() {
  return (
    <>
      <section className="relative min-h-[85vh] md:min-h-screen flex items-center bg-gradient-to-br from-primary-50 via-white to-accent-50 pt-20 md:pt-20">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center space-x-2 bg-white rounded-full px-3 py-1.5 sm:px-4 sm:py-2 shadow-sm mb-4 sm:mb-6">
                <Star className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-yellow-400 fill-yellow-400" />
                <span className="text-xs sm:text-sm font-medium text-gray-700">
                  {BUSINESS_INFO.rating} from {BUSINESS_INFO.reviewCount} reviews
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
                Transform Your Smile with
                <span className="text-primary-600 block mt-1 sm:mt-2">
                  World-Class Dental Care
                </span>
              </h1>

              <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
                Expert dental implants and cosmetic dentistry in Sydney CBD.
                Led by Dr Dean Licenblat, Head Lecturer of the Australasian Implant Academy.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                <Button size="lg" className="w-full sm:w-auto" asChild>
                  <Link href="/booking">
                    <Calendar className="mr-2 h-5 w-5" />
                    Book Appointment
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="w-full sm:w-auto" asChild>
                  <a href={`tel:${BUSINESS_INFO.phone}`}>
                    <Phone className="mr-2 h-5 w-5" />
                    Call Now
                  </a>
                </Button>
                <Button variant="ghost" size="lg" className="w-full sm:w-auto" asChild>
                  <Link href="/services">
                    View Services
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-24 bg-gradient-to-t from-white to-transparent" />
      </section>

      <Section variant="light">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3 sm:mb-4">
            Why Choose Us
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Experience dental care that combines precision, artistry, and genuine patient comfort
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            {
              icon: Sparkles,
              title: 'Expert Care',
              description: 'Led by Dr Dean Licenblat, Head Lecturer of the Australasian Implant Academy',
            },
            {
              icon: Shield,
              title: 'Precision & Safety',
              description: 'Evidence-based treatments with the latest dental technology',
            },
            {
              icon: Heart,
              title: 'Patient Comfort',
              description: 'Gentle, reassuring care in a calm, modern environment',
            },
            {
              icon: Clock,
              title: 'Convenient Location',
              description: 'Central Sydney CBD location with flexible appointment times',
            },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary-100 mb-4">
                    <feature.icon className="h-6 w-6 text-primary-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section>
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3 sm:mb-4">
            Our Services
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Comprehensive dental care tailored to your unique needs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {SERVICES.slice(0, 3).map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow group">
                <CardHeader>
                  <CardTitle className="text-xl">{service.name}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 mb-4">
                    {service.benefits.slice(0, 2).map((benefit) => (
                      <li key={benefit} className="flex items-center text-sm text-gray-600">
                        <CheckCircle2 className="h-4 w-4 text-primary-600 mr-2 flex-shrink-0" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full group-hover:bg-primary-600 group-hover:text-white group-hover:border-primary-600 transition-colors" asChild>
                    <Link href="/services">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-5" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="ghost" asChild>
            <Link href="/services">
              View All Services
              <ArrowRight className="ml-2 h-4 w-5" />
            </Link>
          </Button>
        </div>
      </Section>

      <Section variant="light">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4 sm:mb-6">
              Meet Dr Dean Licenblat
            </h2>
            <p className="text-base sm:text-lg text-gray-600 mb-4">
              As the Head Lecturer of the Australasian Implant Academy (AIA), Dr Licenblat brings unparalleled expertise in implant and cosmetic dentistry to Sydney CBD.
            </p>
            <p className="text-gray-600 mb-6">
              With a focus on precision, artistry, and evidence-based care, Dr Licenblat has helped countless patients achieve their dream smiles. His approach combines advanced techniques with genuine patient comfort, ensuring every visit feels reassuring and professional.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4">
              <Button asChild>
                <Link href="/about">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-5" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/booking">
                  Book Consultation
                </Link>
              </Button>
            </div>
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
                  <span className="text-4xl font-display font-bold text-primary-600">DL</span>
                </div>
                <h3 className="text-2xl font-display font-bold text-gray-900 mb-2">
                  Dr Dean Licenblat
                </h3>
                <p className="text-primary-600 font-medium mb-4">
                  Head Lecturer, AIA
                </p>
                <p className="text-sm text-gray-600">
                  Specialist in Dental Implants & Cosmetic Dentistry
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Section>

      <Section>
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3 sm:mb-4">
            What Our Patients Say
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Trusted by hundreds of patients across Sydney
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full">
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4 italic">
                    &ldquo;{testimonial.text}&rdquo;
                  </p>
                  <p className="font-medium text-gray-900">
                    {testimonial.name}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Button variant="ghost" asChild>
            <Link href="/reviews">
              Read All Reviews
              <ArrowRight className="ml-2 h-4 w-5" />
            </Link>
          </Button>
        </div>
      </Section>

      <Section variant="accent">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4 sm:mb-6">
            Ready to Transform Your Smile?
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8">
            Book your consultation today and take the first step towards your perfect smile
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Button size="lg" asChild>
              <Link href="/booking">
                <Calendar className="mr-2 h-5 w-5" />
                Book Appointment
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href={`tel:${BUSINESS_INFO.phone}`}>
                <Phone className="mr-2 h-5 w-5" />
                {BUSINESS_INFO.phone}
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

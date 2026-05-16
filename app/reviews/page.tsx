'use client';

import { motion } from 'framer-motion';
import { Star, Quote, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, TESTIMONIALS } from '@/lib/constants';
import Section from '@/components/ui/section';
import Button from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Reviews() {
  const themes = [
    { name: 'Professional', icon: '👨‍⚕️' },
    { name: 'Gentle', icon: '🌸' },
    { name: 'Precise', icon: '🎯' },
    { name: 'Reassuring', icon: '💚' },
    { name: 'World-Class', icon: '🌟' },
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
            {/* Rating Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center space-x-3 bg-white rounded-full px-5 py-2.5 shadow-sm border border-charcoal-100 mb-6"
            >
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < Math.floor(BUSINESS_INFO.rating)
                        ? 'text-gold-500 fill-gold-500'
                        : 'text-charcoal-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm font-medium text-charcoal-700">
                {BUSINESS_INFO.rating} from {BUSINESS_INFO.reviewCount} reviews
              </span>
            </motion.div>

            <p className="text-gold-500 font-medium tracking-widest uppercase text-sm mb-4">
              Patient Testimonials
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-charcoal-900 mb-6 tracking-tight leading-tight">
              What Our Patients Say
            </h1>
            <div className="w-16 h-px bg-gold-500 mx-auto mb-6" />
            <p className="text-lg sm:text-xl text-charcoal-500 font-light leading-relaxed">
              Real reviews from real patients about their experience at Sydney Dental Aesthetics and Implants.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Theme Badges */}
      <Section variant="default">
        <div className="text-center mb-12">
          <p className="text-gold-500 font-medium tracking-widest uppercase text-sm mb-3">
            Patient Themes
          </p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal-900 mb-4 tracking-tight">
            What Patients Consistently Mention
          </h2>
          <div className="w-16 h-px bg-gold-500 mx-auto" />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {themes.map((theme, index) => (
            <motion.div
              key={theme.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <div className="inline-flex items-center space-x-2 bg-ivory-50 border border-gold-200 rounded-full px-5 py-2.5 hover:bg-gold-50 transition-colors duration-300">
                <span className="text-lg">{theme.icon}</span>
                <span className="text-sm font-medium text-charcoal-700">{theme.name}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Review Cards */}
        <div className="text-center mb-12">
          <p className="text-gold-500 font-medium tracking-widest uppercase text-sm mb-3">
            Recent Reviews
          </p>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-charcoal-900 mb-4 tracking-tight">
            Hear From Our Patients
          </h2>
          <div className="w-16 h-px bg-gold-500 mx-auto" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full border-charcoal-100 group">
                <CardContent className="pt-6">
                  {/* Stars */}
                  <div className="flex items-center space-x-1 mb-5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 text-gold-500 fill-gold-500"
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="relative mb-6">
                    <Quote className="absolute -top-2 -left-1 h-8 w-8 text-gold-200 opacity-60" />
                    <p className="text-charcoal-600 leading-relaxed pl-6 text-sm">
                      {testimonial.text}
                    </p>
                  </div>

                  {/* Author */}
                  <div className="flex items-center justify-between pt-4 border-t border-charcoal-100">
                    <div>
                      <p className="font-semibold text-charcoal-900 text-sm">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-charcoal-400 capitalize tracking-wide">
                        {testimonial.theme}
                      </p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center">
                      <span className="text-sm">
                        {testimonial.theme === 'professional' ? '👨‍⚕️' :
                         testimonial.theme === 'gentle' ? '🌸' :
                         testimonial.theme === 'precise' ? '🎯' :
                         testimonial.theme === 'reassuring' ? '💚' : '🌟'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Overall Rating */}
      <Section variant="light">
        <div className="max-w-4xl mx-auto">
          <Card className="border-charcoal-100 shadow-lg">
            <CardContent className="p-8 sm:p-10 md:p-12">
              <div className="text-center mb-10">
                <p className="text-gold-500 font-medium tracking-widest uppercase text-sm mb-3">
                  Overall Rating
                </p>
                <div className="flex items-center justify-center space-x-1.5 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-8 w-8 ${
                        i < Math.floor(BUSINESS_INFO.rating)
                          ? 'text-gold-500 fill-gold-500'
                          : 'text-charcoal-200'
                      }`}
                    />
                  ))}
                </div>
                <p className="text-5xl font-display font-bold text-charcoal-900 mb-2 tracking-tight">
                  {BUSINESS_INFO.rating}
                </p>
                <p className="text-charcoal-500">
                  Based on {BUSINESS_INFO.reviewCount} reviews
                </p>
              </div>

              {/* Progress Bars */}
              <div className="space-y-4">
                {[5, 4, 3, 2, 1].map((stars) => (
                  <div key={stars} className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1 w-24 justify-end">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < stars ? 'text-gold-500 fill-gold-500' : 'text-charcoal-200'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="flex-1 bg-charcoal-100 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${stars === 5 ? 85 : stars === 4 ? 10 : stars === 3 ? 3 : stars === 2 ? 1 : 1}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="bg-gold-500 h-2 rounded-full"
                      />
                    </div>
                    <span className="text-sm text-charcoal-500 w-12 text-right font-medium">
                      {stars === 5 ? 85 : stars === 4 ? 10 : stars === 3 ? 3 : stars === 2 ? 1 : 1}%
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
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
              Share Your Experience
            </h2>
            <p className="text-lg text-charcoal-300 mb-10 leading-relaxed">
              Had a great experience? We would love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="gold" size="lg" asChild>
                <a href="/contact">
                  Leave a Review
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button variant="outline" size="lg" className="border-charcoal-500 text-ivory-200 hover:bg-charcoal-700" asChild>
                <a href="/booking">
                  Book Appointment
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

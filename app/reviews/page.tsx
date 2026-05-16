'use client';

import { motion } from 'framer-motion';
import { Star, Quote, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO, TESTIMONIALS } from '@/lib/constants';
import Section from '@/components/ui/section';
import Button from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function Reviews() {
  const themes = [
    { name: 'Professional', icon: '👨‍⚕️', color: 'bg-blue-100 text-blue-700' },
    { name: 'Gentle', icon: '🌸', color: 'bg-pink-100 text-pink-700' },
    { name: 'Precise', icon: '🎯', color: 'bg-purple-100 text-purple-700' },
    { name: 'Reassuring', icon: '💚', color: 'bg-green-100 text-green-700' },
    { name: 'World-Class', icon: '🌟', color: 'bg-yellow-100 text-yellow-700' },
  ];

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
            <div className="inline-flex items-center space-x-2 bg-white rounded-full px-3 py-1.5 sm:px-4 sm:py-2 shadow-sm mb-4 sm:mb-6">
              <Star className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-yellow-400 fill-yellow-400" />
              <span className="text-xs sm:text-sm font-medium text-gray-700">
                {BUSINESS_INFO.rating} from {BUSINESS_INFO.reviewCount} reviews
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4 sm:mb-6">
              What Our Patients Say
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              Real reviews from real patients about their experience at Sydney Dental Aesthetics and Implants.
            </p>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3 sm:mb-4">
            Patient Themes
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            The qualities our patients consistently mention in their reviews
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-10 sm:mb-16">
          {themes.map((theme, index) => (
            <motion.div
              key={theme.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="text-center border-none shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="pt-6">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${theme.color} mb-3`}>
                    <span className="text-2xl">{theme.icon}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900">{theme.name}</h3>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gray-900 mb-3 sm:mb-4">
            Recent Reviews
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            Hear directly from our patients about their experience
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
              <Card className="h-full hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 text-yellow-400 fill-yellow-400"
                      />
                    ))}
                  </div>

                  <div className="relative mb-4">
                    <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary-200" />
                    <p className="text-gray-600 italic pl-6">
                      {testimonial.text}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-gray-500 capitalize">
                        {testimonial.theme}
                      </p>
                    </div>
                    <div className={`inline-flex items-center justify-center w-10 h-10 rounded-full ${
                      testimonial.theme === 'professional' ? 'bg-blue-100 text-blue-700' :
                      testimonial.theme === 'gentle' ? 'bg-pink-100 text-pink-700' :
                      testimonial.theme === 'precise' ? 'bg-purple-100 text-purple-700' :
                      testimonial.theme === 'reassuring' ? 'bg-green-100 text-green-700' :
                      'bg-yellow-100 text-yellow-700'
                    }`}>
                      <span className="text-lg">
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

      <Section variant="light">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg p-5 sm:p-8 md:p-12">
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-gray-900 mb-3 sm:mb-4">
                Overall Rating
              </h2>
              <div className="flex items-center justify-center space-x-2 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-8 w-8 ${
                      i < Math.floor(BUSINESS_INFO.rating)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <p className="text-4xl font-bold text-gray-900 mb-2">
                {BUSINESS_INFO.rating}
              </p>
              <p className="text-gray-600">
                Based on {BUSINESS_INFO.reviewCount} reviews
              </p>
            </div>

            <div className="space-y-4">
              {[5, 4, 3, 2, 1].map((stars) => (
              <div key={stars} className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 w-24">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < stars ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <div className="flex-1 bg-gray-200 rounded-full h-3">
                  <div
                    className="bg-yellow-400 h-3 rounded-full"
                    style={{
                      width: `${stars === 5 ? 85 : stars === 4 ? 10 : stars === 3 ? 3 : stars === 2 ? 1 : 1}%`,
                    }}
                  />
                </div>
                <span className="text-sm text-gray-600 w-12 text-right">
                  {stars === 5 ? 85 : stars === 4 ? 10 : stars === 3 ? 3 : stars === 2 ? 1 : 1}%
                </span>
              </div>
            ))}
            </div>
          </div>
        </div>
      </Section>

      <Section variant="accent">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-gray-900 mb-4 sm:mb-6">
            Share Your Experience
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8">
            Had a great experience? We'd love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <Button size="lg" asChild>
              <a href="/contact">
                Leave a Review
                <ArrowRight className="ml-2 h-4 w-5" />
              </a>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <a href="/booking">
                Book Appointment
              </a>
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}

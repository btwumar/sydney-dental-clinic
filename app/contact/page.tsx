'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '@/lib/constants';
import Section from '@/components/ui/section';
import Button from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Input from '@/components/ui/input';
import Textarea from '@/components/ui/textarea';

export default function Contact() {
  const contactInfo = [
    {
      icon: MapPin,
      label: 'Address',
      value: BUSINESS_INFO.address,
      href: null,
    },
    {
      icon: Phone,
      label: 'Phone',
      value: BUSINESS_INFO.phone,
      href: `tel:${BUSINESS_INFO.phone}`,
    },
    {
      icon: Mail,
      label: 'Email',
      value: `info@${BUSINESS_INFO.website}`,
      href: `mailto:info@${BUSINESS_INFO.website}`,
    },
    {
      icon: Clock,
      label: 'Hours',
      value: 'Mon - Fri: 9:00 AM - 5:00 PM',
      href: null,
    },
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
              Get in Touch
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-charcoal-900 mb-6 tracking-tight leading-tight">
              Contact Us
            </h1>
            <div className="w-16 h-px bg-gold-500 mx-auto mb-6" />
            <p className="text-lg sm:text-xl text-charcoal-500 font-light leading-relaxed">
              We are here to help you achieve your perfect smile. Reach out to us today.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <Section variant="default">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {contactInfo.map((item, index) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="h-full text-center border-charcoal-100 bg-ivory-50 hover:bg-white group">
                <CardContent className="pt-8 pb-6">
                  <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gold-50 border border-gold-200 mx-auto mb-4 group-hover:bg-gold-100 transition-colors duration-300">
                    <item.icon className="h-6 w-6 text-gold-500" />
                  </div>
                  <h3 className="text-xs font-semibold text-charcoal-400 uppercase tracking-widest mb-2">
                    {item.label}
                  </h3>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-charcoal-800 font-medium hover:text-gold-600 transition-colors text-sm"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="text-charcoal-800 font-medium text-sm">{item.value}</p>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Form + Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold-500 font-medium tracking-widest uppercase text-sm mb-3">
              Send a Message
            </p>
            <h2 className="text-3xl font-display font-bold text-charcoal-900 mb-8 tracking-tight">
              We Would Love to Hear From You
            </h2>

            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-charcoal-700 mb-2 uppercase tracking-widest">
                    Name
                  </label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    required
                    className="border-0 border-b border-charcoal-200 rounded-none px-0 focus:border-gold-500 focus:ring-0"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-charcoal-700 mb-2 uppercase tracking-widest">
                    Phone
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Your phone number"
                    required
                    className="border-0 border-b border-charcoal-200 rounded-none px-0 focus:border-gold-500 focus:ring-0"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-charcoal-700 mb-2 uppercase tracking-widest">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  className="border-0 border-b border-charcoal-200 rounded-none px-0 focus:border-gold-500 focus:ring-0"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-charcoal-700 mb-2 uppercase tracking-widest">
                  Message
                </label>
                <Textarea
                  id="message"
                  placeholder="How can we help you?"
                  rows={5}
                  required
                  className="border-0 border-b border-charcoal-200 rounded-none px-0 focus:border-gold-500 focus:ring-0 resize-none"
                />
              </div>

              <Button variant="gold" size="lg" className="w-full sm:w-auto" type="submit">
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </Button>
            </form>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-gold-500 font-medium tracking-widest uppercase text-sm mb-3">
              Our Location
            </p>
            <h2 className="text-3xl font-display font-bold text-charcoal-900 mb-8 tracking-tight">
              Find Us in Sydney CBD
            </h2>

            <div className="rounded-2xl overflow-hidden shadow-lg h-[400px] lg:h-full min-h-[350px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3311.5!2d151.2100!3d-33.8700!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzPCsDUyJzEyLjAiUyAxNTHCsDEyJzM2LjAiRQ!5e0!3m2!1sen!2sau!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sydney Dental Aesthetics and Implants Location"
              />
            </div>
          </motion.div>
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
              Ready to Visit?
            </h2>
            <p className="text-lg text-charcoal-300 mb-10 leading-relaxed">
              Book your appointment today and experience premium dental care.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button variant="gold" size="lg" asChild>
                <a href="/booking">
                  Book Appointment
                </a>
              </Button>
              <Button variant="outline" size="lg" className="border-charcoal-500 text-ivory-200 hover:bg-charcoal-700" asChild>
                <a href={`tel:${BUSINESS_INFO.phone}`}>
                  <Phone className="mr-2 h-4 w-4" />
                  {BUSINESS_INFO.phone}
                </a>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, CheckCircle2, ArrowRight, ArrowLeft, Phone, AlertCircle, Loader2, X } from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '@/lib/constants';
import { generateTimeSlots, getNextBusinessDay } from '@/lib/utils';
import Section from '@/components/ui/section';
import Button from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import Input from '@/components/ui/input';
import Textarea from '@/components/ui/textarea';

type BookingStep = 'service' | 'date' | 'details' | 'confirmation';

interface ToastState {
  show: boolean;
  message: string;
  type: 'success' | 'error';
  details?: string;
}

export default function Booking() {
  const [step, setStep] = useState<BookingStep>('service');
  const [selectedService, setSelectedService] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [toast, setToast] = useState<ToastState>({ show: false, message: '', type: 'success' });

  const timeSlots = generateTimeSlots();
  const minDate = getNextBusinessDay().toISOString().split('T')[0];

  const hideToast = () => setToast({ show: false, message: '', type: 'success' });

  const showToast = (message: string, type: 'success' | 'error', details?: string) => {
    setToast({ show: true, message, type, details });
    setTimeout(() => setToast({ show: false, message: '', type: 'success' }), 8000);
  };

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
    setStep('date');
  };

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep('details');
  };

  const handleDetailsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('confirmation');
  };

  const handleConfirm = async () => {
    if (!selectedService || !selectedDate || !selectedTime || !formData.name || !formData.email || !formData.phone) {
      showToast('Please fill in all required fields', 'error');
      return;
    }

    setIsSubmitting(true);

    try {
      const requestBody = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        serviceId: selectedService,
        appointmentDate: selectedDate,
        appointmentTime: selectedTime,
        notes: formData.notes || null,
      };

      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || data.details || 'Failed to create appointment');
      }

      setIsSubmitting(false);
      setIsSubmitted(true);
      showToast('Appointment booked successfully!', 'success');
    } catch (error) {
      setIsSubmitting(false);
      const errorMessage = error instanceof Error ? error.message : 'Failed to book appointment. Please try again.';
      const errorDetails = error instanceof Error ? error.message : '';
      showToast(errorMessage, 'error', errorDetails);
    }
  };

  const handleBack = () => {
    if (step === 'date') setStep('service');
    else if (step === 'details') setStep('date');
    else if (step === 'confirmation') setStep('details');
  };

  const stepLabels = ['Service', 'Date & Time', 'Details', 'Confirm'];
  const stepKeys: BookingStep[] = ['service', 'date', 'details', 'confirmation'];

  if (isSubmitted) {
    return (
      <>
        <Toast toast={toast} onClose={hideToast} />
        <section className="min-h-screen bg-gradient-to-b from-ivory-100 to-ivory-50 pt-24 sm:pt-32 pb-12 sm:pb-16">
          <div className="container mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto"
            >
              <Card className="border-charcoal-100 shadow-xl">
                <CardContent className="pt-12 pb-12 text-center">
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gold-50 border border-gold-200 mx-auto mb-6">
                    <CheckCircle2 className="h-10 w-10 text-gold-500" />
                  </div>
                  <h1 className="text-3xl font-display font-bold text-charcoal-900 mb-4 tracking-tight">
                    Booking Confirmed
                  </h1>
                  <p className="text-lg text-charcoal-500 mb-8">
                    Your appointment has been successfully booked. We will send you a confirmation email shortly.
                  </p>

                  <div className="bg-ivory-50 rounded-xl p-6 mb-8 text-left border border-charcoal-100">
                    <h3 className="font-semibold text-charcoal-900 mb-4 text-sm uppercase tracking-widest">Appointment Details</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-charcoal-500">Service</span>
                        <span className="font-medium text-charcoal-900">
                          {SERVICES.find(s => s.id === selectedService)?.name}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-charcoal-500">Date</span>
                        <span className="font-medium text-charcoal-900">{new Date(selectedDate).toLocaleDateString('en-AU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-charcoal-500">Time</span>
                        <span className="font-medium text-charcoal-900">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-charcoal-500">Name</span>
                        <span className="font-medium text-charcoal-900">{formData.name}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button variant="gold" size="lg" className="w-full" asChild>
                      <a href="/">
                        Return to Home
                      </a>
                    </Button>
                    <Button variant="outline" size="lg" className="w-full" asChild>
                      <a href={`tel:${BUSINESS_INFO.phone}`}>
                        <Phone className="mr-2 h-4 w-4" />
                        Call Us
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <Toast toast={toast} onClose={hideToast} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-ivory-100 to-ivory-50 pt-24 sm:pt-32 pb-12 sm:pb-16">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <p className="text-gold-500 font-medium tracking-widest uppercase text-sm mb-4">
              Schedule Your Visit
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-charcoal-900 mb-6 tracking-tight leading-tight">
              Book Your Appointment
            </h1>
            <div className="w-16 h-px bg-gold-500 mx-auto mb-6" />
            <p className="text-lg sm:text-xl text-charcoal-500 font-light">
              Schedule your visit in just a few simple steps
            </p>
          </motion.div>
        </div>
      </section>

      <Section variant="default">
        <div className="max-w-4xl mx-auto">
          {/* Step Indicator */}
          <div className="mb-10 sm:mb-12">
            <div className="flex items-center justify-between">
              {stepKeys.map((s, index) => (
                <div key={s} className="flex items-center flex-1">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-medium transition-all duration-300 ${
                    step === s
                      ? 'bg-gold-500 text-white shadow-md'
                      : index < stepKeys.indexOf(step)
                      ? 'bg-gold-500 text-white'
                      : 'bg-ivory-100 border border-charcoal-200 text-charcoal-400'
                  }`}>
                    {index < stepKeys.indexOf(step) ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <span>{index + 1}</span>
                    )}
                  </div>
                  {index < 3 && (
                    <div className={`flex-1 h-px mx-3 transition-colors duration-300 ${
                      index < stepKeys.indexOf(step)
                        ? 'bg-gold-500'
                        : 'bg-charcoal-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-3 text-xs text-charcoal-400 tracking-wide">
              {stepLabels.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
          </div>

          {/* Step Content */}
          <AnimatePresence mode="wait">
            {step === 'service' && (
              <motion.div
                key="service"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 mb-8 tracking-tight">
                  Select a Service
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {SERVICES.map((service) => (
                    <Card
                      key={service.id}
                      className={`cursor-pointer transition-all duration-300 ${
                        selectedService === service.id
                          ? 'ring-2 ring-gold-500 shadow-lg border-gold-300'
                          : 'hover:shadow-md border-charcoal-100'
                      }`}
                      onClick={() => handleServiceSelect(service.id)}
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-lg font-display font-semibold text-charcoal-900 tracking-tight">
                            {service.name}
                          </h3>
                          <div className="flex items-center text-sm text-charcoal-400">
                            <Clock className="h-4 w-4 mr-1" />
                            {service.duration}m
                          </div>
                        </div>
                        <p className="text-sm text-charcoal-500 mb-4 leading-relaxed">
                          {service.description}
                        </p>
                        <div className="flex items-center text-gold-600 font-medium text-sm">
                          Select
                          <ArrowRight className="ml-1.5 h-4 w-4" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {step === 'date' && (
              <motion.div
                key="date"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 mb-8 tracking-tight">
                  Select Date & Time
                </h2>

                <div className="mb-8">
                  <label className="block text-sm font-semibold text-charcoal-700 mb-3 uppercase tracking-widest">
                    Select Date
                  </label>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => handleDateSelect(e.target.value)}
                    min={minDate}
                    className="max-w-xs border-charcoal-200 focus:border-gold-500 focus:ring-gold-500"
                  />
                </div>

                {selectedDate && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                  >
                    <label className="block text-sm font-semibold text-charcoal-700 mb-3 uppercase tracking-widest">
                      Select Time
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          onClick={() => handleTimeSelect(time)}
                          className={`px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 border ${
                            selectedTime === time
                              ? 'bg-gold-500 text-white border-gold-500 shadow-md'
                              : 'bg-white border-charcoal-200 text-charcoal-700 hover:border-gold-300 hover:bg-gold-50'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                <div className="flex justify-between pt-4">
                  <Button variant="outline" onClick={handleBack}>
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Back
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 'details' && (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 mb-8 tracking-tight">
                  Your Details
                </h2>

                <Card className="border-charcoal-100">
                  <CardContent className="pt-6">
                    <form onSubmit={handleDetailsSubmit} className="space-y-6">
                      <div>
                        <label htmlFor="name" className="block text-sm font-semibold text-charcoal-700 mb-2 uppercase tracking-widest">
                          Full Name
                        </label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="John Doe"
                          required
                          className="border-0 border-b border-charcoal-200 rounded-none px-0 focus:border-gold-500 focus:ring-0"
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-semibold text-charcoal-700 mb-2 uppercase tracking-widest">
                          Email
                        </label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="john@example.com"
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
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+61 2 9233 3301"
                          required
                          className="border-0 border-b border-charcoal-200 rounded-none px-0 focus:border-gold-500 focus:ring-0"
                        />
                      </div>

                      <div>
                        <label htmlFor="notes" className="block text-sm font-semibold text-charcoal-700 mb-2 uppercase tracking-widest">
                          Notes <span className="font-normal text-charcoal-400 normal-case">(Optional)</span>
                        </label>
                        <Textarea
                          id="notes"
                          value={formData.notes}
                          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                          placeholder="Any specific concerns or requirements..."
                          rows={3}
                          className="border-0 border-b border-charcoal-200 rounded-none px-0 focus:border-gold-500 focus:ring-0 resize-none"
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row justify-between gap-3 pt-4">
                        <Button variant="outline" type="button" onClick={handleBack} className="w-full sm:w-auto order-2 sm:order-1">
                          <ArrowLeft className="mr-2 h-4 w-4" />
                          Back
                        </Button>
                        <Button variant="gold" type="submit" className="w-full sm:w-auto order-1 sm:order-2">
                          Continue
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {step === 'confirmation' && (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-charcoal-900 mb-8 tracking-tight">
                  Confirm Your Appointment
                </h2>

                <Card className="border-charcoal-100">
                  <CardContent className="pt-6">
                    <div className="space-y-5 mb-8">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gold-50 border border-gold-200">
                          <Calendar className="h-5 w-5 text-gold-500" />
                        </div>
                        <div>
                          <p className="text-xs text-charcoal-400 uppercase tracking-widest">Service</p>
                          <p className="font-display font-semibold text-charcoal-900">
                            {SERVICES.find(s => s.id === selectedService)?.name}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gold-50 border border-gold-200">
                          <Clock className="h-5 w-5 text-gold-500" />
                        </div>
                        <div>
                          <p className="text-xs text-charcoal-400 uppercase tracking-widest">Date & Time</p>
                          <p className="font-display font-semibold text-charcoal-900">
                            {new Date(selectedDate).toLocaleDateString('en-AU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            {' at '}
                            {selectedTime}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gold-50 border border-gold-200">
                          <User className="h-5 w-5 text-gold-500" />
                        </div>
                        <div>
                          <p className="text-xs text-charcoal-400 uppercase tracking-widest">Patient</p>
                          <p className="font-display font-semibold text-charcoal-900">{formData.name}</p>
                          <p className="text-sm text-charcoal-500">{formData.email}</p>
                          <p className="text-sm text-charcoal-500">{formData.phone}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between gap-3 pt-6 border-t border-charcoal-100">
                      <Button variant="outline" onClick={handleBack} disabled={isSubmitting} className="w-full sm:w-auto order-2 sm:order-1">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back
                      </Button>
                      <Button variant="gold" onClick={handleConfirm} disabled={isSubmitting} className="w-full sm:w-auto order-1 sm:order-2">
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Booking...
                          </>
                        ) : (
                          <>
                            Confirm Booking
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </>
                        )}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </Section>
    </>
  );
}

function Toast({ toast, onClose }: { toast: ToastState; onClose: () => void }) {
  if (!toast.show) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      className={`fixed top-4 right-4 z-[9999] max-w-md flex items-start gap-3 p-4 rounded-lg shadow-xl ${
        toast.type === 'success'
          ? 'bg-charcoal-800 text-ivory-100'
          : 'bg-red-600 text-white'
      }`}
    >
      {toast.type === 'success' ? (
        <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5 text-gold-400" />
      ) : (
        <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
      )}
      <div className="flex-1">
        <p className="text-sm font-medium">{toast.message}</p>
        {toast.details && (
          <p className="text-xs mt-1 opacity-70">{toast.details}</p>
        )}
      </div>
      <button
        onClick={onClose}
        className="flex-shrink-0 hover:opacity-70 transition-opacity"
      >
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  );
}

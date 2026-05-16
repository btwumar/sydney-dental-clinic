'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, CheckCircle2, ArrowRight, ArrowLeft, Phone, AlertCircle, Loader2, X } from 'lucide-react';
import { SERVICES, BUSINESS_INFO } from '@/lib/constants';
import { generateTimeSlots, getNextBusinessDay } from '@/lib/utils';
import Section from '@/components/ui/section';
import Button from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import Input from '@/components/ui/input';
import Select from '@/components/ui/select';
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

      console.log('Submitting booking:', requestBody);

      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();
      console.log('Response:', response.status, data);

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
      console.error('Booking error:', error);
      showToast(errorMessage, 'error', errorDetails);
    }
  };

  const handleBack = () => {
    if (step === 'date') setStep('service');
    else if (step === 'details') setStep('date');
    else if (step === 'confirmation') setStep('details');
  };

  if (isSubmitted) {
    return (
      <>
        <Toast toast={toast} onClose={hideToast} />
        <section className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50 pt-24 sm:pt-32 pb-12 sm:pb-16">
          <div className="container mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="max-w-2xl mx-auto"
            >
              <Card className="border-none shadow-2xl">
                <CardContent className="pt-12 pb-12 text-center">
                  <div className="flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mx-auto mb-6">
                    <CheckCircle2 className="h-10 w-10 text-green-600" />
                  </div>
                  <h1 className="text-3xl font-display font-bold text-gray-900 mb-4">
                    Booking Confirmed!
                  </h1>
                  <p className="text-lg text-gray-600 mb-8">
                    Your appointment has been successfully booked. We&apos;ll send you a confirmation email shortly.
                  </p>

                  <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left">
                    <h3 className="font-semibold text-gray-900 mb-4">Appointment Details</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Service:</span>
                        <span className="font-medium">
                          {SERVICES.find(s => s.id === selectedService)?.name}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Date:</span>
                        <span className="font-medium">{new Date(selectedDate).toLocaleDateString('en-AU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Time:</span>
                        <span className="font-medium">{selectedTime}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Name:</span>
                        <span className="font-medium">{formData.name}</span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Button size="lg" className="w-full" asChild>
                      <a href="/">
                        Return to Home
                      </a>
                    </Button>
                    <Button variant="outline" size="lg" className="w-full" asChild>
                      <a href={`tel:${BUSINESS_INFO.phone}`}>
                        <Phone className="mr-2 h-4 w-5" />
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
      <section className="bg-gradient-to-br from-primary-50 via-white to-accent-50 pt-24 sm:pt-32 pb-12 sm:pb-16">
        <div className="container mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 mb-4 sm:mb-6">
              Book Your Appointment
            </h1>
            <p className="text-base sm:text-lg text-gray-600">
              Schedule your visit in just a few simple steps
            </p>
          </motion.div>
        </div>
      </section>

      <Section>
        <div className="max-w-4xl mx-auto">
          <div className="mb-6 sm:mb-8">
            <div className="flex items-center justify-between">
              {['service', 'date', 'details', 'confirmation'].map((s, index) => (
                <div key={s} className="flex items-center flex-1">
                  <div className={`flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full text-sm sm:text-base ${
                    step === s || (s === 'confirmation' && isSubmitted)
                      ? 'bg-primary-600 text-white'
                      : index < ['service', 'date', 'details', 'confirmation'].indexOf(step)
                      ? 'bg-primary-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}>
                    {index < ['service', 'date', 'details', 'confirmation'].indexOf(step) || s === step ? (
                      <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5" />
                    ) : (
                      <span className="text-xs sm:text-sm font-medium">{index + 1}</span>
                    )}
                  </div>
                  {index < 3 && (
                    <div className={`flex-1 h-0.5 sm:h-1 mx-1 sm:mx-2 ${
                      index < ['service', 'date', 'details', 'confirmation'].indexOf(step)
                        ? 'bg-primary-600'
                        : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[10px] sm:text-xs text-gray-600">
              <span>Service</span>
              <span>Date & Time</span>
              <span>Details</span>
              <span>Confirm</span>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {step === 'service' && (
              <motion.div
                key="service"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 mb-4 sm:mb-6">
                  Select a Service
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {SERVICES.map((service) => (
                    <Card
                      key={service.id}
                      className={`cursor-pointer transition-all hover:shadow-lg ${
                        selectedService === service.id
                          ? 'ring-2 ring-primary-600 shadow-lg'
                          : ''
                      }`}
                      onClick={() => handleServiceSelect(service.id)}
                    >
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between mb-3">
                          <h3 className="text-lg font-semibold text-gray-900">
                            {service.name}
                          </h3>
                          <div className="flex items-center text-sm text-gray-600">
                            <Clock className="h-4 w-4 mr-1" />
                            {service.duration}m
                          </div>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">
                          {service.description}
                        </p>
                        <div className="flex items-center text-primary-600">
                          Select
                          <ArrowRight className="ml-1 h-4 w-4" />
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
              >
                <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 mb-4 sm:mb-6">
                  Select Date & Time
                </h2>

                <div className="mb-4 sm:mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Date
                  </label>
                  <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => handleDateSelect(e.target.value)}
                    min={minDate}
                    className="max-w-xs"
                  />
                </div>

                {selectedDate && (
                  <div className="mb-4 sm:mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Select Time
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          onClick={() => handleTimeSelect(time)}
                          className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                            selectedTime === time
                              ? 'bg-primary-600 text-white'
                              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-between">
                  <Button variant="outline" onClick={handleBack}>
                    <ArrowLeft className="mr-2 h-4 w-5" />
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
              >
                <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 mb-4 sm:mb-6">
                  Your Details
                </h2>

                <Card>
                  <CardContent className="pt-4 sm:pt-6">
                    <form onSubmit={handleDetailsSubmit} className="space-y-3 sm:space-y-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
                          Full Name *
                        </label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="John Doe"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                          Email *
                        </label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="john@example.com"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                          Phone *
                        </label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+61 2 9233 3301"
                          required
                        />
                      </div>

                      <div>
                        <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-1">
                          Notes (Optional)
                        </label>
                        <Textarea
                          id="notes"
                          value={formData.notes}
                          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                          placeholder="Any specific concerns or requirements..."
                          rows={3}
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row justify-between gap-3 pt-4">
                        <Button variant="outline" type="button" onClick={handleBack} className="w-full sm:w-auto order-2 sm:order-1">
                          <ArrowLeft className="mr-2 h-4 w-5" />
                          Back
                        </Button>
                        <Button type="submit" className="w-full sm:w-auto order-1 sm:order-2">
                          Continue
                          <ArrowRight className="ml-2 h-4 w-5" />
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
              >
                <h2 className="text-xl sm:text-2xl font-display font-bold text-gray-900 mb-4 sm:mb-6">
                  Confirm Your Appointment
                </h2>

                <Card>
                  <CardContent className="pt-4 sm:pt-6">
                    <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-6">
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-100">
                          <Calendar className="h-5 w-5 text-primary-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Service</p>
                          <p className="font-medium">
                            {SERVICES.find(s => s.id === selectedService)?.name}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-100">
                          <Clock className="h-5 w-5 text-primary-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Date & Time</p>
                          <p className="font-medium">
                            {new Date(selectedDate).toLocaleDateString('en-AU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                            {' at '}
                            {selectedTime}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary-100">
                          <User className="h-5 w-5 text-primary-600" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">Patient</p>
                          <p className="font-medium">{formData.name}</p>
                          <p className="text-sm text-gray-600">{formData.email}</p>
                          <p className="text-sm text-gray-600">{formData.phone}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row justify-between gap-3 pt-4 border-t">
                      <Button variant="outline" onClick={handleBack} disabled={isSubmitting} className="w-full sm:w-auto order-2 sm:order-1">
                        <ArrowLeft className="mr-2 h-4 w-5" />
                        Back
                      </Button>
                      <Button onClick={handleConfirm} disabled={isSubmitting} className="w-full sm:w-auto order-1 sm:order-2">
                        {isSubmitting ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-5 animate-spin" />
                            Booking...
                          </>
                        ) : (
                          <>
                            Confirm Booking
                            <ArrowRight className="ml-2 h-4 w-5" />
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
          ? 'bg-green-500 text-white'
          : 'bg-red-500 text-white'
      }`}
    >
      {toast.type === 'success' ? (
        <CheckCircle2 className="h-5 w-5 flex-shrink-0 mt-0.5" />
      ) : (
        <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
      )}
      <div className="flex-1">
        <p className="text-sm font-medium">{toast.message}</p>
        {toast.details && (
          <p className="text-xs mt-1 opacity-80">{toast.details}</p>
        )}
      </div>
      <button 
        onClick={onClose}
        className="flex-shrink-0 hover:opacity-70"
      >
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  );
}
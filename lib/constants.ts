export const BUSINESS_INFO = {
  name: 'Sydney Dental Aesthetics and Implants',
  address: '1202/14 Martin Pl, Sydney NSW 2000, Australia',
  website: 'sdai.com.au',
  phone: '+61 2 9233 3301',
  rating: 4.8,
  reviewCount: 85,
  type: 'Dental clinic',
  principalDentist: {
    name: 'Dr Dean Licenblat',
    title: 'Head Lecturer of the Australasian Implant Academy (AIA)',
  },
  businessHours: {
    monday: '9:00 AM - 5:00 PM',
    tuesday: '9:00 AM - 5:00 PM',
    wednesday: '9:00 AM - 5:00 PM',
    thursday: '9:00 AM - 5:00 PM',
    friday: '9:00 AM - 5:00 PM',
    saturday: 'Closed',
    sunday: 'Closed',
  },
};

export const SERVICES = [
  {
    id: 'dental-implants',
    name: 'Dental Implants',
    description: 'Restore your smile with premium dental implants that look and feel natural. Our advanced implant procedures provide lasting solutions for missing teeth.',
    benefits: ['Natural appearance', 'Long-lasting solution', 'Improved chewing ability', 'Prevents bone loss'],
    whoFor: 'Patients with missing teeth seeking permanent restoration',
    duration: 60,
  },
  {
    id: 'cosmetic-dentistry',
    name: 'Cosmetic Dentistry',
    description: 'Transform your smile with our comprehensive cosmetic treatments including veneers, bonding, and smile makeovers.',
    benefits: ['Enhanced confidence', 'Customized treatment plans', 'Natural-looking results', 'Quick recovery'],
    whoFor: 'Anyone looking to improve their smile aesthetics',
    duration: 45,
  },
  {
    id: 'wisdom-teeth',
    name: 'Wisdom Teeth Removal',
    description: 'Safe and comfortable wisdom teeth extraction performed with precision and care using modern techniques.',
    benefits: ['Prevents crowding', 'Reduces infection risk', 'Minimal discomfort', 'Expert surgical care'],
    whoFor: 'Patients with problematic wisdom teeth',
    duration: 30,
  },
  {
    id: 'general-dentistry',
    name: 'General Dentistry',
    description: 'Comprehensive dental care including check-ups, cleanings, fillings, and routine procedures to maintain optimal oral health.',
    benefits: ['Preventive care', 'Early problem detection', 'Professional cleaning', 'Personalized advice'],
    whoFor: 'Everyone seeking routine dental care',
    duration: 30,
  },
  {
    id: 'preventive-care',
    name: 'Preventive Care',
    description: 'Proactive dental health services including fluoride treatments, sealants, and education to prevent future dental issues.',
    benefits: ['Reduces future costs', 'Maintains oral health', 'Custom prevention plans', 'Expert guidance'],
    whoFor: 'Patients focused on long-term dental health',
    duration: 30,
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah M.',
    rating: 5,
    text: 'Dr Licenblat is incredibly professional and gentle. I felt completely at ease throughout my implant procedure. The results exceeded my expectations.',
    theme: 'professional',
  },
  {
    id: 2,
    name: 'James T.',
    rating: 5,
    text: 'The precision and attention to detail here is remarkable. My smile transformation was handled with such care and expertise.',
    theme: 'precise',
  },
  {
    id: 3,
    name: 'Emma L.',
    rating: 5,
    text: 'From the moment I walked in, I felt reassured. The team is warm, knowledgeable, and truly cares about their patients.',
    theme: 'reassuring',
  },
  {
    id: 4,
    name: 'Michael R.',
    rating: 5,
    text: 'World-class cosmetic dentistry. The results are natural and beautiful. I couldn\'t be happier with my new smile.',
    theme: 'world-class',
  },
  {
    id: 5,
    name: 'Lisa K.',
    rating: 5,
    text: 'Gentle, precise, and professional. The entire experience was seamless and comfortable. Highly recommend for any dental work.',
    theme: 'gentle',
  },
];

export const NAVIGATION = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Reviews', href: '/reviews' },
  { name: 'Contact', href: '/contact' },
];

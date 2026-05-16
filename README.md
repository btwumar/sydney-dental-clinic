# Sydney Dental Aesthetics and Implants

A premium, production-ready full-stack dental clinic website with an elegant, calm, high-trust user experience. Built with Next.js 14, Tailwind CSS, Framer Motion, and Supabase.

## Features

- **Modern, Premium Design**: Clean dental aesthetic with white space, soft neutrals, and subtle blue/teal accents
- **Responsive Layout**: Mobile-first design that works beautifully on all devices
- **Smooth Animations**: Tasteful micro-interactions and transitions using Framer Motion
- **Appointment Booking System**: Complete multi-step booking flow with date/time selection
- **Admin Dashboard**: Secure admin panel for managing appointments and availability
- **SEO Optimized**: Local SEO for Sydney dental clinic queries with structured data
- **Real Database**: Supabase backend for persistent data storage

## Pages

1. **Home** - Hero section, services overview, testimonials, CTAs
2. **About** - Clinic story, Dr Dean Licenblat profile, team philosophy
3. **Services** - Detailed service pages for implants, cosmetic dentistry, wisdom teeth, general dentistry, preventive care
4. **Reviews** - Patient testimonials with 4.8-star rating display
5. **Contact** - Contact form, Google Maps embed, business hours
6. **Booking** - Multi-step appointment booking system
7. **Admin** - Secure dashboard for appointment management

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React
- **Language**: TypeScript

## Getting Started

### Prerequisites

- Node.js 18+ installed
- A Supabase account (free tier works)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd sydney-dental-clinic
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**

   a. Create a new project at [supabase.com](https://supabase.com)

   b. Go to the SQL Editor in your Supabase dashboard

   c. Copy and run the contents of `database/schema.sql`

   d. Get your project URL and anon key from Settings > API

4. **Configure environment variables**

   Create a `.env.local` file in the root directory:

   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` with your Supabase credentials:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

5. **Run the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

## Database Schema

The application uses the following tables:

- **services** - Available dental services
- **appointments** - Patient appointments
- **availability** - Time slot availability
- **admin_users** - Admin dashboard users
- **contact_submissions** - Contact form submissions

See `database/schema.sql` for the complete schema definition.

## Admin Dashboard

Access the admin dashboard at `/admin`.

**Default credentials** (you'll need to create an admin user in the database):

- Email: admin@sdai.com.au
- Password: (set during initial setup)

To create an admin user, run this in Supabase SQL Editor:

```sql
INSERT INTO admin_users (email, password_hash, name)
VALUES ('admin@sdai.com.au', 'your_hashed_password', 'Admin User');
```

**Note**: In production, use proper password hashing (bcrypt/argon2).

## Deployment

### Vercel (Recommended)

1. **Push your code to GitHub**

2. **Deploy to Vercel**

   ```bash
   npm install -g vercel
   vercel
   ```

3. **Add environment variables** in Vercel dashboard:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anon key | Yes |
| `SMTP_HOST` | SMTP server for emails | No |
| `SMTP_PORT` | SMTP port | No |
| `SMTP_USER` | SMTP username | No |
| `SMTP_PASSWORD` | SMTP password | No |
| `SMTP_FROM` | From email address | No |

## Business Information

The following business details are used throughout the site:

- **Name**: Sydney Dental Aesthetics and Implants
- **Address**: 1202/14 Martin Pl, Sydney NSW 2000, Australia
- **Phone**: +61 2 9233 3301
- **Website**: sdai.com.au
- **Rating**: 4.8 from 85 reviews
- **Principal Dentist**: Dr Dean Licenblat
- **Title**: Head Lecturer of the Australasian Implant Academy (AIA)

To update these details, edit `lib/constants.ts`.

## Customization

### Colors

Edit `tailwind.config.ts` to customize the color scheme:

```typescript
colors: {
  primary: {
    // Your primary colors
  },
  accent: {
    // Your accent colors
  },
}
```

### Services

Add or modify services in `lib/constants.ts`:

```typescript
export const SERVICES = [
  {
    id: 'your-service-id',
    name: 'Service Name',
    description: 'Service description',
    benefits: ['Benefit 1', 'Benefit 2'],
    whoFor: 'Who this service is for',
    duration: 30, // minutes
  },
  // ...
];
```

### Testimonials

Update testimonials in `lib/constants.ts`:

```typescript
export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Patient Name',
    rating: 5,
    text: 'Review text...',
    theme: 'professional',
  },
  // ...
];
```

## Performance

The site is optimized for performance:

- Image optimization with Next.js Image component
- Code splitting and lazy loading
- SEO meta tags and structured data
- Minimal JavaScript bundle size
- Fast initial page load

## Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Screen reader friendly
- WCAG AA compliant

## Security

- Row Level Security (RLS) on Supabase tables
- Input validation on all forms
- SQL injection prevention
- XSS protection
- Secure admin authentication

## Support

For issues or questions:
- Open an issue on GitHub
- Contact the development team

## License

This project is proprietary software. All rights reserved.

---

Built with ❤️ for Sydney Dental Aesthetics and Implants

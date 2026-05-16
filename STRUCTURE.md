# Project Structure

```
sydney-dental-clinic/
├── app/                          # Next.js App Router pages
│   ├── about/
│   │   └── page.tsx             # About page
│   ├── admin/
│   │   └── page.tsx             # Admin dashboard
│   ├── api/                     # API routes
│   │   ├── appointments/
│   │   │   └── route.ts        # Appointment CRUD
│   │   ├── availability/
│   │   │   └── route.ts        # Availability checking
│   │   ├── contact/
│   │   │   └── route.ts        # Contact form submissions
│   │   └── services/
│   │       └── route.ts        # Services list
│   ├── booking/
│   │   └── page.tsx            # Booking system
│   ├── contact/
│   │   └── page.tsx            # Contact page
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   ├── reviews/
│   │   └── page.tsx            # Reviews page
│   ├── services/
│   │   └── page.tsx            # Services page
│   └── globals.css            # Global styles
├── components/                  # React components
│   ├── ui/                     # Reusable UI components
│   │   ├── button.tsx          # Button component
│   │   ├── card.tsx            # Card components
│   │   ├── input.tsx           # Input component
│   │   ├── modal.tsx           # Modal component
│   │   ├── section.tsx         # Section component
│   │   ├── select.tsx          # Select component
│   │   └── textarea.tsx        # Textarea component
│   ├── footer.tsx              # Footer component
│   └── header.tsx              # Header component
├── lib/                        # Utility libraries
│   ├── constants.ts            # Business constants
│   ├── supabase.ts             # Supabase client
│   └── utils.ts                # Utility functions
├── public/                     # Static assets
├── database/                   # Database files
│   └── schema.sql             # Database schema
├── .env.example               # Environment variables template
├── .eslintrc.json             # ESLint configuration
├── .gitignore                 # Git ignore rules
├── DEPLOYMENT.md              # Deployment guide
├── next.config.js            # Next.js configuration
├── package.json              # Dependencies
├── postcss.config.js         # PostCSS configuration
├── README.md                 # Project documentation
├── tailwind.config.ts        # Tailwind configuration
└── tsconfig.json             # TypeScript configuration
```

## Key Files Explained

### Pages (`app/`)

- **page.tsx**: Home page with hero, services, testimonials
- **about/page.tsx**: Clinic story and Dr Licenblat profile
- **services/page.tsx**: Detailed service descriptions
- **reviews/page.tsx**: Patient testimonials and ratings
- **contact/page.tsx**: Contact form and location info
- **booking/page.tsx**: Multi-step appointment booking
- **admin/page.tsx**: Secure admin dashboard

### Components (`components/`)

- **ui/**: Reusable UI components with consistent styling
- **header.tsx**: Navigation with mobile menu
- **footer.tsx**: Site footer with contact info

### API Routes (`app/api/`)

- **appointments**: Create and list appointments
- **availability**: Check time slot availability
- **contact**: Handle contact form submissions
- **services**: List available services

### Libraries (`lib/`)

- **constants.ts**: Business info, services, testimonials
- **supabase.ts**: Supabase client with TypeScript types
- **utils.ts**: Helper functions (formatting, validation)

### Configuration Files

- **tailwind.config.ts**: Custom colors and design tokens
- **next.config.js**: Next.js configuration
- **tsconfig.json**: TypeScript configuration
- **package.json**: Dependencies and scripts

## Adding New Pages

1. Create directory in `app/`
2. Add `page.tsx` file
3. Export default component
4. Add navigation link in `components/header.tsx`

## Adding New Components

1. Create file in `components/ui/`
2. Export as default
3. Import and use in pages

## Adding New API Routes

1. Create directory in `app/api/`
2. Add `route.ts` file
3. Export GET, POST, PUT, DELETE functions

## Database Changes

1. Update `database/schema.sql`
2. Run in Supabase SQL Editor
3. Update TypeScript types in `lib/supabase.ts`
4. Update API routes if needed

## Styling Guidelines

- Use Tailwind utility classes
- Follow existing color scheme (primary, accent)
- Maintain consistent spacing
- Use responsive prefixes (md:, lg:)
- Test on mobile devices

## Code Style

- Use TypeScript for type safety
- Follow React best practices
- Keep components under 500 lines
- Use descriptive variable names
- Add comments for complex logic

## Performance Considerations

- Use Next.js Image for images
- Implement code splitting
- Optimize bundle size
- Use server components where possible
- Lazy load heavy components

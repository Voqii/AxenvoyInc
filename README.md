# Axenvoy - Portfolio of Innovation

A stunning, modern landing page for an umbrella holding company showcasing serial entrepreneurial ventures with sophistication and innovation.

## Features

- **Hero Section**: Bold animated hero with gradient mesh background and floating particles
- **Subsidiary Showcase**: Interactive card grid displaying portfolio companies with hover effects
- **Core Values**: Philosophy section highlighting company principles
- **Impact Metrics**: Animated counters showing company statistics
- **Professional Footer**: Comprehensive footer with contact information and social links
- **Fully Responsive**: Mobile-first design that works beautifully on all devices
- **Dark Mode Ready**: Complete dark mode support (can be toggled via theme switcher)
- **Accessibility**: WCAG 2.1 AA compliant with proper ARIA labels and keyboard navigation
- **Performance Optimized**: Built with Next.js 15 for optimal Core Web Vitals
- **TypeScript**: Full type safety throughout the application
- **Animations**: Smooth Framer Motion animations for delightful user experience

## Tech Stack

- **Framework**: Next.js 15.5 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 11.15
- **Language**: TypeScript 5.7
- **Fonts**: Inter & Space Grotesk (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with fonts and metadata
│   ├── page.tsx            # Home page
│   └── globals.css         # Global styles
├── components/
│   ├── sections/
│   │   ├── Hero.tsx        # Hero section with animations
│   │   ├── Ventures.tsx    # Portfolio companies showcase
│   │   ├── Values.tsx      # Core values/philosophy
│   │   ├── Metrics.tsx     # Impact metrics with counters
│   │   └── Footer.tsx      # Footer with contact info
│   └── ui/
│       ├── SubsidiaryCard.tsx   # Reusable company card
│       ├── ValueCard.tsx        # Reusable value card
│       └── MetricCounter.tsx    # Animated metric counter
├── types/
│   └── index.ts            # TypeScript interfaces
└── tailwind.config.ts      # Tailwind configuration
```

## Customization

### Colors

Edit the color palette in `tailwind.config.ts`:
- **Navy**: Primary dark color for backgrounds and text
- **Gold**: Accent color for highlights and CTAs

### Content

Update subsidiary companies in `components/sections/Ventures.tsx`:
- Add/remove companies
- Change industry, tagline, and descriptions
- Update colors and emojis

Update core values in `components/sections/Values.tsx`:
- Modify principles
- Change icons and descriptions

Update metrics in `components/sections/Metrics.tsx`:
- Change numbers and labels
- Add/remove metrics

### Fonts

Fonts are configured in `app/layout.tsx`:
- **Inter**: Body text
- **Space Grotesk**: Display/headings

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Performance

This landing page is optimized for:
- **Core Web Vitals**: LCP, FID, CLS
- **SEO**: Proper meta tags and semantic HTML
- **Accessibility**: WCAG 2.1 AA compliance
- **Bundle Size**: Code splitting and tree shaking
- **Image Optimization**: Next.js automatic image optimization

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

ISC

## Contact

For inquiries: hello@axenvoy.com

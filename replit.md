# Pixel Lift - Web Design Company Website

## Overview
A modern web design company website built with React + Vite + TypeScript, featuring an animated THREE.js background (PixelBlast effect), multi-page routing, and a clean minimal design showcasing web design services with purple/indigo gradient accents.

## Project Architecture

### Tech Stack
- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v3 with custom gradients and animations
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Animations**: Framer Motion for scroll-based animations
- **3D Graphics**: THREE.js for PixelBlast animated background
- **Routing**: React Router v6
- **Code Quality**: ESLint with React hooks and refresh plugins

### Project Structure
```
pixel-lift/
├── attached_assets/         # Uploaded images and assets
├── public/                  # Static assets
├── src/
│   ├── assets/              # Images and media
│   ├── components/
│   │   ├── ui/              # shadcn/ui components
│   │   │   ├── PixelBlast/  # THREE.js animated background
│   │   │   ├── badge.tsx
│   │   │   └── button.tsx
│   │   ├── Footer.tsx       # Site footer with navigation
│   │   ├── Header.tsx       # Navigation header
│   │   └── ...
│   ├── pages/
│   │   ├── Home.tsx         # Homepage with hero, features, testimonials
│   │   ├── Pricing.tsx      # Pricing page with unique meta & gtag
│   │   ├── Portfolio.tsx    # Portfolio/work showcase page
│   │   ├── Features.tsx     # Feature list page
│   │   ├── FAQ.tsx          # Frequently asked questions page
│   │   ├── Compare.tsx      # Comparison with agencies/freelancers
│   │   ├── Contact.tsx      # Contact page with privacy consent & gtag
│   │   ├── Terms.tsx        # Terms of Service / Website Design Agreement
│   │   └── Privacy.tsx      # Privacy Policy
│   ├── lib/                 # Utility functions
│   ├── styles/              # Global CSS
│   ├── App.tsx              # Main app with routing
│   └── main.tsx             # Entry point
├── vite.config.ts           # Vite configuration
├── tailwind.config.ts       # Tailwind with custom gradients
└── package.json             # Dependencies
```

## Recent Changes

### 2025-11-05: Contact Form Enhancements - reCAPTCHA & Conversion Tracking
- **Google reCAPTCHA v3 Integration**:
  - Added invisible reCAPTCHA v3 spam protection to contact form
  - reCAPTCHA script loaded in index.html
  - Token generated on form submission and sent with form data
  - Required Google privacy/terms notice added to form
  - TypeScript definitions for reCAPTCHA API (`src/types/recaptcha.d.ts`)
  - Secret keys stored in Replit Secrets: `RECAPTCHA_SITE_KEY`, `RECAPTCHA_SECRET_KEY`

- **Success Page Updates**:
  - Replaced green checkmark with purple gradient SVG (indigo → purple → violet)
  - Added Google Ads conversion tracking pixel/link on success page
  - Fires gtag conversion event when form is successfully submitted
  - Conversion tracking uses Google Ads ID: AW-17694251110

- **Page Header Standardization**:
  - All pages now use consistent header format: white text + purple gradient keyword
  - Portfolio: "Real websites." / "Real results."
  - Features: "Everything you need." / "One price."
  - FAQ: "Questions answered." / "Simply."
  - Compare: "We're different." / "Here's how."
  - Contact: "Let's build your" / "site"
  - Pricing: "One simple" / "plan"

### 2025-11-05: Clean Minimal Navigation Refactor
- **Navigation Redesign**:
  - Replaced gradient pill buttons with clean, text-first minimal design
  - Top-level links: Home, Pricing, Portfolio, Contact (as CTA button)
  - "More ▾" dropdown contains: Features, FAQ, Compare
  - Active page has bold text + subtle underline indicator
  - Sticky header with blur on scroll: `bg-[#0b0b15]/70 backdrop-blur`
  - Mobile: hamburger menu with all links organized (top 4 first, then More items)

- **Accessibility Features**:
  - Keyboard focus ring visible (indigo-500 outline)
  - `aria-expanded` and `aria-controls` on More dropdown
  - Escape key closes menus
  - Active state logic using React Router's `isActive`

- **CSS Utilities Added** (`src/styles/globals.css`):
  - `.nav-link` - Text link with underline on active state
  - `.nav-cta` - Contact button styling
  - Focus ring for all interactive elements

### 2025-11-05: Multi-Route Architecture for Google Ads Sitelinks
- **Converted from Single-Page to Multi-Route**:
  - Transformed single-page site into multiple unique routes for Google Ads sitelink compatibility
  - Each route has unique content, H1, meta title, and meta description (300-500 words each)
  - Google Analytics pageview tracking fires on every route change
  - UTM parameter preservation utility created (`src/lib/urlUtils.ts`)

- **New Routes Added**:
  - `/portfolio` - Portfolio page showcasing 3 demo sites (HC Construction, Cut Off DJ, Stay Ready)
  - `/features` - Comprehensive feature list organized by category (Design, Hosting, SEO, Support)
  - `/faq` - Frequently Asked Questions with interactive Radix UI accordion
  - `/compare` - Comparison table: Pixel Lift vs Agencies vs Freelancers vs DIY Builders
  
- **Navigation Updates**:
  - Header now includes all 7 routes: Home, Pricing, Portfolio, Features, FAQ, Compare, Contact
  - Footer updated with all new navigation links (flex-wrap for mobile)
  - Changed breakpoint from `md:` to `lg:` for header navigation to accommodate more links
  - Mobile menu includes all routes with proper close-on-click behavior

- **SEO & Analytics**:
  - Each page sets unique `document.title` and meta description via useEffect
  - Google Analytics `gtag` pageview events fire with full path + search params
  - All pages include primary CTA button and secondary "Back to Homepage" link
  - Meta descriptions optimized for search with $20/month pricing emphasis

- **TypeScript Types**:
  - Added `src/types/gtag.d.ts` for window.gtag type definitions
  - All new pages use proper TypeScript with React.FC and useEffect typing

### 2025-10-16: Terms & Privacy Pages
- **Terms Page Added**:
  - Created `/terms` route with full Website Design Agreement
  - All 15 sections from the legal agreement formatted for web display
  - Clean, readable layout with glassmorphism styling
  - Added "Terms" link to footer navigation
  - Accessible at: `https://pixel-lift.com/terms`
  - Ready to be linked in Stripe checkout flow

- **Privacy Policy Page Added**:
  - Created `/privacy` route with comprehensive Privacy Policy
  - All 14 sections covering data collection, usage, sharing, and user rights
  - Consistent glassmorphism design with site branding
  - Added "Privacy" link to footer navigation
  - Accessible at: `https://pixel-lift.com/privacy`

- **Contact Form Privacy Checkbox**:
  - Added required privacy policy consent checkbox to contact form
  - Checkbox links to Privacy Policy page
  - Form validation ensures checkbox is checked before submission
  - Error message: "Please accept the privacy policy to continue"
  - Fully accessible with proper aria-labels

### 2025-10-13: Landing Page Updates & Logo Integration
- **Landing Page Copy**:
  - Updated headline to "Premium websites. Startup speed."
  - Updated subheadline to emphasize lightning-fast development without agency timelines or price tags

- **Logo Integration**:
  - Added Pixel Lift logo (purple/blue icon with white diamonds) to header
  - Logo displays next to brand name with hover animation
  - Consistent logo placement across all pages

- **Contact Section Scroll Effects**:
  - Enhanced "Get Started" section with staggered animations
  - Left content slides in from left with sequential delays
  - Benefits list items animate individually with staggered timing
  - Form slides in from right with opacity fade
  - Form fields animate individually from top with sequential delays
  - Submit button and email text fade in at the end

- **Email & Consent Updates**:
  - Changed all email addresses to info@pixel-lift.com
  - Added consent checkbox to contact form with validation
  - Checkbox must be checked before form submission
  - Shows red error message if user tries to submit without consent
  - Includes privacy note: "We'll only use your info to reply about your project. No spam, ever."
  - Fully accessible with aria-label and keyboard focus support

### 2025-10-13: Page Reorganization & Pricing Consistency
- **Content Reorganization**:
  - Moved comparison table from homepage to pricing page (above FAQ)
  - Moved FAQ accordion from pricing page to homepage (in pricing section)
  - Updated delivery time from "3-7 days" to "5-10 days" in comparison table
  - Removed final CTA section from homepage for cleaner ending
  - Replaced pricing card on Pricing page with same two-column pricing block from homepage for consistency

- **FAQ Accordion Component**:
  - Interactive accordion/dropdown format with one-at-a-time expansion
  - Large gradient radial background effect (purple-500/20 with blur-3xl)
  - Glassmorphism styling with backdrop-blur
  - Smooth expand/collapse animations
  - Hover effects: border changes to purple-500/30, text to purple-300
  - Built with Radix UI accordion primitives
  - Now displayed on both homepage and pricing page for better UX

### 2025-10-13: Enhanced CTA & Footer, Added Demo Section
- **CTA Section Enhancements**:
  - Added smooth gradient background blend: `from-[#1a133d] via-[#100b22] to-[#0a0715]`
  - Implemented soft vertical fade transition with ~100px blur
  - Added radial glow behind "Get a Quote" button (250px, purple-500/40)
  - Button hover animations: scale-105, gradient brightening, 300ms transitions
  - Added slow pulse animation (6s infinite) for ambient motion
  - Optional animated gradient overlay for premium effect

- **Footer Improvements**:
  - Enhanced layout: flex justify-between on desktop, stacked on mobile
  - Updated text colors: gray-400 with hover:text-gray-100 transitions
  - Added subtle border-top: border-white/10 for separation
  - Increased padding to py-12 for better spacing
  - Smooth transitions on all interactive elements

- **Demo Section**:
  - Updated with ISO Luxury Real Estate screenshot
  - Linked to live demo: https://realestatedemosite-danielhowlett20.replit.app
  - Professional property showcase example

- **Testimonials Section**:
  - Sarah Bennett (Boutique Owner) - custom uploaded photo
  - Marcus Lee (Real Estate Agent) - placeholder avatar
  - Olivia Carter (Café Manager) - custom uploaded photo
  - Glass effect cards with purple glow on hover
  - Responsive 3-column grid (stacks on mobile)
  - Fade-up animations on scroll

- **Tailwind Configuration**:
  - Added custom `bg-gradient-radial` utility for radial gradients
  - Extended backgroundImage configuration

### 2025-10-13: Production Image Path Fixes
- **Image Path Issues Fixed**:
  - Moved all images from `src/assets/` to `public/` folder for production builds
  - Updated logo path from `/src/assets/pixel-lift-logo.png` to `/pixel-lift-logo.png`
  - Moved testimonial images (Sarah Bennett, Olivia Carter) to public folder
  - Renamed demo screenshot to `demo-screenshot.png` for cleaner reference
  - All images now load correctly in both development and production environments

### 2025-10-02: Initial Pixel Lift Setup
- Built web design company landing page
- Integrated PixelBlast THREE.js animated background
- Created multi-page routing (Home, Pricing, Contact)
- Implemented "How It Works" process section
- Added "Get Started" contact form with two-column layout
- Configured Vite to run on 0.0.0.0:5000 for Replit proxy
- Set up HMR with clientPort 443 for hot module replacement

## Configuration

### Vite Configuration
- Listen on `0.0.0.0:5000` (required for Replit)
- HMR with clientPort 443 (for Replit proxy)
- Path alias `@` pointing to `./src`
- Allowed hosts: Replit domains + pixel-lift.com custom domain

### Available Scripts
- `npm run dev` - Start development server (port 5000)
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## User Preferences
- **Design Style**: Clean, minimal modern design without excessive branding
- **Color Scheme**: Dark gradient backgrounds with soft purple/indigo glow accents
- **Effects**: Glass morphism, gradient blends, smooth animations
- **Layout**: Responsive with mobile-first approach

## Deployment
Configured for Replit Autoscale deployment with:
- Build command: `npm run build`
- Static file serving from `dist` directory

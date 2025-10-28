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
│   │   ├── Pricing.tsx      # Pricing page
│   │   ├── Contact.tsx      # Contact page with privacy consent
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

### 2025-10-28: Comprehensive Homepage Content Overhaul
- **Complete Messaging Refresh with Conversion-Focused Copy**:
  - New hero sub-headline: "No $3,000 upfront fees. No tech headaches..."
  - Added trust line under CTAs: "30 day money back guarantee • No setup fees • Cancel anytime"
  - All CTAs updated to "Get Your $20/Month Website" for consistency

- **New Empathy Bridge Section**:
  - Added problem-agitation section: "You're Losing Money Every Day Without a Professional Website"
  - Three pain point cards addressing: losing customers, DIY time waste, agency costs
  - Transitions to solution: "There's a better way. For just $20/month, we handle everything."

- **How It Works - Expanded to 4 Steps**:
  - Step 1: Tell Us About Your Business
  - Step 2: We Design Your Custom Site
  - Step 3: Review & Approve
  - Step 4: We Launch & Manage Everything

- **Feature-to-Benefit Showcase Section**:
  - New section: "Everything You Need to Win Online. All Included for $20/Month"
  - 6 features with "What it means" explanations:
    - Custom Design & Build
    - Fast, Reliable Hosting Included
    - SSL Security Certificate
    - Mobile Responsive Design
    - Basic SEO Setup
    - Ongoing Support & Updates
  - Closing line emphasizing value: "Most web designers charge $3,000 to $10,000 upfront plus $50 to $200/month for hosting. You get it all for $20."

- **Updated Testimonials**:
  - Mike Rodriguez (Rodriguez Plumbing, Nashville, TN) - "booked 3 new jobs in first two weeks"
  - Sarah Chen (Chen Art Studio, Austin, TX) - "selling pieces to collectors who found me on Google"
  - David Thompson (Thompson Consulting, Chicago, IL) - "landed a $12,000 contract within a month"

- **Expanded FAQ Section (10 questions)**:
  - Is this really only $20/month? What's the catch?
  - What's included in the $20/month?
  - How long does it take to launch my website?
  - Can I cancel anytime?
  - Do you offer discounts for annual plans?
  - How is this so much cheaper than other web designers?
  - Can I make changes after the site is built?
  - What if I don't like the design?
  - Do I own my website and domain?
  - Can you handle e-commerce or booking systems?

- **New Final CTA Section**:
  - Headline: "Stop Losing Customers. Get Your Website Today."
  - Emphasizes opportunity cost: "Every day without a professional website is money left on the table"
  - Final reassurance: "Join hundreds of small businesses who stopped overpaying for websites. No risk. No regrets."

### 2025-10-28: Complete Pricing Model Overhaul
- **Pricing Changed to Subscription-Only Model**:
  - NEW PRICING: $20/month all-inclusive subscription (no setup fees)
  - OLD PRICING (removed): $500 setup + $20/month hosting
  - Updated hero headline: "Professional websites. Just $20/month."
  - Clear value proposition: "Design, build, hosting, and support — all included. Get a modern website delivered in 5–10 days with no setup fees or hidden costs."

- **Homepage Updates**:
  - Hero section emphasizes $20/month pricing with $0 upfront
  - Pricing card updated: "$20 per month — everything included" with "$0 upfront, no setup fees or hidden costs"
  - FAQ section completely rewritten to remove all $500 references
  - New FAQs: "What does the $20/month cover?", "Can I cancel anytime?", "Do you offer discounts for annual plans?"
  - All CTA buttons updated to "Start for $20/month"

- **Pricing Page Updates**:
  - Plan description changed to subscription model
  - Comparison table: "Upfront Cost" shows "$0 upfront" (vs. $3,000-$8,000+ for agencies)
  - "Monthly Cost (All-Inclusive)" replaces separate setup/hosting rows
  - FAQ section mirrors homepage updates
  - All CTAs updated to "Start for $20/month"

- **Terms Page Updates**:
  - Section 4 (Pricing & Payment): Removed one-time $500 fee, replaced with "$20 per month subscription"
  - Section 6 (Cancellation & Refunds): Removed setup fee refund language, added subscription cancellation policy
  - Clear language: "No refunds for partially used months. There are no cancellation fees."

- **Accessibility Improvements**:
  - Enhanced alt text for all images (testimonials, demo screenshots)
  - Descriptive alt text includes context (e.g., "boutique owner testimonial photo", "real estate website demo built for $20/month")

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

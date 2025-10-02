# React Vite UI Template

## Overview
A modern React + Vite + TypeScript starter template featuring shadcn/ui components, Tailwind CSS v3, and ESLint. This is a frontend-only application showcasing a simple counter component with beautiful UI elements.

## Project Architecture

### Tech Stack
- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite 6
- **Styling**: Tailwind CSS v3 with PostCSS and Autoprefixer
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Code Quality**: ESLint with React hooks and refresh plugins

### Project Structure
```
react-vite-ui/
├── public/           # Static assets (vite.svg)
├── src/
│   ├── assets/       # React logo
│   ├── components/
│   │   ├── ui/       # shadcn/ui components (badge, button)
│   │   └── count-btn.tsx  # Counter component
│   ├── lib/          # Utility functions
│   ├── styles/       # Global CSS
│   ├── App.tsx       # Main app component
│   └── main.tsx      # Entry point
├── vite.config.ts    # Vite configuration
├── tailwind.config.ts # Tailwind configuration
└── package.json      # Dependencies and scripts
```

## Recent Changes
- **2025-10-02**: Initial setup for Replit environment
  - Configured Vite to run on 0.0.0.0:5000 for Replit proxy
  - Added HMR client port configuration (443) for hot module replacement
  - Installed all dependencies via npm
  - Set up Server workflow for frontend development

## Configuration

### Vite Configuration
The Vite dev server is configured to:
- Listen on `0.0.0.0:5000` (required for Replit)
- Use HMR with clientPort 443 (for Replit proxy)
- Path alias `@` pointing to `./src`

### Available Scripts
- `npm run dev` - Start development server (port 5000)
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build

## User Preferences
None documented yet.

## Deployment
Configured for Replit Autoscale deployment with:
- Build command: `npm run build`
- Static file serving from `dist` directory

import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import PortfolioProjects from "../components/PortfolioProjects";

const Portfolio: React.FC = () => {
  useEffect(() => {
    document.title = "Our Portfolio - Professional Website Examples | Pixel Lift";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Explore Pixel Lift websites for construction, consulting, and chiropractic care.');
    }

    // Fire pageview to Google Analytics
    if (window.gtag) {
      window.gtag('config', 'AW-17694251110', {
        page_path: window.location.pathname + window.location.search,
      });
    }
  }, []);

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Real websites.
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
              Real results.
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
            Explore websites for a contractor, an automation consultancy, and a chiropractic practice.
          </p>
        </div>

        <PortfolioProjects />

        {/* Benefits */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Why Our Portfolio Stands Out</h2>
          <ul className="space-y-4 text-neutral-300 text-lg">
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Industry Diversity:</strong> See how the layout and calls to action fit three different businesses</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Real Results:</strong> Each site is live and actively helping our clients generate leads, bookings, and sales</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Fast Turnaround:</strong> Most standard sites launch 5–10 business days after we receive your content</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Mobile-First Design:</strong> Every website looks perfect on phones, tablets, and desktop computers</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Conversion Optimized:</strong> Built with clear calls-to-action, contact forms, and user-friendly navigation</span>
            </li>
          </ul>
        </div>

        {/* Primary CTA */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Join Our Portfolio?</h2>
          <p className="text-xl text-neutral-300 mb-8">Get a managed website from $50/month</p>
          <Button asChild size="lg" variant="primary">
            <Link to="/contact">Start Your Project Today</Link>
          </Button>
        </div>

        {/* Secondary Link */}
        <div className="text-center">
          <Link to="/" className="text-purple-400 hover:text-purple-300 transition-colors">
            ← Back to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;

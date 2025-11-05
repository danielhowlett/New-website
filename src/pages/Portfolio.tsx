import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";

const Portfolio: React.FC = () => {
  useEffect(() => {
    document.title = "Our Portfolio - Professional Website Examples | Pixel Lift";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Explore our portfolio of professional websites built for $20/month. See real examples of custom sites we\'ve created for contractors, DJs, property managers, and small businesses across Nashville and beyond.');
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
            Our Portfolio
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Real websites we've built for real businesses. Every site you see here was designed, developed, and launched for just $20/month with no setup fees or hidden costs.
          </p>
          <p className="text-lg text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            From construction companies to creative professionals and property managers, our clients represent diverse industries across Nashville and Tennessee. Each website showcases our commitment to clean design, fast loading speeds, mobile responsiveness, and conversion-focused layouts that help businesses grow. Whether you need a simple landing page or a multi-page site with contact forms and portfolio galleries, we deliver professional results without the agency price tag or lengthy timelines.
          </p>
        </div>

        {/* Benefits */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Why Our Portfolio Stands Out</h2>
          <ul className="space-y-4 text-neutral-300 text-lg">
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Industry Diversity:</strong> We've successfully built websites for contractors, musicians, property managers, retailers, and service providers</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Real Results:</strong> Each site is live and actively helping our clients generate leads, bookings, and sales</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Fast Turnaround:</strong> All portfolio sites were completed within 5-10 business days from project kickoff</span>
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

        {/* Featured Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {/* Project 1 - HC Construction */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-3xl blur-2xl" />
            <div className="relative glass rounded-3xl p-8">
              <div className="mb-6 bg-white/5 rounded-2xl overflow-hidden">
                <img
                  src="/hc-construction-demo.png"
                  alt="HC Construction website - premium home remodeling and roofing"
                  className="w-full h-64 object-contain border border-purple-400/20"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-6">
                  HC Construction — Premium Home Remodeling & Roofing
                </h3>
                <Button asChild size="md" variant="primary">
                  <a href="https://realestatedemosite-danielhowlett20.replit.app" target="_blank" rel="noopener noreferrer">
                    View Live Demo
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Project 2 - Cut Off DJ */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-3xl blur-2xl" />
            <div className="relative glass rounded-3xl p-8">
              <div className="mb-6 bg-white/5 rounded-2xl overflow-hidden">
                <img
                  src="/cutoff-dj-demo.png"
                  alt="Cut Off Nashville DJ portfolio website"
                  className="w-full h-64 object-contain border border-purple-400/20"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-6">
                  Cut Off — Nashville DJ Portfolio Site
                </h3>
                <Button asChild size="md" variant="primary">
                  <a href="https://cutoffmusic.com/" target="_blank" rel="noopener noreferrer">
                    View Live Demo
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Project 3 - Stay Ready */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-3xl blur-2xl" />
            <div className="relative glass rounded-3xl p-8">
              <div className="mb-6 bg-white/5 rounded-2xl overflow-hidden">
                <img
                  src="/stay-ready-demo.png"
                  alt="Stay Ready short-term rental management website"
                  className="w-full h-64 object-contain border border-purple-400/20"
                />
              </div>
              <div className="text-center">
                <h3 className="text-xl md:text-2xl font-bold text-white mb-6">
                  Stay Ready — Short-Term Rental Management Site
                </h3>
                <Button asChild size="md" variant="primary">
                  <a href="https://stayready.cloud" target="_blank" rel="noopener noreferrer">
                    View Live Demo
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Join Our Portfolio?</h2>
          <p className="text-xl text-neutral-300 mb-8">Get your professional website built in 5-10 days for just $20/month</p>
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

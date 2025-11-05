import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";

const Features: React.FC = () => {
  useEffect(() => {
    document.title = "Website Features & Inclusions - Everything You Get | Pixel Lift";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Discover what\'s included in every $20/month Pixel Lift website: custom design, responsive mobile layout, hosting, SSL security, SEO setup, monthly content updates, and unlimited support. No hidden fees or surprise charges.');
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
            Everything You Get
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Your $20/month subscription includes everything you need for a professional website. No nickel-and-diming, no surprise charges, no hidden fees.
          </p>
          <p className="text-lg text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            Most web design agencies charge thousands upfront and hundreds per month for the exact same features we include in our affordable subscription. We believe small businesses deserve professional websites without breaking the bank. That's why every Pixel Lift site comes fully loaded with custom design, responsive layouts, secure hosting, SSL certificates, domain management, SEO optimization, monthly content revisions, and unlimited email support—all for one transparent monthly price.
          </p>
        </div>

        {/* Core Features */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Design & Development</h2>
            <ul className="space-y-3 text-neutral-300">
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Custom website design tailored to your brand</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Up to 3 pages (Home, About, Contact/Services)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Mobile-responsive design for all devices</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Professional typography and color scheme</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Contact form with spam protection</span>
              </li>
            </ul>
          </div>

          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Hosting & Security</h2>
            <ul className="space-y-3 text-neutral-300">
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Fast, reliable cloud hosting included</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Free SSL certificate (HTTPS security)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>99.9% uptime guarantee</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Automatic security updates</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Daily backups of your website</span>
              </li>
            </ul>
          </div>

          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">SEO & Performance</h2>
            <ul className="space-y-3 text-neutral-300">
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Basic SEO optimization (meta tags, headings)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Fast page load speeds (under 3 seconds)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Google-friendly sitemap</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Mobile-first indexing ready</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Clean, semantic HTML code</span>
              </li>
            </ul>
          </div>

          <div className="glass rounded-3xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">Support & Maintenance</h2>
            <ul className="space-y-3 text-neutral-300">
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>One content revision per month included</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Unlimited email support</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Domain name assistance</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Analytics setup (Google Analytics)</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-purple-400 text-xl">✓</span>
                <span>Business email forwarding setup</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Key Benefits */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Why This Matters for Your Business</h2>
          <ul className="space-y-4 text-neutral-300 text-lg">
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">No Upfront Costs:</strong> Start with zero investment—just $20/month with no setup fees or deposits required</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">All-Inclusive Pricing:</strong> Hosting, security, support, and monthly updates are included—no surprise bills</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Professional Quality:</strong> Get agency-level design and development without the agency price tag</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Fast Launch:</strong> Your site goes live in 5-10 business days, not months like traditional agencies</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Cancel Anytime:</strong> No long-term contracts or cancellation fees—keep your subscription as long as it makes sense</span>
            </li>
          </ul>
        </div>

        {/* Primary CTA */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">Get Started Today</h2>
          <p className="text-xl text-neutral-300 mb-8">Launch your professional website in 5-10 days for just $20/month</p>
          <Button asChild size="lg" variant="primary">
            <Link to="/contact">Start Your Project</Link>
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

export default Features;

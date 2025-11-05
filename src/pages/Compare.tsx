import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";

const Compare: React.FC = () => {
  useEffect(() => {
    document.title = "Compare Pixel Lift vs Agencies & Freelancers | Pixel Lift";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Compare Pixel Lift\'s $20/month website service to traditional agencies ($5,000+), freelancers ($2,000+), and DIY builders. See why subscription-based web design offers better value, faster delivery, and ongoing support without the high upfront costs.');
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
            Compare Your Options
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed mb-8">
            See how Pixel Lift's subscription model compares to traditional web design agencies, freelance developers, and DIY website builders.
          </p>
          <p className="text-lg text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            When you're ready to launch a professional website for your business, you have several options: hire a traditional agency, work with a freelance web developer, build it yourself with a website builder, or choose a subscription service like Pixel Lift. Each approach has pros and cons depending on your budget, timeline, and technical expertise. We've created this honest comparison to help you make the right decision for your business needs.
          </p>
        </div>

        {/* Why We're Different */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Why Pixel Lift Is Different</h2>
          <ul className="space-y-4 text-neutral-300 text-lg">
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">No Upfront Investment:</strong> Start for just $20/month with zero setup fees—agencies typically charge $3,000-$10,000 upfront</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Fast Delivery:</strong> Launch in 5-10 business days versus 6-12 weeks with traditional agencies</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Ongoing Support:</strong> Monthly updates and unlimited support included—freelancers charge extra for every change</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Professional Quality:</strong> Get custom design and development, not cookie-cutter templates from DIY builders</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Cancel Anytime:</strong> No long-term contracts or cancellation penalties—keep only as long as it makes sense</span>
            </li>
          </ul>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto mb-12">
          <table className="w-full glass rounded-2xl overflow-hidden">
            <thead className="bg-purple-500/20">
              <tr>
                <th className="px-6 py-4 text-left text-white font-semibold">Feature</th>
                <th className="px-6 py-4 text-center text-white font-semibold">Pixel Lift</th>
                <th className="px-6 py-4 text-center text-neutral-300 font-semibold">Traditional Agency</th>
                <th className="px-6 py-4 text-center text-neutral-300 font-semibold">Freelancer</th>
                <th className="px-6 py-4 text-center text-neutral-300 font-semibold">DIY Builder</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr>
                <td className="px-6 py-4 text-neutral-300">Upfront Cost</td>
                <td className="px-6 py-4 text-center text-green-400 font-semibold">$0</td>
                <td className="px-6 py-4 text-center text-neutral-400">$3,000 - $10,000</td>
                <td className="px-6 py-4 text-center text-neutral-400">$1,500 - $5,000</td>
                <td className="px-6 py-4 text-center text-neutral-400">$0 - $300</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-neutral-300">Monthly Cost</td>
                <td className="px-6 py-4 text-center text-green-400 font-semibold">$20</td>
                <td className="px-6 py-4 text-center text-neutral-400">$100 - $500</td>
                <td className="px-6 py-4 text-center text-neutral-400">$50 - $200</td>
                <td className="px-6 py-4 text-center text-neutral-400">$10 - $50</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-neutral-300">Delivery Time</td>
                <td className="px-6 py-4 text-center text-green-400 font-semibold">5-10 days</td>
                <td className="px-6 py-4 text-center text-neutral-400">6-12 weeks</td>
                <td className="px-6 py-4 text-center text-neutral-400">3-8 weeks</td>
                <td className="px-6 py-4 text-center text-neutral-400">1-4 weeks</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-neutral-300">Custom Design</td>
                <td className="px-6 py-4 text-center text-green-400">✓</td>
                <td className="px-6 py-4 text-center text-green-400">✓</td>
                <td className="px-6 py-4 text-center text-green-400">✓</td>
                <td className="px-6 py-4 text-center text-red-400">✗</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-neutral-300">Hosting Included</td>
                <td className="px-6 py-4 text-center text-green-400">✓</td>
                <td className="px-6 py-4 text-center text-neutral-400">Sometimes</td>
                <td className="px-6 py-4 text-center text-red-400">✗</td>
                <td className="px-6 py-4 text-center text-green-400">✓</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-neutral-300">Ongoing Support</td>
                <td className="px-6 py-4 text-center text-green-400">✓ Unlimited</td>
                <td className="px-6 py-4 text-center text-neutral-400">Extra Cost</td>
                <td className="px-6 py-4 text-center text-neutral-400">Extra Cost</td>
                <td className="px-6 py-4 text-center text-neutral-400">Limited</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-neutral-300">Monthly Updates</td>
                <td className="px-6 py-4 text-center text-green-400">✓ 1 Included</td>
                <td className="px-6 py-4 text-center text-red-400">✗ Extra</td>
                <td className="px-6 py-4 text-center text-red-400">✗ Extra</td>
                <td className="px-6 py-4 text-center text-green-400">✓ DIY</td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-neutral-300">Technical Skills Needed</td>
                <td className="px-6 py-4 text-center text-green-400">None</td>
                <td className="px-6 py-4 text-center text-green-400">None</td>
                <td className="px-6 py-4 text-center text-green-400">None</td>
                <td className="px-6 py-4 text-center text-red-400">Some</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Additional Context */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="glass rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Best For Small Businesses</h3>
            <p className="text-neutral-300 leading-relaxed mb-4">
              Pixel Lift is perfect for small business owners, freelancers, and entrepreneurs who need a professional online presence but don't have $5,000+ to invest upfront. Our subscription model makes professional web design accessible to everyone.
            </p>
            <p className="text-neutral-300 leading-relaxed">
              You get the same quality as expensive agencies without breaking the bank, plus ongoing support and updates that freelancers charge extra for. Unlike DIY builders, you don't need technical skills—we handle everything.
            </p>
          </div>

          <div className="glass rounded-3xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Risk-Free Decision</h3>
            <p className="text-neutral-300 leading-relaxed mb-4">
              With zero upfront costs and no long-term contracts, there's no risk in trying Pixel Lift. Cancel anytime if you're not satisfied. Most clients stay because $20/month for a professionally managed website is an incredible value.
            </p>
            <p className="text-neutral-300 leading-relaxed">
              Compare that to paying thousands upfront to an agency and then being stuck with outdated content because updates cost extra. Our model keeps your site fresh, secure, and supported—all included.
            </p>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to Get Started?</h2>
          <p className="text-xl text-neutral-300 mb-8">Launch your professional website for just $20/month. No contracts, no setup fees.</p>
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

export default Compare;

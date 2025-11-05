import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

const FAQ: React.FC = () => {
  useEffect(() => {
    document.title = "Frequently Asked Questions - Your Questions Answered | Pixel Lift";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Get answers to common questions about Pixel Lift\'s $20/month website service. Learn about our pricing, turnaround times, included features, cancellation policy, and how we compare to traditional web design agencies.');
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
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Everything you need to know about getting a professional website for just $20/month. Can't find your answer? Contact us anytime.
          </p>
          <p className="text-lg text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            We understand that choosing a web design service is an important decision for your business. Below you'll find honest, straightforward answers to the most common questions we receive from small business owners, freelancers, and entrepreneurs across Nashville and Tennessee. Our goal is complete transparency about what's included, how the process works, and what you can expect when you choose Pixel Lift for your website needs.
          </p>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 md:p-12 mb-12">
          <h2 className="text-3xl font-bold text-white mb-6">Why Businesses Choose Pixel Lift</h2>
          <ul className="space-y-4 text-neutral-300 text-lg">
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Transparent Pricing:</strong> One simple monthly fee covers everything—no hidden costs or surprise charges</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Quick Turnaround:</strong> Your website launches in 5-10 business days, not the 6-12 weeks typical agencies require</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">No Long-Term Contracts:</strong> Cancel anytime without penalties or cancellation fees if you're not satisfied</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Ongoing Support:</strong> Unlike one-time projects, we're here for updates, changes, and technical support every month</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-purple-400 text-2xl">•</span>
              <span><strong className="text-white">Professional Quality:</strong> Get the same design standards as $5,000+ agency websites for a fraction of the cost</span>
            </li>
          </ul>
        </div>

        {/* FAQ Accordion */}
        <div className="relative mb-12">
          <div className="absolute inset-0 -inset-x-20 -inset-y-10 bg-gradient-radial from-purple-500/20 via-transparent to-transparent blur-3xl opacity-40 pointer-events-none" />
          
          <div className="relative">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="border-none">
                <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden">
                  <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline">
                    What does the $20/month cover?
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                    Everything you need for a professional website: custom design and development (up to 3 pages), responsive design for all devices, basic SEO setup, hosting, SSL certificate, domain management, uptime monitoring, security updates, and one content revision per month. No setup fees, no hidden costs.
                  </AccordionContent>
                </div>
              </AccordionItem>

              <AccordionItem value="item-2" className="border-none">
                <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden">
                  <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline">
                    Can I add pages later?
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                    Yes! You can add pages anytime. Each additional page is quoted individually based on the complexity and content requirements. We'll always give you a clear, upfront price before any extra work.
                  </AccordionContent>
                </div>
              </AccordionItem>

              <AccordionItem value="item-3" className="border-none">
                <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden">
                  <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline">
                    How long does it take to build my site?
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                    Most sites are designed, built, and launched within 5–10 business days after you provide your content (text, images, branding). Rush projects may be available for an additional fee.
                  </AccordionContent>
                </div>
              </AccordionItem>

              <AccordionItem value="item-4" className="border-none">
                <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden">
                  <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline">
                    Can I cancel anytime?
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                    Yes. You may cancel your subscription at any time. Your service will continue through the end of your paid billing period. No refunds for partially used months, but there are no cancellation fees.
                  </AccordionContent>
                </div>
              </AccordionItem>

              <AccordionItem value="item-5" className="border-none">
                <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden">
                  <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline">
                    Do you offer discounts for annual plans?
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                    Yes! Pay annually and save 15% on your subscription. That's just $204/year instead of $240 — two months free. Contact us to switch to annual billing at any time.
                  </AccordionContent>
                </div>
              </AccordionItem>

              <AccordionItem value="item-6" className="border-none">
                <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden">
                  <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline">
                    Do I own my website?
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                    You own all the content and branding. The website code and hosting are part of your subscription. If you cancel, you can request a copy of your site files for a one-time export fee.
                  </AccordionContent>
                </div>
              </AccordionItem>

              <AccordionItem value="item-7" className="border-none">
                <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden">
                  <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline">
                    What if I need help with my website?
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                    Unlimited email support is included with your subscription. We typically respond within 1-2 business days. For urgent issues, we prioritize getting your site back online as quickly as possible.
                  </AccordionContent>
                </div>
              </AccordionItem>

              <AccordionItem value="item-8" className="border-none">
                <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden">
                  <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline">
                    Can you help with my domain name?
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                    Absolutely! We can help you choose and register a domain name, or connect an existing domain you already own. Domain registration costs are separate (typically $10-15/year) and paid directly to the domain registrar.
                  </AccordionContent>
                </div>
              </AccordionItem>
            </Accordion>
          </div>
        </div>

        {/* Primary CTA */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-4">Still Have Questions?</h2>
          <p className="text-xl text-neutral-300 mb-8">We're here to help. Get in touch and we'll answer any questions you have.</p>
          <Button asChild size="lg" variant="primary">
            <Link to="/contact">Contact Us Today</Link>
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

export default FAQ;

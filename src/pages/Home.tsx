import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/Button";
import OrganicDivider from "../components/OrganicDivider";
import { BuildIcon, HostIcon, MaintainIcon } from "../components/icons/AbstractIcons";
import PixelBlastBackground from "../components/backgrounds/PixelBlastBackground";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

const Home: React.FC = () => {
  const [isConsentChecked, setIsConsentChecked] = useState(false);
  const [showConsentError, setShowConsentError] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (!isConsentChecked) {
      setShowConsentError(true);
      return;
    }
    
    setShowConsentError(false);
    setFormStatus('sending');

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    const scriptURL = "https://script.google.com/macros/s/AKfycbwS_ix7mescljlFxwO8tbPjOntL0JzYMfVaOtaPvg0XnoXr0CLNVd3n3-K0Ka4h_8J5zw/exec";

    try {
      await fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      
      setFormStatus('success');
      form.reset();
      setIsConsentChecked(false);
      
      // Reset status after 5 seconds
      setTimeout(() => setFormStatus('idle'), 5000);
    } catch (err) {
      console.error('Form submission error:', err);
      setFormStatus('error');
      
      // Reset status after 5 seconds
      setTimeout(() => setFormStatus('idle'), 5000);
    }
  };

  return (
    <div className="relative min-h-screen">
      {/* Skip to content link for accessibility */}
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-md z-50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-0"
      >
        Skip to main content
      </a>

      {/* PixelBlast Background - layered above SiteBackground */}
      <div className="absolute inset-0 -z-40 pointer-events-none">
        <PixelBlastBackground />
      </div>

      {/* Main Content */}
      <main id="content" className="relative z-10">
        {/* Hero Section */}
        <section className="relative isolate min-h-screen flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center space-y-8 max-w-5xl mx-auto px-4"
          >
            <div className="space-y-6">
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.9] tracking-tight">
                Professional websites.
                <br />
                <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
                  Just $20/month.
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
                Design, build, hosting, and support — all included. Get a modern website delivered in 5–10 days with no setup fees or hidden costs.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
              <Button asChild size="lg" variant="primary">
                <Link to="/contact">Start for $20/month</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/pricing">See What's Included</Link>
              </Button>
            </div>

            {/* Value Bullets */}
          </motion.div>
        </section>


        {/* Organic Divider */}
        <OrganicDivider variant="wave" className="text-neutral-900/20" />

        {/* Feature Cards Section */}
        <section className="py-24 px-4 relative">
          <div className="container mx-auto max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                How it works
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                Three simple steps to your new website
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Reach Out Card */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-3xl blur-xl" />
                <div className="relative glass rounded-3xl p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6">
                    <BuildIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Reach Out</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    Tell us what kind of website you're looking for and what your goals are. We'll guide you through the simple next steps.
                  </p>
                </div>
              </div>

              {/* Send Your Stuff Card */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-violet-500/10 rounded-3xl blur-xl" />
                <div className="relative glass rounded-3xl p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-500 rounded-2xl flex items-center justify-center mb-6">
                    <HostIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Send Your Stuff</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    Email your logo, photos, and any text you have — even screenshots or phone pictures are totally fine to start with.
                  </p>
                </div>
              </div>

              {/* We Build It Card */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-indigo-500/10 rounded-3xl blur-xl" />
                <div className="relative glass rounded-3xl p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-6">
                    <MaintainIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">We Build It</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    We design, host, and launch your new website quickly and professionally while you focus on running your business.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Portfolio / Demo Section */}
        <section className="py-20 px-4 relative">
          <div className="container mx-auto max-w-7xl">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Recent Work
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                See one of our latest projects — designed, built, and launched by Pixel Lift.
              </p>
            </div>

            {/* Featured Project */}
            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-3xl blur-2xl" />
                <div className="relative glass rounded-3xl p-8 md:p-10">
                  {/* Project Image */}
                  <div className="mb-8">
                    <img
                      src="/hc-construction-demo.png"
                      alt="HC Construction website - premium home remodeling and roofing built for $20/month"
                      className="w-full h-64 md:h-80 object-cover rounded-2xl border border-purple-400/20"
                    />
                  </div>
                  
                  {/* Project Details */}
                  <div className="text-center">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      HC Construction — Premium Home Remodeling & Roofing
                    </h3>
                    <p className="text-neutral-300 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
                      A trusted Tennessee contractor specializing in roofing, siding, framing, and full-scale renovations. The site highlights craftsmanship, local expertise, and easy quote requests to convert visitors into clients.
                    </p>
                    
                    {/* CTA Button */}
                    <Button asChild size="lg" variant="primary">
                      <a href="https://realestatedemosite-danielhowlett20.replit.app" target="_blank" rel="noopener noreferrer">
                        View Live Demo
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 px-4 relative">
          <div className="container mx-auto max-w-7xl">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                What Our Clients Say
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                Here's what people are saying about working with Pixel Lift.
              </p>
            </div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Testimonial 1 - Sarah Bennett */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-2xl blur-lg" />
                <div className="relative glass rounded-2xl p-8">
                  {/* Profile Image */}
                  <div className="flex justify-center mb-6">
                    <img
                      src="/jake-nackos-IF9TK5Uy-KI-unsplash_1760370998678.jpg"
                      alt="Sarah Bennett, boutique owner testimonial"
                      className="w-16 h-16 rounded-full object-cover border-2 border-purple-400/30"
                    />
                  </div>
                  
                  {/* Review Text */}
                  <blockquote className="text-neutral-300 text-center mb-6 leading-relaxed">
                    "Pixel Lift made the process simple and stress-free. My new site looks clean, modern, and loads instantly."
                  </blockquote>
                  
                  {/* Author Info */}
                  <div className="text-center">
                    <div className="font-semibold text-white text-lg">Sarah Bennett</div>
                    <div className="text-purple-400 text-sm">Boutique Owner</div>
                  </div>
                </div>
              </div>

              {/* Testimonial 2 - Marcus Lee */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-2xl blur-lg" />
                <div className="relative glass rounded-2xl p-8">
                  {/* Profile Image */}
                  <div className="flex justify-center mb-6">
                    <img
                      src="https://i.pravatar.cc/150?img=12"
                      alt="Marcus Lee, real estate agent testimonial"
                      className="w-16 h-16 rounded-full object-cover border-2 border-purple-400/30"
                    />
                  </div>
                  
                  {/* Review Text */}
                  <blockquote className="text-neutral-300 text-center mb-6 leading-relaxed">
                    "I couldn't believe how fast they worked. The entire website was live and optimized within a few days."
                  </blockquote>
                  
                  {/* Author Info */}
                  <div className="text-center">
                    <div className="font-semibold text-white text-lg">Marcus Lee</div>
                    <div className="text-purple-400 text-sm">Real Estate Agent</div>
                  </div>
                </div>
              </div>

              {/* Testimonial 3 - Olivia Carter */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-2xl blur-lg" />
                <div className="relative glass rounded-2xl p-8">
                  {/* Profile Image */}
                  <div className="flex justify-center mb-6">
                    <img
                      src="/christina-wocintechchat-com-SJvDxw0azqw-unsplash_1760371099497.jpg"
                      alt="Olivia Carter, café manager testimonial"
                      className="w-16 h-16 rounded-full object-cover border-2 border-purple-400/30"
                    />
                  </div>
                  
                  {/* Review Text */}
                  <blockquote className="text-neutral-300 text-center mb-6 leading-relaxed">
                    "The team handled everything from design to hosting. I finally have a website I'm proud to share."
                  </blockquote>
                  
                  {/* Author Info */}
                  <div className="text-center">
                    <div className="font-semibold text-white text-lg">Olivia Carter</div>
                    <div className="text-purple-400 text-sm">Café Manager</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Preview Section */}
        <section className="py-20 px-4 relative">
          <div className="container mx-auto max-w-7xl">
            {/* Section Header */}
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Simple, Transparent Pricing
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                No hidden fees. Every site includes hosting, SSL, and ongoing support.
              </p>
            </div>

            {/* Pricing Summary */}
            <div className="max-w-4xl mx-auto mb-16">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-3xl blur-2xl" />
                <div className="relative glass rounded-3xl p-8 md:p-10">
                  <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div>
                      <div className="text-5xl md:text-6xl font-bold text-white mb-2">$20</div>
                      <div className="text-xl text-neutral-300 mb-6">per month — everything included</div>
                      <div className="text-2xl font-semibold text-purple-400">$0 upfront</div>
                      <div className="text-lg text-neutral-300">no setup fees or hidden costs</div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                        <span className="text-neutral-300">Custom design & development</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                        <span className="text-neutral-300">Hosting, SSL & uptime monitoring</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                        <span className="text-neutral-300">1 content update per month</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                        <span className="text-neutral-300">Direct support & maintenance</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* FAQ Section */}
            <div className="max-w-3xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
                Frequently Asked Questions
              </h2>
              
              <div className="relative">
                {/* Large Gradient Radial Background */}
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
                  </Accordion>
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="text-center">
              <Button asChild size="lg" variant="primary">
                <Link to="/contact">
                  Start for $20/month
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Get Started Section */}
        <section className="py-24 px-4 relative">
          <div className="container mx-auto max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Content Side */}
              <div className="text-center lg:text-left">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                  Ready to launch your new website?
                </h2>
                <p className="text-xl text-neutral-300 mb-8">
                  Tell us about your project and we'll reach out within 24 hours.
                </p>
                
                {/* Additional benefits or features */}
                <div className="space-y-4 text-left max-w-md mx-auto lg:mx-0">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                    <span className="text-neutral-300">Free consultation & quote</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                    <span className="text-neutral-300">Quick 5-10 day turnaround</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                    <span className="text-neutral-300">No hidden fees or surprises</span>
                  </div>
                </div>
              </div>

              {/* Form Side */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-3xl blur-2xl" />
                <form 
                  onSubmit={handleFormSubmit}
                  className="relative glass rounded-3xl p-8 md:p-10 space-y-6"
                >
                  {/* Name Field */}
                  <div>
                    <label htmlFor="name" className="block text-white font-medium mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50"
                      placeholder="Your name"
                    />
                  </div>

                  {/* Email Field */}
                  <div>
                    <label htmlFor="email" className="block text-white font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50"
                      placeholder="your@email.com"
                    />
                  </div>

                  {/* Message Field */}
                  <div>
                    <label htmlFor="message" className="block text-white font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  {/* Consent Checkbox */}
                  <div className="mt-4">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id="consent"
                        name="consent"
                        checked={isConsentChecked}
                        onChange={(e) => {
                          setIsConsentChecked(e.target.checked);
                          if (e.target.checked) setShowConsentError(false);
                        }}
                        aria-label="I agree to be contacted about my website project"
                        className="w-4 h-4 rounded border-white/20 bg-white/5 text-purple-500 focus:ring-2 focus:ring-purple-500 focus:ring-offset-0 focus:ring-offset-transparent cursor-pointer accent-purple-500"
                      />
                      <label htmlFor="consent" className="text-gray-300 text-sm cursor-pointer">
                        I agree to be contacted about my website project.
                      </label>
                    </div>
                    {showConsentError && (
                      <p className="text-red-400 text-xs mt-2">
                        Please check the box to continue
                      </p>
                    )}
                    <p className="text-gray-400 text-xs mt-2 ml-6">
                      We'll only use your info to reply about your project. No spam, ever.
                    </p>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={formStatus === 'sending'}
                    className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 mt-6 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
                  </button>

                  {/* Status Message */}
                  {formStatus === 'success' && (
                    <p className="text-center text-green-400 text-sm font-medium">
                      ✅ Message sent! We'll get back to you within 24 hours.
                    </p>
                  )}
                  {formStatus === 'error' && (
                    <p className="text-center text-red-400 text-sm font-medium">
                      ❌ Error sending message. Please try again or email us directly.
                    </p>
                  )}

                  {/* Reassurance Text */}
                  <p className="text-center text-sm text-neutral-400 pt-2">
                    Prefer email? Reach us directly at{' '}
                    <a href="mailto:info@pixel-lift.com" className="text-purple-400">
                      info@pixel-lift.com
                    </a>
                  </p>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;

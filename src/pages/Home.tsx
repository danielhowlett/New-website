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

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!isConsentChecked) {
      setShowConsentError(true);
      return;
    }
    
    setShowConsentError(false);
    console.log('Form submitted');
    // Handle form submission logic here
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
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] tracking-tight">
                Stop Losing Customers to Ugly or
                <br />
                <span className="bg-gradient-to-r from-red-400 via-orange-400 to-yellow-400 bg-clip-text text-transparent">
                  Non-Existent Websites
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-neutral-200 max-w-3xl mx-auto leading-relaxed font-medium">
                Get a custom, high-performing website built and hosted for just <span className="text-purple-400 font-bold">$20/month</span> — delivered in 5-10 days, no setup fees, guaranteed.
              </p>
              
              {/* Supporting Copy */}
              <div className="max-w-2xl mx-auto space-y-3 pt-4">
                <p className="text-lg text-neutral-300 leading-relaxed">
                  <span className="text-red-400 font-semibold">Every day you don't have a website, you're handing business to your competitors.</span>
                </p>
                <p className="text-base text-neutral-400">
                  For less than the price of lunch, we design and host a site that makes you look professional and converts visitors into customers. No tech headaches, no hidden fees, just results.
                </p>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-6">
              <Button asChild size="lg" variant="primary" className="text-lg px-8 py-6">
                <Link to="/contact">Get Your $20/Month Website Now →</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="text-lg px-8 py-6">
                <Link to="#examples">See Live Examples</Link>
              </Button>
            </div>
            
            {/* Guarantee Badge */}
            <div className="pt-6">
              <p className="text-sm text-neutral-400">
                ✓ 30-Day Money-Back Guarantee &nbsp;·&nbsp; ✓ No Long-Term Contract &nbsp;·&nbsp; ✓ Cancel Anytime
              </p>
            </div>

            {/* Value Bullets */}
          </motion.div>
        </section>


        {/* Organic Divider */}
        <OrganicDivider variant="wave" className="text-neutral-900/20" />

        {/* Feature Cards Section */}
        <section className="py-24 px-4 relative">
          <div className="container mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Here's How We Make Having a Website Effortless
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                No tech skills needed. We handle everything so you can focus on your business.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Reach Out Card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.02,
                  y: -4,
                  transition: { type: "spring", stiffness: 200 }
                }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-3xl blur-xl group-hover:from-indigo-500/20 group-hover:to-purple-500/20 transition-all duration-500" />
                <div className="relative glass rounded-3xl p-8 hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <BuildIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">You Talk, We Listen</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    Tell us your goals and we craft a site that attracts and converts your ideal customers. We ask the right questions so you don't have to figure it out.
                  </p>
                </div>
              </motion.div>

              {/* Send Your Stuff Card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.02,
                  y: -4,
                  transition: { type: "spring", stiffness: 200 }
                }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-violet-500/10 rounded-3xl blur-xl group-hover:from-purple-500/20 group-hover:to-violet-500/20 transition-all duration-500" />
                <div className="relative glass rounded-3xl p-8 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <HostIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Just Send Whatever You Have</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    Logos, photos, napkin sketches—we turn rough ideas into polished pages. Don't have professional photos? No problem. We'll make it work.
                  </p>
                </div>
              </motion.div>

              {/* We Build It Card */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.02,
                  y: -4,
                  transition: { type: "spring", stiffness: 200 }
                }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-indigo-500/10 rounded-3xl blur-xl group-hover:from-violet-500/20 group-hover:to-indigo-500/20 transition-all duration-500" />
                <div className="relative glass rounded-3xl p-8 hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <MaintainIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">We Do Everything</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    Design, build, host, secure, and maintain your site. Most sites go live in 5-10 days. Need changes later? Unlimited updates are included.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Get Started Section */}
        <section className="py-24 px-4 relative">
          <div className="container mx-auto max-w-7xl">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Content Side */}
              <div className="text-center lg:text-left">
                <motion.h2
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
                >
                  Ready to launch your new website?
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, x: -40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: true }}
                  className="text-xl text-neutral-300 mb-8"
                >
                  Tell us about your project and we'll reach out within 24 hours.
                </motion.p>
                
                {/* Additional benefits or features */}
                <div className="space-y-4 text-left max-w-md mx-auto lg:mx-0">
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                    <span className="text-neutral-300">Free consultation & quote</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                    <span className="text-neutral-300">Quick 5-10 day turnaround</span>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-2 h-2 bg-purple-400 rounded-full flex-shrink-0"></div>
                    <span className="text-neutral-300">No hidden fees or surprises</span>
                  </motion.div>
                </div>
              </div>

              {/* Form Side */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-3xl blur-2xl" />
                <form 
                  onSubmit={handleFormSubmit}
                  className="relative glass rounded-3xl p-8 md:p-10 space-y-6"
                >
                  {/* Name Field */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    viewport={{ once: true }}
                  >
                    <label htmlFor="name" className="block text-white font-medium mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                      placeholder="Your name"
                    />
                  </motion.div>

                  {/* Email Field */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    viewport={{ once: true }}
                  >
                    <label htmlFor="email" className="block text-white font-medium mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
                      placeholder="your@email.com"
                    />
                  </motion.div>

                  {/* Message Field */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                    viewport={{ once: true }}
                  >
                    <label htmlFor="message" className="block text-white font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </motion.div>

                  {/* Consent Checkbox */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 }}
                    viewport={{ once: true }}
                    className="mt-4"
                  >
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
                        className="w-4 h-4 rounded border-white/20 bg-white/5 text-purple-500 focus:ring-2 focus:ring-purple-500 focus:ring-offset-0 focus:ring-offset-transparent transition-all cursor-pointer accent-purple-500"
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
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                    viewport={{ once: true }}
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-indigo-600 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50 mt-6"
                  >
                    Send Message
                  </motion.button>

                  {/* Reassurance Text */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center text-sm text-neutral-400 pt-2"
                  >
                    Prefer email? Reach us directly at{' '}
                    <a href="mailto:info@pixel-lift.com" className="text-purple-400 hover:text-purple-300 transition-colors">
                      info@pixel-lift.com
                    </a>
                  </motion.p>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 px-4 relative">
          <div className="container mx-auto max-w-7xl">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Real Results from Real Businesses
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                See how a $20/month website transformed these businesses.
              </p>
            </motion.div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Testimonial 1 - Sarah Bennett */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-300" />
                <div className="relative glass rounded-2xl p-8 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
                  {/* Profile Image */}
                  <div className="flex justify-center mb-6">
                    <img
                      src="/jake-nackos-IF9TK5Uy-KI-unsplash_1760370998678.jpg"
                      alt="Sarah Bennett, boutique owner testimonial photo"
                      className="w-16 h-16 rounded-full object-cover border-2 border-purple-400/30"
                    />
                  </div>
                  
                  {/* Review Text */}
                  <blockquote className="text-neutral-300 text-center mb-6 leading-relaxed">
                    "Within two weeks of launching our $20/month site, we saw a <span className="text-purple-400 font-semibold">35% increase in online inquiries</span>. The site looks professional, loads fast, and customers can finally find us."
                  </blockquote>
                  
                  {/* Author Info */}
                  <div className="text-center">
                    <div className="font-semibold text-white text-lg">Sarah B.</div>
                    <div className="text-purple-400 text-sm">Boutique Owner</div>
                  </div>
                </div>
              </motion.div>

              {/* Testimonial 2 - Marcus Lee */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-300" />
                <div className="relative glass rounded-2xl p-8 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
                  {/* Profile Image */}
                  <div className="flex justify-center mb-6">
                    <img
                      src="https://i.pravatar.cc/150?img=12"
                      alt="Marcus Lee, real estate agent testimonial photo"
                      className="w-16 h-16 rounded-full object-cover border-2 border-purple-400/30"
                    />
                  </div>
                  
                  {/* Review Text */}
                  <blockquote className="text-neutral-300 text-center mb-6 leading-relaxed">
                    "I was quoted $6,000 by an agency. Pixel Lift built my site for $20/month and had it live in 7 days. I'm now getting <span className="text-purple-400 font-semibold">3-5 qualified leads per week</span>."
                  </blockquote>
                  
                  {/* Author Info */}
                  <div className="text-center">
                    <div className="font-semibold text-white text-lg">Marcus L.</div>
                    <div className="text-purple-400 text-sm">Real Estate Agent</div>
                  </div>
                </div>
              </motion.div>

              {/* Testimonial 3 - Olivia Carter */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-2xl blur-lg group-hover:blur-xl transition-all duration-300" />
                <div className="relative glass rounded-2xl p-8 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
                  {/* Profile Image */}
                  <div className="flex justify-center mb-6">
                    <img
                      src="/christina-wocintechchat-com-SJvDxw0azqw-unsplash_1760371099497.jpg"
                      alt="Olivia Carter, café manager testimonial photo"
                      className="w-16 h-16 rounded-full object-cover border-2 border-purple-400/30"
                    />
                  </div>
                  
                  {/* Review Text */}
                  <blockquote className="text-neutral-300 text-center mb-6 leading-relaxed">
                    "I had zero tech skills and was dreading building a website. They handled everything. Now I have a site that looks expensive, and <span className="text-purple-400 font-semibold">online orders are up 40%</span>."
                  </blockquote>
                  
                  {/* Author Info */}
                  <div className="text-center">
                    <div className="font-semibold text-white text-lg">Olivia C.</div>
                    <div className="text-purple-400 text-sm">Café Manager</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Portfolio / Demo Section */}
        <section className="py-20 px-4 relative">
          <div className="container mx-auto max-w-7xl">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6" id="examples">
                See How We Transform Businesses Like Yours
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                Real websites, built for $20/month, delivering real results.
              </p>
            </motion.div>

            {/* Featured Project */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-300" />
                <div className="relative glass rounded-3xl p-8 md:p-10 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
                  {/* Project Image */}
                  <div className="mb-8">
                    <img
                      src="/demo-screenshot.png"
                      alt="ISO Luxury Real Estate website demo - modern property showcase with clean design, property highlights, and lead generation contact form built for $20/month by Pixel Lift"
                      className="w-full h-64 md:h-80 object-cover rounded-2xl border border-purple-400/20"
                    />
                  </div>
                  
                  {/* Project Details */}
                  <div className="text-center">
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                      ISO Luxury Real Estate
                    </h3>
                    <div className="space-y-4 mb-8">
                      <p className="text-lg text-neutral-300 leading-relaxed">
                        <span className="text-purple-400 font-semibold">Outcome:</span> Generated 50+ new leads in the first month.
                      </p>
                      <p className="text-lg text-neutral-300 leading-relaxed">
                        <span className="text-purple-400 font-semibold">What we did:</span> Built a modern, mobile-friendly site that highlights properties and funnels visitors to a booking form.
                      </p>
                      <p className="text-lg text-neutral-300 leading-relaxed">
                        <span className="text-purple-400 font-semibold">Cost comparison:</span> Similar firms quoted $5,000+; they pay just $20/month with us.
                      </p>
                    </div>
                    
                    {/* CTA Button */}
                    <Button asChild size="lg" variant="primary">
                      <a href="https://realestatedemosite-danielhowlett20.replit.app" target="_blank" rel="noopener noreferrer">
                        Watch the 60-Second Demo →
                      </a>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Pricing Preview Section */}
        <section className="py-20 px-4 relative">
          <div className="container mx-auto max-w-7xl">
            {/* Section Header */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Your New Website for Less Than $1 a Day
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                $20/month — no setup fees, cancel anytime. That's just $0.66 per day for a professional online presence that brings in customers.
              </p>
            </motion.div>

            {/* Pricing Summary */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto mb-16"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-300" />
                <div className="relative glass rounded-3xl p-8 md:p-10">
                  <div className="grid md:grid-cols-2 gap-8 items-start">
                    <div>
                      <div className="text-5xl md:text-6xl font-bold text-white mb-2">$20</div>
                      <div className="text-xl text-neutral-300 mb-6">per month — no setup fees, cancel anytime</div>
                      <div className="text-2xl font-semibold text-purple-400 mb-2">$0 upfront</div>
                      <div className="text-base text-neutral-400 mb-6">Equivalent of $0.66 per day for a professional online presence</div>
                      
                      <div className="pt-4">
                        <Button asChild size="lg" variant="primary" className="w-full md:w-auto">
                          <Link to="/contact">Get Started for $20/Month →</Link>
                        </Button>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                        <div>
                          <p className="text-neutral-200 font-medium">Fully custom design & development (up to 5 pages)</p>
                          <p className="text-sm text-neutral-400">You don't lift a finger</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                        <div>
                          <p className="text-neutral-200 font-medium">Fast, secure hosting with SSL & 99.9% uptime</p>
                          <p className="text-sm text-neutral-400">Your site loads quickly and builds trust</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                        <div>
                          <p className="text-neutral-200 font-medium">Unlimited updates</p>
                          <p className="text-sm text-neutral-400">Send us changes anytime; they're included</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                        <div>
                          <p className="text-neutral-200 font-medium">Real-time analytics dashboard</p>
                          <p className="text-sm text-neutral-400">Know how many visitors and leads you're getting</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <svg className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                        <div>
                          <p className="text-neutral-200 font-medium">30-day satisfaction guarantee</p>
                          <p className="text-sm text-neutral-400">Love your site or we refund your first month</p>
                        </div>
                      </div>
                      <div className="pt-4 border-t border-purple-500/30">
                        <p className="text-sm text-purple-300 font-semibold">💰 Save thousands:</p>
                        <p className="text-sm text-neutral-400">Agencies charge $5,000+ upfront plus $50–$100/month for hosting and support</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Risk Reversal */}
                  <div className="mt-8 pt-8 border-t border-purple-500/20 text-center">
                    <p className="text-lg text-purple-300 font-semibold mb-2">🛡️ 30-Day Money-Back Guarantee</p>
                    <p className="text-neutral-400">If within 30 days you're not 100% satisfied, we refund your first payment. No questions asked.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* FAQ Section */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto mb-12"
            >
              <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
                Frequently Asked Questions
              </h2>
              
              <div className="relative">
                {/* Large Gradient Radial Background */}
                <div className="absolute inset-0 -inset-x-20 -inset-y-10 bg-gradient-radial from-purple-500/20 via-transparent to-transparent blur-3xl opacity-40 pointer-events-none" />
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <Accordion type="single" collapsible className="space-y-4">
                    <AccordionItem value="item-1" className="border-none">
                      <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all duration-300">
                        <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline hover:text-purple-300">
                          What does the $20/month cover?
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                          <strong>Absolutely. We streamlined our process to deliver premium design and hosting at scale.</strong> You get fully custom design & development (up to 5 pages), fast secure hosting with SSL, 99.9% uptime, unlimited updates, real-time analytics, ongoing support & maintenance. You get agency-quality work without the agency price tag. No setup fees, no hidden costs.
                        </AccordionContent>
                      </div>
                    </AccordionItem>

                    <AccordionItem value="item-2" className="border-none">
                      <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all duration-300">
                        <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline hover:text-purple-300">
                          What if I need changes or updates later?
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                          <strong>Unlimited updates are included.</strong> Need to change a price, add a testimonial, update photos, or tweak copy? Just send us an email and we'll handle it. Most updates are completed within 24-48 hours. Additional pages can be added starting at $50 per page.
                        </AccordionContent>
                      </div>
                    </AccordionItem>

                    <AccordionItem value="item-3" className="border-none">
                      <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all duration-300">
                        <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline hover:text-purple-300">
                          What if I'm not tech-savvy?
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                          <strong>Perfect—you don't need to be.</strong> You don't need to know anything technical. We handle everything: design, development, hosting, security, updates, and support. Just send us your business info, photos, and any content you have. We'll take care of the rest and walk you through each step.
                        </AccordionContent>
                      </div>
                    </AccordionItem>

                    <AccordionItem value="item-4" className="border-none">
                      <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all duration-300">
                        <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline hover:text-purple-300">
                          Can I cancel anytime?
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                          Yes. You may cancel your subscription at any time. Your service will continue through the end of your paid billing period. No refunds for partially used months, but there are no cancellation fees.
                        </AccordionContent>
                      </div>
                    </AccordionItem>

                    <AccordionItem value="item-5" className="border-none">
                      <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all duration-300">
                        <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline hover:text-purple-300">
                          How long does it take to build my site?
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                          <strong>Most sites go live in 5-10 business days</strong> once we receive your materials (logo, photos, content). We prioritize speed without sacrificing quality, so you can start attracting customers fast.
                        </AccordionContent>
                      </div>
                    </AccordionItem>

                    <AccordionItem value="item-6" className="border-none">
                      <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all duration-300">
                        <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline hover:text-purple-300">
                          Do I own my website? Can I migrate if I cancel?
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                          <strong>You own your content and branding.</strong> If you cancel, you can request a copy of your site files and migrate to another hosting provider if you wish. There's no lock-in or cancellation fees.
                        </AccordionContent>
                      </div>
                    </AccordionItem>
                  </Accordion>
                </motion.div>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <Button asChild size="lg" variant="primary" className="text-lg px-8 py-6">
                <Link to="/contact">
                  Get Started for $20/Month — Limited Spots Available →
                </Link>
              </Button>
              <p className="text-sm text-neutral-400 mt-6">
                Join hundreds of small business owners who upgraded their online presence for $20/month
              </p>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;

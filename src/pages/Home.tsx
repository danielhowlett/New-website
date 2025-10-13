import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/Button";
import OrganicDivider from "../components/OrganicDivider";
import { BuildIcon, HostIcon, MaintainIcon } from "../components/icons/AbstractIcons";
import PixelBlastBackground from "../components/backgrounds/PixelBlastBackground";

const Home: React.FC = () => {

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
                Launch a modern
                <br />
                <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
                  website—fast.
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
                One simple plan. Built for speed, clarity, and growth.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
              <Button asChild size="lg" variant="primary">
                <Link to="/pricing">See Pricing</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/contact">Contact Us</Link>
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
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                How it works
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                Three simple steps to your new website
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
                  <h3 className="text-2xl font-bold text-white mb-4">Reach Out</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    Tell us what kind of website you're looking for and what your goals are. We'll guide you through the simple next steps.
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
                  <h3 className="text-2xl font-bold text-white mb-4">Send Your Stuff</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    Email your logo, photos, and any text you have — even screenshots or phone pictures are totally fine to start with.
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
                  <h3 className="text-2xl font-bold text-white mb-4">We Build It</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    We design, host, and launch your new website quickly and professionally while you focus on running your business.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Get Started Section */}
        <section className="py-24 px-4 relative">
          <div className="container mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
            >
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
                  onSubmit={(e) => {
                    e.preventDefault();
                    console.log('Form submitted');
                  }}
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
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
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
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all"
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
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white font-semibold rounded-xl hover:from-purple-600 hover:to-indigo-600 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/30 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                  >
                    Send Message
                  </button>

                  {/* Reassurance Text */}
                  <p className="text-center text-sm text-neutral-400 pt-2">
                    Prefer email? Reach us directly at{' '}
                    <a href="mailto:hello@pixellift.com" className="text-purple-400 hover:text-purple-300 transition-colors">
                      hello@pixellift.com
                    </a>
                  </p>
                </form>
              </div>
            </motion.div>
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
                What Our Clients Say
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                Here's what people are saying about working with Pixel Lift.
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
                      src="/attached_assets/jake-nackos-IF9TK5Uy-KI-unsplash_1760370998678.jpg"
                      alt="Sarah Bennett"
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
                      alt="Marcus Lee"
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
                      src="/attached_assets/christina-wocintechchat-com-SJvDxw0azqw-unsplash_1760371099497.jpg"
                      alt="Olivia Carter"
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
              </motion.div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;

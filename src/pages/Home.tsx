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
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white leading-[0.9] tracking-tight">
                Professional websites.
                <br />
                <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
                  Just $20/month.
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
                No $3,000 upfront fees. No tech headaches. We build your custom website, host it, and handle everything so you can focus on running your business.
              </p>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-4">
              <Button asChild size="lg" variant="primary">
                <Link to="/contact">Get Your $20/Month Website</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link to="/pricing">See What's Included</Link>
              </Button>
            </div>

            {/* Trust Line */}
            <p className="text-sm md:text-base text-neutral-400 pt-2">
              30 day money back guarantee • No setup fees • Cancel anytime
            </p>
          </motion.div>
        </section>


        {/* Organic Divider */}
        <OrganicDivider variant="wave" className="text-neutral-900/20" />

        {/* Empathy Bridge Section */}
        <section className="py-24 px-4 relative">
          <div className="container mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                You're Losing Money Every Day Without a Professional Website
              </h2>
              <p className="text-lg md:text-xl text-neutral-300 max-w-3xl mx-auto leading-relaxed mb-12">
                Your competitors have websites. Your customers expect to find you online. But building a site yourself? It's overwhelming. And hiring an agency costs thousands.
              </p>
            </motion.div>

            <div className="space-y-8 mb-12">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6 md:p-8"
              >
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                  Losing customers to competitors?
                </h3>
                <p className="text-neutral-300 leading-relaxed">
                  Most people Google before they buy. If they can't find you, they'll find someone else.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6 md:p-8"
              >
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                  DIY builders eating your time?
                </h3>
                <p className="text-neutral-300 leading-relaxed">
                  You started a business to serve customers, not spend hours wrestling with drag and drop editors and confusing hosting dashboards.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-6 md:p-8"
              >
                <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
                  Quoted $5,000+ by web designers?
                </h3>
                <p className="text-neutral-300 leading-relaxed">
                  Traditional agencies charge huge upfront fees, then hundreds more every month for hosting and updates.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <p className="text-2xl md:text-3xl font-bold text-white">
                There's a better way. For just{" "}
                <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
                  $20/month
                </span>
                , we handle everything.
              </p>
            </motion.div>
          </div>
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
                Get Your Professional Website in 4 Simple Steps
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                You focus on your business. We handle your website.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Step 1 */}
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
                className="group relative h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-3xl blur-xl group-hover:from-indigo-500/20 group-hover:to-purple-500/20 transition-all duration-500" />
                <div className="relative glass rounded-3xl p-8 h-full flex flex-col hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <BuildIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Tell Us About Your Business</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    Share what you do, who you serve, and how you want to look online. Just a quick conversation. No technical knowledge required.
                  </p>
                </div>
              </motion.div>

              {/* Step 2 */}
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
                className="group relative h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-violet-500/10 rounded-3xl blur-xl group-hover:from-purple-500/20 group-hover:to-violet-500/20 transition-all duration-500" />
                <div className="relative glass rounded-3xl p-8 h-full flex flex-col hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <HostIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">We Design Your Custom Site</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    Our team builds a professional website tailored to your brand, your industry, and your goals. You don't lift a finger.
                  </p>
                </div>
              </motion.div>

              {/* Step 3 */}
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
                className="group relative h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-violet-500/10 to-indigo-500/10 rounded-3xl blur-xl group-hover:from-violet-500/20 group-hover:to-indigo-500/20 transition-all duration-500" />
                <div className="relative glass rounded-3xl p-8 h-full flex flex-col hover:shadow-2xl hover:shadow-violet-500/10 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-violet-500 to-indigo-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <MaintainIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Review & Approve</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    We show you the design. Love it? We launch. Want changes? We'll refine it until it's perfect at no extra cost.
                  </p>
                </div>
              </motion.div>

              {/* Step 4 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.02,
                  y: -4,
                  transition: { type: "spring", stiffness: 200 }
                }}
                className="group relative h-full"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-violet-500/10 rounded-3xl blur-xl group-hover:from-indigo-500/20 group-hover:to-violet-500/20 transition-all duration-500" />
                <div className="relative glass rounded-3xl p-8 h-full flex flex-col hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-violet-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <BuildIcon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">We Launch & Manage Everything</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    Your site goes live with fast hosting, SSL security, and ongoing support. We handle updates, backups, and tech issues. Forever.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Feature-to-Benefit Showcase */}
        <section className="py-24 px-4 relative">
          <div className="container mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Everything You Need to Win Online. All Included for $20/Month.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-3">
                  Custom Design & Build
                </h3>
                <p className="text-neutral-300 leading-relaxed">
                  <span className="text-purple-300 font-medium">What it means:</span> No cookie cutter templates. Your website looks professional and reflects your unique brand, making you stand out from competitors.
                </p>
              </motion.div>

              {/* Feature 2 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-3">
                  Fast, Reliable Hosting Included
                </h3>
                <p className="text-neutral-300 leading-relaxed">
                  <span className="text-purple-300 font-medium">What it means:</span> Your site loads in seconds and stays online 24/7. Slow sites lose customers. Yours keeps them engaged.
                </p>
              </motion.div>

              {/* Feature 3 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-3">
                  SSL Security Certificate
                </h3>
                <p className="text-neutral-300 leading-relaxed">
                  <span className="text-purple-300 font-medium">What it means:</span> That padlock icon in the browser bar? It tells customers their information is safe, building instant trust and credibility.
                </p>
              </motion.div>

              {/* Feature 4 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-3">
                  Mobile Responsive Design
                </h3>
                <p className="text-neutral-300 leading-relaxed">
                  <span className="text-purple-300 font-medium">What it means:</span> 60% of web traffic is mobile. Your site looks perfect on every device, so you never lose a potential customer.
                </p>
              </motion.div>

              {/* Feature 5 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-3">
                  Basic SEO Setup
                </h3>
                <p className="text-neutral-300 leading-relaxed">
                  <span className="text-purple-300 font-medium">What it means:</span> We optimize your site so local customers can find you on Google. You get traffic without paying for ads.
                </p>
              </motion.div>

              {/* Feature 6 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                viewport={{ once: true }}
                className="glass rounded-2xl p-8"
              >
                <h3 className="text-2xl font-bold text-white mb-3">
                  Ongoing Support & Updates
                </h3>
                <p className="text-neutral-300 leading-relaxed">
                  <span className="text-purple-300 font-medium">What it means:</span> Need a text change? New service to add? We handle it. No calling a developer or figuring it out yourself.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              viewport={{ once: true }}
              className="text-center mt-12"
            >
              <p className="text-xl md:text-2xl text-neutral-300">
                Most web designers charge $3,000 to $10,000 upfront plus $50 to $200/month for hosting. <span className="text-white font-bold">You get it all for $20.</span>
              </p>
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
                Small Businesses Are Winning With Their New Websites
              </h2>
            </motion.div>

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Testimonial 1 - Mike Rodriguez */}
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
                      src="https://i.pravatar.cc/150?img=12"
                      alt="Mike Rodriguez, plumbing business owner testimonial photo"
                      className="w-16 h-16 rounded-full object-cover border-2 border-purple-400/30"
                    />
                  </div>
                  
                  {/* Review Text */}
                  <blockquote className="text-neutral-300 text-center mb-6 leading-relaxed">
                    "I put off getting a website for years because I thought it'd cost thousands. For $20/month, I got a site that looks more professional than my competitors who spent way more. I booked 3 new jobs in the first two weeks. It paid for itself 10x over."
                  </blockquote>
                  
                  {/* Author Info */}
                  <div className="text-center">
                    <div className="font-semibold text-white text-lg">Mike Rodriguez</div>
                    <div className="text-purple-400 text-sm">Rodriguez Plumbing, Nashville, TN</div>
                  </div>
                </div>
              </motion.div>

              {/* Testimonial 2 - Sarah Chen */}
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
                      src="/jake-nackos-IF9TK5Uy-KI-unsplash_1760370998678.jpg"
                      alt="Sarah Chen, art studio owner testimonial photo"
                      className="w-16 h-16 rounded-full object-cover border-2 border-purple-400/30"
                    />
                  </div>
                  
                  {/* Review Text */}
                  <blockquote className="text-neutral-300 text-center mb-6 leading-relaxed">
                    "As an artist, I needed a beautiful online gallery, but I had zero tech skills. They built exactly what I envisioned, and now I'm selling pieces to collectors who found me on Google. I couldn't have done this myself in a million years."
                  </blockquote>
                  
                  {/* Author Info */}
                  <div className="text-center">
                    <div className="font-semibold text-white text-lg">Sarah Chen</div>
                    <div className="text-purple-400 text-sm">Chen Art Studio, Austin, TX</div>
                  </div>
                </div>
              </motion.div>

              {/* Testimonial 3 - David Thompson */}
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
                      alt="David Thompson, business consultant testimonial photo"
                      className="w-16 h-16 rounded-full object-cover border-2 border-purple-400/30"
                    />
                  </div>
                  
                  {/* Review Text */}
                  <blockquote className="text-neutral-300 text-center mb-6 leading-relaxed">
                    "My old DIY website was embarrassing. Clients would Google me and I looked amateur. My new site positions me as the expert I am. I landed a $12,000 contract within a month. Best $20 I spend every month."
                  </blockquote>
                  
                  {/* Author Info */}
                  <div className="text-center">
                    <div className="font-semibold text-white text-lg">David Thompson</div>
                    <div className="text-purple-400 text-sm">Thompson Consulting, Chicago, IL</div>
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
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Recent Work
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                See one of our latest projects — designed, built, and launched by Pixel Lift.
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
                      ISO Luxury Real Estate — Modern Property Showcase
                    </h3>
                    <p className="text-neutral-300 text-lg leading-relaxed mb-8 max-w-2xl mx-auto">
                      A clean, professional real estate site designed for lead generation, featuring property highlights, agent profiles, and a contact form.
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
                Simple, Transparent Pricing
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                No hidden fees. Every site includes hosting, SSL, and ongoing support.
              </p>
            </motion.div>

            {/* Value Comparison Box */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              viewport={{ once: true }}
              className="max-w-5xl mx-auto mb-12"
            >
              <div className="grid md:grid-cols-2 gap-8">
                {/* What Others Charge */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-orange-500/10 rounded-2xl blur-xl" />
                  <div className="relative glass rounded-2xl p-8 border border-red-500/20">
                    <h3 className="text-2xl font-bold text-white mb-6">What Others Charge:</h3>
                    <div className="space-y-4 text-neutral-300">
                      <div className="flex justify-between items-center">
                        <span>Upfront design:</span>
                        <span className="font-semibold text-red-300">$3,000 to $10,000</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Monthly hosting:</span>
                        <span className="font-semibold text-red-300">$50 to $200</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span>Updates & support:</span>
                        <span className="font-semibold text-red-300">$100+/hour</span>
                      </div>
                      <div className="border-t border-white/10 pt-4 mt-4">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-white">TOTAL:</span>
                          <span className="font-bold text-red-400 text-xl">$3,000+ upfront + $150+/month</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* What You Pay */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-2xl blur-xl" />
                  <div className="relative glass rounded-2xl p-8 border border-purple-500/30">
                    <h3 className="text-2xl font-bold text-white mb-6">What You Pay:</h3>
                    <div className="text-center py-8">
                      <div className="text-6xl md:text-7xl font-bold text-white mb-4">$20</div>
                      <div className="text-2xl text-purple-300 font-semibold mb-2">/month</div>
                      <div className="text-xl text-neutral-300 leading-relaxed">
                        Everything included.<br />Forever.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Pricing Summary with Guarantee */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto mb-12"
            >
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-300" />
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
            </motion.div>

            {/* 30-Day Money Back Guarantee */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="max-w-3xl mx-auto mb-12"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl blur-lg" />
                <div className="relative glass rounded-2xl p-8 text-center border border-green-500/20">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full mb-4">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-3">30 Day Money Back Guarantee</h3>
                  <p className="text-lg text-neutral-300 leading-relaxed">
                    Not happy with your website? Get every penny back within 30 days. No questions asked. No risk to you.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Savings Callout */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-2xl md:text-3xl font-bold text-white">
                You save over <span className="text-purple-400">$1,600</span> in year one alone.
              </p>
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
                          Everything you need for a professional website: custom design and development (up to 3 pages), responsive design for all devices, basic SEO setup, hosting, SSL certificate, domain management, uptime monitoring, security updates, and one content revision per month. No setup fees, no hidden costs.
                        </AccordionContent>
                      </div>
                    </AccordionItem>

                    <AccordionItem value="item-2" className="border-none">
                      <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all duration-300">
                        <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline hover:text-purple-300">
                          Can I add pages later?
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                          Yes! You can add pages anytime. Each additional page is quoted individually based on the complexity and content requirements. We'll always give you a clear, upfront price before any extra work.
                        </AccordionContent>
                      </div>
                    </AccordionItem>

                    <AccordionItem value="item-3" className="border-none">
                      <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all duration-300">
                        <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline hover:text-purple-300">
                          How long does it take to build my site?
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                          Most sites are designed, built, and launched within 5–10 business days after you provide your content (text, images, branding). Rush projects may be available for an additional fee.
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
                          Do you offer discounts for annual plans?
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                          Yes! Pay annually and save 15% on your subscription. That's just $204/year instead of $240 — two months free. Contact us to switch to annual billing at any time.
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
              <Button asChild size="lg" variant="primary">
                <Link to="/contact">
                  Start for $20/month
                </Link>
              </Button>
            </motion.div>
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

        {/* Final CTA Section */}
        <section className="py-24 px-4 relative bg-gradient-to-b from-[#1a133d] via-[#100b22] to-[#0a0715]">
          <div className="container mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Stop Losing Customers. Get Your Website Today.
              </h2>
              <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto mb-12 leading-relaxed">
                Every day without a professional website is money left on the table. For less than a tank of gas per month, you can have a website that attracts customers, builds credibility, and works for you 24/7.
              </p>
              
              {/* CTA Button with Glow */}
              <div className="relative inline-block">
                <div className="absolute inset-0 bg-gradient-radial from-purple-500/40 to-transparent blur-2xl" />
                <Button asChild size="lg" variant="primary" className="relative">
                  <Link to="/contact">
                    Get Started for $20/Month
                  </Link>
                </Button>
              </div>

              <p className="text-neutral-400 mt-8 text-lg">
                Join hundreds of small businesses who stopped overpaying for websites. No risk. No regrets.
              </p>
            </motion.div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;

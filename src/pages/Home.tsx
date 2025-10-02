import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/Button";
import OrganicDivider from "../components/OrganicDivider";
import LogoLoop from "@/components/LogoLoop";
import { SpeedIcon, MobileIcon, SupportIcon, BuildIcon, HostIcon, MaintainIcon } from "../components/icons/AbstractIcons";
import PixelBlastBackground from "../components/backgrounds/PixelBlastBackground";

const Home: React.FC = () => {
  const companyLogos = [
    { node: <div className="text-white/90 text-2xl font-bold">Stripe</div>, title: "Stripe" },
    { node: <div className="text-white/90 text-2xl font-bold">Shopify</div>, title: "Shopify" },
    { node: <div className="text-white/90 text-2xl font-bold">Airbnb</div>, title: "Airbnb" },
    { node: <div className="text-white/90 text-2xl font-bold">Netflix</div>, title: "Netflix" },
    { node: <div className="text-white/90 text-2xl font-bold">Uber</div>, title: "Uber" },
    { node: <div className="text-white/90 text-2xl font-bold">Spotify</div>, title: "Spotify" },
  ];

  return (
    <div className="relative min-h-screen">
      {/* Skip to content link for accessibility */}
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded-md z-50 focus-ring"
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto pt-16"
            >
              <div className="flex flex-col items-center space-y-3 text-neutral-300 group">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 group-hover:from-indigo-500/30 group-hover:to-purple-500/30 transition-all duration-300">
                  <SpeedIcon className="w-8 h-8 text-indigo-400" />
                </div>
                <span className="font-medium text-lg">Lightning-fast</span>
              </div>
              <div className="flex flex-col items-center space-y-3 text-neutral-300 group">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-purple-500/20 to-violet-500/20 group-hover:from-purple-500/30 group-hover:to-violet-500/30 transition-all duration-300">
                  <MobileIcon className="w-8 h-8 text-purple-400" />
                </div>
                <span className="font-medium text-lg">Mobile-first</span>
              </div>
              <div className="flex flex-col items-center space-y-3 text-neutral-300 group">
                <div className="p-3 rounded-2xl bg-gradient-to-br from-violet-500/20 to-indigo-500/20 group-hover:from-violet-500/30 group-hover:to-indigo-500/30 transition-all duration-300">
                  <SupportIcon className="w-8 h-8 text-violet-400" />
                </div>
                <span className="font-medium text-lg">Ongoing support</span>
              </div>
            </motion.div>
          </motion.div>
        </section>

        <section className="py-16 text-center">
          <h2 className="text-2xl font-semibold text-white mb-8">
            Trusted by leading brands
          </h2>
          <div className="max-w-5xl mx-auto">
            <LogoLoop logos={companyLogos} speed={60} direction="left" logoHeight={40} gap={48} pauseOnHover={true} fadeOut={true} scaleOnHover={true} />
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
                Everything you need
              </h2>
              <p className="text-xl text-neutral-300 max-w-3xl mx-auto">
                From concept to launch, we handle every aspect of your web presence
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Build Card */}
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
                  <h3 className="text-2xl font-bold text-white mb-4">Build</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    Custom responsive websites built with modern technologies. 
                    Clean code, fast performance, and beautiful design.
                  </p>
                </div>
              </motion.div>

              {/* Host Card */}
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
                  <h3 className="text-2xl font-bold text-white mb-4">Host</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    Reliable hosting with SSL certificates included. 
                    Fast global CDN and 99.9% uptime guarantee.
                  </p>
                </div>
              </motion.div>

              {/* Support Card */}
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
                  <h3 className="text-2xl font-bold text-white mb-4">Support</h3>
                  <p className="text-neutral-300 leading-relaxed">
                    Ongoing maintenance and updates. 
                    Content changes and technical support when you need it.
                  </p>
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

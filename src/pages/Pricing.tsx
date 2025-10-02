import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Button from "../components/Button";
import OrganicDivider from "../components/OrganicDivider";
import { CheckIcon } from "../components/icons/AbstractIcons";
import ElectricBorder from "../components/ElectricBorder";

const Pricing: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            One simple
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
              plan
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
            No hidden fees, no surprises. Just one straightforward plan that covers everything you need.
          </p>
        </motion.div>

        {/* Pricing Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative mb-20 max-w-2xl mx-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-3xl blur-2xl" />
          <ElectricBorder color="#8b5cf6" speed={1.5} chaos={1.2} thickness={2}>
            <div className="relative glass rounded-3xl p-8 md:p-10">
            <div className="text-center">
              <div className="mb-10">
                <div className="text-5xl md:text-6xl font-bold text-white mb-3">
                  $500
                </div>
                <div className="text-lg text-neutral-300 mb-5">
                  up front
                </div>
                
                <div className="text-2xl md:text-3xl font-semibold bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
                  Then just $15/month
                </div>
              </div>

              {/* Features List */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                viewport={{ once: true }}
                className="space-y-5 mb-10 text-left max-w-xl mx-auto"
              >
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <CheckIcon className="w-5 h-5 text-green-400" />
                  </div>
                  <span className="text-neutral-300 text-base">Custom responsive site (up to 5 pages)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <CheckIcon className="w-5 h-5 text-green-400" />
                  </div>
                  <span className="text-neutral-300 text-base">Hosting + SSL</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <CheckIcon className="w-5 h-5 text-green-400" />
                  </div>
                  <span className="text-neutral-300 text-base">Basic SEO setup</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <CheckIcon className="w-5 h-5 text-green-400" />
                  </div>
                  <span className="text-neutral-300 text-base">Content updates (1 request/month)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-shrink-0">
                    <CheckIcon className="w-5 h-5 text-green-400" />
                  </div>
                  <span className="text-neutral-300 text-base">Email/contact form integration</span>
                </div>
              </motion.div>

              <Button asChild size="lg" variant="primary">
                <Link to="/contact">Get Started</Link>
              </Button>
            </div>
            </div>
          </ElectricBorder>
        </motion.div>

        {/* Organic Divider */}
        <OrganicDivider variant="dots" className="mb-20" />

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16">
            Frequently Asked
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
              Questions
            </span>
          </h2>
          
          <div className="space-y-4">
            {/* FAQ 1 */}
            <details className="glass rounded-lg group">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-0 rounded-lg">
                <span className="text-lg font-semibold text-white">
                  What's included in $500?
                </span>
                <ChevronDown className="w-5 h-5 text-neutral-400 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-neutral-300">
                <p>
                  The $500 covers the complete design and development of your website, 
                  including up to 5 pages, responsive design, basic SEO optimization, 
                  and launch setup. This is a one-time fee for the initial build.
                </p>
              </div>
            </details>

            {/* FAQ 2 */}
            <details className="glass rounded-lg group">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-0 rounded-lg">
                <span className="text-lg font-semibold text-white">
                  What's the $15/month cover?
                </span>
                <ChevronDown className="w-5 h-5 text-neutral-400 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-neutral-300">
                <p>
                  The monthly fee covers hosting, SSL certificate, domain management, 
                  uptime monitoring, security updates, and one content update request per month. 
                  It ensures your site stays fast, secure, and up-to-date.
                </p>
              </div>
            </details>

            {/* FAQ 3 */}
            <details className="glass rounded-lg group">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-0 rounded-lg">
                <span className="text-lg font-semibold text-white">
                  Can I add pages later?
                </span>
                <ChevronDown className="w-5 h-5 text-neutral-400 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-neutral-300">
                <p>
                  Yes! Additional pages can be added as needed. Each extra page is quoted 
                  individually based on complexity and content requirements. We'll provide 
                  a transparent quote before any additional work.
                </p>
              </div>
            </details>

            {/* FAQ 4 */}
            <details className="glass rounded-lg group">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-0 rounded-lg">
                <span className="text-lg font-semibold text-white">
                  How long does it take?
                </span>
                <ChevronDown className="w-5 h-5 text-neutral-400 group-open:rotate-180 transition-transform" />
              </summary>
              <div className="px-6 pb-6 text-neutral-300">
                <p>
                  Typically 5-10 business days from project start to launch. Timeline depends 
                  on content readiness and any custom requirements. We'll provide a detailed 
                  timeline during the initial consultation.
                </p>
              </div>
            </details>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Pricing;
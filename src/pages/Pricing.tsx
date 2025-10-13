import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/Button";
import OrganicDivider from "../components/OrganicDivider";
import { CheckIcon } from "../components/icons/AbstractIcons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

const Pricing: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-16">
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
        </motion.div>

        {/* Organic Divider */}
        <OrganicDivider variant="dots" className="mb-20" />

        {/* Comparison Table */}
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto mb-12"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-8">
                Pixel Lift vs. Traditional Agency
              </h3>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-2xl blur-lg" />
                <div className="relative glass rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-purple-400/20">
                          <th className="px-6 py-4 text-left text-white font-semibold">Feature</th>
                          <th className="px-6 py-4 text-center text-purple-400 font-semibold">Pixel Lift</th>
                          <th className="px-6 py-4 text-center text-neutral-400 font-semibold">Typical Agency</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-purple-400/10">
                          <td className="px-6 py-4 text-neutral-300">Upfront Cost</td>
                          <td className="px-6 py-4 text-center text-purple-400 font-semibold">$500 flat</td>
                          <td className="px-6 py-4 text-center text-neutral-400">$3,000–$8,000+</td>
                        </tr>
                        <tr className="border-b border-purple-400/10 bg-[#2d255f]/30">
                          <td className="px-6 py-4 text-neutral-300">Monthly Hosting</td>
                          <td className="px-6 py-4 text-center text-purple-400 font-semibold">$20/month</td>
                          <td className="px-6 py-4 text-center text-neutral-400">$100+/month</td>
                        </tr>
                        <tr className="border-b border-purple-400/10">
                          <td className="px-6 py-4 text-neutral-300">Revisions</td>
                          <td className="px-6 py-4 text-center text-purple-400 font-semibold">2 per month included</td>
                          <td className="px-6 py-4 text-center text-neutral-400">Billed hourly</td>
                        </tr>
                        <tr className="border-b border-purple-400/10 bg-[#2d255f]/30">
                          <td className="px-6 py-4 text-neutral-300">Delivery Time</td>
                          <td className="px-6 py-4 text-center text-purple-400 font-semibold">5–10 days</td>
                          <td className="px-6 py-4 text-center text-neutral-400">4–6 weeks</td>
                        </tr>
                        <tr className="border-b border-purple-400/10">
                          <td className="px-6 py-4 text-neutral-300">Support</td>
                          <td className="px-6 py-4 text-center text-purple-400 font-semibold">Direct with your designer</td>
                          <td className="px-6 py-4 text-center text-neutral-400">Delayed or ticket-based</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 text-neutral-300">SEO & SSL</td>
                          <td className="px-6 py-4 text-center text-purple-400 font-semibold">Included</td>
                          <td className="px-6 py-4 text-center text-neutral-400">Often extra cost</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <Button asChild size="lg" variant="primary">
                <Link to="/contact">
                  Get Started for $500
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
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
                        What's included in $500?
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                        The $500 covers the full design and development of your website, including up to three pages, responsive design for all devices, basic SEO setup, and complete launch configuration. It's a one-time setup cost with no hidden fees.
                      </AccordionContent>
                    </div>
                  </AccordionItem>

                  <AccordionItem value="item-2" className="border-none">
                    <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all duration-300">
                      <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline hover:text-purple-300">
                        What's the $20/month cover?
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                        The $20 monthly plan includes hosting, SSL certificate, domain management, uptime monitoring, security updates, and one content update per month. It keeps your site running fast, secure, and fully maintained.
                      </AccordionContent>
                    </div>
                  </AccordionItem>

                  <AccordionItem value="item-3" className="border-none">
                    <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all duration-300">
                      <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline hover:text-purple-300">
                        Can I add pages later?
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                        Yes! You can add pages anytime. Each additional page is quoted individually based on the complexity and content requirements. We'll always give you a clear, upfront price before any extra work.
                      </AccordionContent>
                    </div>
                  </AccordionItem>

                  <AccordionItem value="item-4" className="border-none">
                    <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all duration-300">
                      <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline hover:text-purple-300">
                        Do you offer flexible payment plans?
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                        Definitely. If paying the full setup cost upfront isn't ideal, we can spread the $500 across 6 to 12 months with zero interest. After the setup is fully paid, your monthly rate automatically drops to $20/month for hosting and maintenance.
                      </AccordionContent>
                    </div>
                  </AccordionItem>

                  <AccordionItem value="item-5" className="border-none">
                    <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all duration-300">
                      <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline hover:text-purple-300">
                        How long does it take?
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                        Most websites are completed within 5–10 business days from the project start date. The exact timeline depends on how quickly we receive your content and any custom requests. We'll outline a detailed timeline during your initial consultation.
                      </AccordionContent>
                    </div>
                  </AccordionItem>
                </Accordion>
              </motion.div>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default Pricing;
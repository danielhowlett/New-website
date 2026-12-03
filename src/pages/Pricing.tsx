import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../components/Button";
import OrganicDivider from "../components/OrganicDivider";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../components/ui/accordion";

const Pricing: React.FC = () => {
  useEffect(() => {
    document.title = "Pricing - Just $50/Month for Professional Websites | Pixel Lift";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Get a professional website for just $50/month with no setup fees or hidden costs. Includes custom design, hosting, SSL, monthly updates, and unlimited support. Cancel anytime.');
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
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Website
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
              plans
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
            Choose monthly or annual billing for a managed website, or get a quote for a larger project.
          </p>
        </motion.div>

        <div className="mb-12 grid gap-5 md:grid-cols-3">
          {[
            { name: "Monthly", price: "$50 / month", detail: "Billed monthly. No setup fee.", link: "monthly", action: "Choose Monthly" },
            { name: "Annual", price: "$510 / year", detail: "Billed yearly. Save $90 (15%) over monthly billing.", link: "annual", action: "Choose Annual" },
            { name: "Custom", price: "Request a quote", detail: "For more than three pages, integrations, or a larger project.", link: "custom", action: "Discuss Your Project" },
          ].map((plan) => (
            <article key={plan.link} className="glass flex flex-col rounded-3xl p-6">
              <h2 className="text-lg font-semibold text-purple-300">{plan.name}</h2>
              <p className="my-3 text-2xl font-bold text-white">{plan.price}</p>
              <p className="mb-6 flex-1 text-neutral-200">{plan.detail}</p>
              <Button asChild size="md" variant={plan.link === "annual" ? "primary" : "secondary"}>
                <Link to={`/contact?plan=${plan.link}`}>{plan.action}</Link>
              </Button>
            </article>
          ))}
        </div>

        <section className="glass mb-16 rounded-3xl p-6 md:p-8">
          <h2 className="mb-4 text-2xl font-bold text-white">Included with Monthly and Annual</h2>
          <ul className="grid list-disc gap-x-8 gap-y-2 pl-5 text-neutral-200 sm:grid-cols-2">
            <li>Custom responsive website, up to three pages</li>
            <li>Hosting, SSL, and uptime monitoring</li>
            <li>Basic SEO and one content update per month</li>
            <li>Direct support and security maintenance</li>
          </ul>
        </section>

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
                    <table className="responsive-pricing-table w-full">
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
                          <td className="px-6 py-4 text-center text-purple-400 font-semibold">$0 upfront</td>
                          <td className="px-6 py-4 text-center text-neutral-400">$3,000–$8,000+</td>
                        </tr>
                        <tr className="border-b border-purple-400/10 bg-[#2d255f]/30">
                          <td className="px-6 py-4 text-neutral-300">Monthly Cost (All-Inclusive)</td>
                          <td className="px-6 py-4 text-center text-purple-400 font-semibold">$50/month</td>
                          <td className="px-6 py-4 text-center text-neutral-400">$100+/month</td>
                        </tr>
                        <tr className="border-b border-purple-400/10">
                          <td className="px-6 py-4 text-neutral-300">Content Updates</td>
                          <td className="px-6 py-4 text-center text-purple-400 font-semibold">1 per month included</td>
                          <td className="px-6 py-4 text-center text-neutral-400">Billed hourly</td>
                        </tr>
                        <tr className="border-b border-purple-400/10 bg-[#2d255f]/30">
                          <td className="px-6 py-4 text-neutral-300">Delivery Time</td>
                          <td className="px-6 py-4 text-center text-purple-400 font-semibold">5–10 business days</td>
                          <td className="px-6 py-4 text-center text-neutral-400">4–6 weeks</td>
                        </tr>
                        <tr className="border-b border-purple-400/10">
                          <td className="px-6 py-4 text-neutral-300">Support</td>
                          <td className="px-6 py-4 text-center text-purple-400 font-semibold">Direct with your designer</td>
                          <td className="px-6 py-4 text-center text-neutral-400">Delayed or ticket-based</td>
                        </tr>
                        <tr>
                          <td className="px-6 py-4 text-neutral-300">SEO & SSL</td>
                          <td data-label="Pixel Lift" className="px-6 py-4 text-center text-purple-400 font-semibold">Included</td>
                          <td data-label="Traditional agency" className="px-6 py-4 text-center text-neutral-400">Often extra cost</td>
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
                  Start for $50/month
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
                        What does the $50/month cover?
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
                        Yes. You may cancel your subscription at any time. Your service will continue through the end of your paid billing period. No refunds for partially used billing periods, but there are no cancellation fees.
                      </AccordionContent>
                    </div>
                  </AccordionItem>

                  <AccordionItem value="item-5" className="border-none">
                    <div className="bg-[#1b1535]/80 backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-all duration-300">
                      <AccordionTrigger className="px-6 py-5 text-white text-lg font-semibold hover:no-underline hover:text-purple-300">
                        Do you offer discounts for annual plans?
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-5 text-gray-300 leading-relaxed">
                        Yes. The annual plan is $510 paid yearly, saving $90 (15%) compared with twelve monthly payments. Contact us to switch billing plans.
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
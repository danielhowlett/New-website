import React from "react";

const Terms: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="glass rounded-2xl p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Website Design Agreement
          </h1>
          <p className="text-xl text-neutral-300 mb-12">
            Terms of Service for Pixel Lift
          </p>

          {/* Section 1 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">1) Introduction</h2>
            <p className="text-neutral-300 mb-4">
              This Website Design Agreement ("Agreement") outlines the terms under which Pixel Lift ("Designer," "we," "us") will design and deliver a website for the client ("Client," "you"). Our goal is to create a clean, modern, and high-performing website that supports your brand and business objectives.
            </p>
            <p className="text-neutral-300">
              <strong className="text-white">Acceptance:</strong> By checking the box at checkout and submitting payment, you agree to these terms.
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">2) Scope of Work</h2>
            <p className="text-neutral-300 mb-4">
              <strong className="text-white">Design & Build:</strong> Custom website up to 3 pages (e.g., Home, About/Services, Contact).
            </p>
            <ul className="list-disc list-inside text-neutral-300 mb-4 space-y-2">
              <li><strong className="text-white">Responsive Layout:</strong> Optimized for desktop, tablet, and mobile.</li>
              <li><strong className="text-white">Basic SEO:</strong> Metadata setup (title/description), semantic structure, and performance-conscious build.</li>
              <li><strong className="text-white">Hosting Setup:</strong> Provisioning, SSL, and launch configuration.</li>
              <li><strong className="text-white">Staging & Review:</strong> Private staging link for preview and approval before launch.</li>
            </ul>
            <p className="text-neutral-300">
              <strong className="text-white">Out of Scope</strong> (available as add-ons/quoted separately): copywriting, stock photo licensing beyond our standard toolkit, advanced SEO/content strategy, custom web apps, e-commerce, complex integrations, multi-language, branding/identity, and ongoing content creation.
            </p>
          </section>

          {/* Section 3 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">3) Timeline</h2>
            <p className="text-neutral-300">
              Estimated delivery: within <strong className="text-white">10 business days</strong> after all content and assets are received (logo, brand colors, copy, images, links, and any required logins). Delays in receiving content or approvals will extend the timeline.
            </p>
          </section>

          {/* Section 4 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">4) Pricing & Payment</h2>
            <ul className="list-disc list-inside text-neutral-300 mb-4 space-y-2">
              <li><strong className="text-white">Subscription:</strong> $50 monthly or $510 billed annually for the standard plan, including design, build, hosting, maintenance, and support. Custom projects are quoted separately.</li>
              <li><strong className="text-white">No Setup Fee:</strong> There is no upfront cost or one-time setup fee.</li>
              <li><strong className="text-white">When Charged:</strong> The monthly subscription begins when you sign up; your first payment is processed immediately, then recurs monthly.</li>
            </ul>
            <p className="text-neutral-300">
              Invoices/Receipts are provided automatically via our payment processor. Work may pause if payment fails or is overdue.
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">5) Revisions Policy</h2>
            <ul className="list-disc list-inside text-neutral-300 space-y-2">
              <li>Includes one (1) round of revisions on the initial draft (up to 10 discrete edits across copy, images, and styling).</li>
              <li>Additional edits, extra pages, or scope changes are billed separately (hourly or fixed-fee quote).</li>
              <li>Revisions must be submitted in a single consolidated list within 5 business days of draft delivery.</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">6) Cancellation & Refunds</h2>
            <p className="text-neutral-300 mb-2">
              <strong className="text-white">Subscription Cancellation:</strong> You may cancel your subscription at any time. Your service will continue through the end of your paid billing period.
            </p>
            <p className="text-neutral-300 mb-2">
              <strong className="text-white">Refunds:</strong> No refunds for partially used billing periods. There are no cancellation fees.
            </p>
            <p className="text-neutral-300">
              <strong className="text-white">Non-Payment:</strong> We may pause or terminate work for non-payment; hosting may be suspended after notice.
            </p>
          </section>

          {/* Section 7 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">7) Intellectual Property (IP) & Licensing</h2>
            <p className="text-neutral-300 mb-2">
              <strong className="text-white">Client Content:</strong> You represent that you own or have permission to use all content you provide (logos, images, copy). You retain ownership of your content.
            </p>
            <p className="text-neutral-300 mb-2">
              <strong className="text-white">Final Website:</strong> Upon full payment, you own the final site output (the compiled website pages as delivered).
            </p>
            <p className="text-neutral-300 mb-2">
              <strong className="text-white">Reusable Tools/Frameworks:</strong> We retain ownership of our underlying tools, code libraries, starter templates, and workflows used to build your site. We grant you a non-exclusive, perpetual license to use these as part of your finished website.
            </p>
            <p className="text-neutral-300">
              <strong className="text-white">Third-Party Assets:</strong> Some elements (fonts, icons, scripts, photos, templates) may be subject to third-party licenses. We will implement them properly, but their licenses continue to govern your use. If a specific commercial license or attribution is required, we'll note it in your project handoff.
            </p>
          </section>

          {/* Section 8 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">8) Hosting & Maintenance ($50/month)</h2>
            <p className="text-neutral-300 mb-3">
              <strong className="text-white">Included:</strong>
            </p>
            <ul className="list-disc list-inside text-neutral-300 mb-4 space-y-2">
              <li>Managed hosting, SSL certificate, and uptime monitoring</li>
              <li>Security patching and routine platform updates</li>
              <li>One minor content update per month (e.g., a small text swap or image replacement—~15 minutes)</li>
            </ul>
            <p className="text-neutral-300 mb-2">
              <strong className="text-white">Not included:</strong> large content overhauls, new pages, redesigns, SEO campaigns, or custom features (quoted separately).
            </p>
            <p className="text-neutral-300">
              <strong className="text-white">Managed Hosting Only:</strong> The website is provided exclusively on Pixel Lift's managed hosting. Self-hosting or transferring the site to a third-party host is not supported.
            </p>
          </section>

          {/* Section 9 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">9) Acceptable Use</h2>
            <p className="text-neutral-300">
              You agree not to use the website or hosting for illegal activities; malware/spam; phishing; hate/violence; or content that infringes others' rights. We may suspend hosting for material violations after reasonable notice.
            </p>
          </section>

          {/* Section 10 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">10) Access & Cooperation</h2>
            <p className="text-neutral-300">
              You agree to provide timely content, feedback, and required access (e.g., domain registrar, DNS, analytics). Delays in content or access extend the timeline.
            </p>
          </section>

          {/* Section 11 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">11) Warranties & Limitation of Liability</h2>
            <p className="text-neutral-300">
              We will perform services in a professional and workmanlike manner. Except as expressly stated, services are provided "as is." To the maximum extent permitted by law, our total liability related to this project will not exceed the amount you have paid for the services in the three (3) months preceding the claim.
            </p>
          </section>

          {/* Section 12 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">12) Launch & Handoff</h2>
            <p className="text-neutral-300">
              After you approve the staging site, we will connect your domain and launch the site. We'll provide admin access or appropriate credentials where applicable, plus a short care guide for minor updates.
            </p>
          </section>

          {/* Section 13 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">13) Term & Termination</h2>
            <p className="text-neutral-300">
              This Agreement begins on payment date and continues through launch and the monthly hosting term. Either party may terminate hosting with 14 days' notice. Prepaid amounts are non-refundable unless required by law.
            </p>
          </section>

          {/* Section 14 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">14) Governing Law</h2>
            <p className="text-neutral-300">
              This Agreement is governed by the laws of the State of Tennessee, without regard to its conflict of law principles.
            </p>
          </section>

          {/* Section 15 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">15) Contact</h2>
            <p className="text-neutral-300">
              <strong className="text-white">Pixel Lift</strong><br />
              2011 Tammy Dr., Springfield, Tennessee 37172<br />
              <a href="mailto:danielhowlett2002@gmail.com" className="text-purple-400 hover:text-purple-300 transition-colors">danielhowlett2002@gmail.com</a>
            </p>
          </section>

          {/* Acceptance */}
          <section className="mb-8 pt-6 border-t border-white/10">
            <h2 className="text-2xl font-bold text-white mb-4">Acceptance</h2>
            <p className="text-neutral-300">
              By checking the box at checkout and submitting payment, you agree to the scope, pricing, policies, and terms in this Agreement.
            </p>
          </section>

          <div className="text-center text-sm text-neutral-400 mt-12">
            Last Updated: October 2025
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;

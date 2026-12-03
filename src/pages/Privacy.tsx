import React from "react";

const Privacy: React.FC = () => {
  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="glass rounded-2xl p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-xl text-neutral-300 mb-4">
            Pixel Lift
          </p>
          <p className="text-neutral-400 mb-12">
            2011 Tammy Dr., Springfield, Tennessee<br />
            <a href="mailto:danielhowlett2002@gmail.com" className="text-purple-400 hover:text-purple-300 transition-colors">danielhowlett2002@gmail.com</a><br />
            Effective date: October 16, 2025
          </p>

          {/* Section 1 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">1) Overview</h2>
            <p className="text-neutral-300 mb-4">
              Pixel Lift ("we," "us," "our") provides website design and managed hosting services. This Privacy Policy explains what personal information we collect, how we use it, and your choices. By using our website or services, you agree to this Policy.
            </p>
            <p className="text-neutral-300">
              <strong className="text-white">Quick summary:</strong> We collect only what we need to deliver your website, process payments securely (via Stripe), and communicate with you about your project. We don't sell your data.
            </p>
          </section>

          {/* Section 2 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">2) What we collect</h2>
            <p className="text-neutral-300 mb-4">We collect information in three ways:</p>
            
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-white mb-2">A. You provide it</h3>
              <ul className="list-disc list-inside text-neutral-300 space-y-1">
                <li>Contact details (name, email, phone, business name)</li>
                <li>Project content (logos, images, copy, brand assets, domain info)</li>
                <li>Messages and forms (inquiries, project intake, support requests)</li>
              </ul>
            </div>

            <div className="mb-4">
              <h3 className="text-lg font-semibold text-white mb-2">B. Collected automatically (site usage)</h3>
              <ul className="list-disc list-inside text-neutral-300 space-y-1">
                <li>Basic technical data such as IP address, device/browser type, pages viewed, timestamps, and referring URLs (typically via standard server logs or analytics).</li>
                <li>Cookies or similar technologies to keep the site working and remember preferences.</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-white mb-2">C. From third parties (only as needed)</h3>
              <p className="text-neutral-300">
                Payment information from our processor (Stripe) — we receive confirmation of payment status and limited billing details, not full card numbers.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">3) How we use your information</h2>
            <ul className="list-disc list-inside text-neutral-300 space-y-2">
              <li><strong className="text-white">Provide services:</strong> deliver design/hosting, create or update your website, and manage your account.</li>
              <li><strong className="text-white">Payments & invoicing:</strong> process transactions, send receipts, and manage subscriptions.</li>
              <li><strong className="text-white">Communication:</strong> respond to inquiries, share drafts/staging links, and send service updates.</li>
              <li><strong className="text-white">Security & compliance:</strong> protect against fraud/abuse and meet legal obligations.</li>
              <li><strong className="text-white">Improve our services:</strong> troubleshoot, analytics, and quality assurance.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">4) Payment processing (Stripe)</h2>
            <p className="text-neutral-300">
              We use Stripe to process payments. When you pay, your payment details are handled by Stripe under their security and privacy practices. We do not store your full card numbers. Learn more at <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 transition-colors">stripe.com/privacy</a>.
            </p>
          </section>

          {/* Section 5 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">5) Cookies & analytics</h2>
            <p className="text-neutral-300 mb-2">
              <strong className="text-white">Cookies:</strong> We may use strictly necessary and functional cookies to operate the site.
            </p>
            <p className="text-neutral-300 mb-2">
              <strong className="text-white">Analytics (optional):</strong> If we enable analytics (e.g., Google Analytics) we use it to understand site usage in aggregate. You can block cookies in your browser or use tools like Google's opt-out add-on.
            </p>
            <p className="text-neutral-300">
              We do not use cookies for targeted advertising.
            </p>
          </section>

          {/* Section 6 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">6) Sharing your information</h2>
            <p className="text-neutral-300 mb-4">
              We share data only with service providers that help us run our business, under contracts that limit how they use it. Typical providers include:
            </p>
            <ul className="list-disc list-inside text-neutral-300 mb-4 space-y-1">
              <li>Payment processing: Stripe</li>
              <li>Website contact form: Cloudflare Workers, Google reCAPTCHA, and Resend</li>
              <li>Project docs & links: Notion / Google Drive</li>
              <li>Hosting & infrastructure: Replit / Cloudflare / Netlify</li>
            </ul>
            <p className="text-neutral-300">
              We don't sell your personal information. We may disclose information if required by law or to protect our rights, users, or the public.
            </p>
          </section>

          {/* Section 7 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">7) Data retention</h2>
            <ul className="list-disc list-inside text-neutral-300 mb-4 space-y-1">
              <li><strong className="text-white">Project data:</strong> kept while we work together and as needed for records and compliance.</li>
              <li><strong className="text-white">Payment records:</strong> kept as required by tax and accounting laws.</li>
              <li><strong className="text-white">Marketing inquiries:</strong> retained for a reasonable period to respond and follow up.</li>
            </ul>
            <p className="text-neutral-300">
              We delete or de-identify information when it's no longer needed and not legally required to keep.
            </p>
          </section>

          {/* Section 8 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">8) Security</h2>
            <p className="text-neutral-300">
              We use reasonable administrative, technical, and physical safeguards to protect personal information. No method of transmission or storage is 100% secure; please use strong passwords and share credentials carefully.
            </p>
          </section>

          {/* Section 9 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">9) Your choices & rights</h2>
            <p className="text-neutral-300 mb-2">
              <strong className="text-white">Access / update:</strong> Email <a href="mailto:danielhowlett2002@gmail.com" className="text-purple-400 hover:text-purple-300 transition-colors">danielhowlett2002@gmail.com</a> to request access, correction, or deletion (subject to legal retention requirements).
            </p>
            <p className="text-neutral-300 mb-2">
              <strong className="text-white">Cookies:</strong> Control cookies in your browser settings.
            </p>
            <p className="text-neutral-300 mb-4">
              <strong className="text-white">Emails:</strong> You can opt out of non-essential emails by replying "unsubscribe."
            </p>
            <p className="text-neutral-300">
              <strong className="text-white">Residents of certain regions (e.g., California/EEA/UK):</strong> Depending on where you live, you may have additional rights (e.g., to access, delete, or port personal data, or object/restrict processing). We honor applicable laws. To exercise a right, email <a href="mailto:danielhowlett2002@gmail.com" className="text-purple-400 hover:text-purple-300 transition-colors">danielhowlett2002@gmail.com</a> and include your location so we can process the request under the correct rules.
            </p>
          </section>

          {/* Section 10 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">10) Children's privacy</h2>
            <p className="text-neutral-300">
              Our services are for businesses and adults. We do not knowingly collect personal information from children under 13. If you believe a child provided us information, contact us and we'll delete it.
            </p>
          </section>

          {/* Section 11 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">11) International transfers</h2>
            <p className="text-neutral-300">
              If you access our site from outside the U.S., your information may be processed in the U.S. and other locations where our providers operate. We use reputable service providers and implement appropriate safeguards where required.
            </p>
          </section>

          {/* Section 12 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">12) Third-party links</h2>
            <p className="text-neutral-300">
              Our site may link to third-party sites (e.g., client sites, resources). We're not responsible for their content or privacy practices. Review their policies before providing information.
            </p>
          </section>

          {/* Section 13 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">13) Changes to this Policy</h2>
            <p className="text-neutral-300">
              We may update this Policy from time to time. We'll post the new version here and update the Effective date. Material changes may be communicated by email or a notice on our site.
            </p>
          </section>

          {/* Section 14 */}
          <section className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">14) Contact us</h2>
            <p className="text-neutral-300">
              If you have questions or requests, contact:<br />
              <strong className="text-white">Pixel Lift</strong><br />
              2011 Tammy Dr., Springfield, Tennessee<br />
              Email: <a href="mailto:danielhowlett2002@gmail.com" className="text-purple-400 hover:text-purple-300 transition-colors">danielhowlett2002@gmail.com</a>
            </p>
          </section>

          <div className="text-center text-sm text-neutral-400 mt-12">
            Last Updated: October 16, 2025
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;

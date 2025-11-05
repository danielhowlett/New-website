import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const ContactSuccess: React.FC = () => {
  useEffect(() => {
    document.title = "Thank You - Message Received | Pixel Lift";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Thank you for contacting Pixel Lift! We\'ve received your message and will reach out within 1-2 business days to discuss your website project.');
    }

    // Fire pageview to Google Analytics
    if (window.gtag) {
      window.gtag('config', 'AW-17694251110', {
        page_path: window.location.pathname + window.location.search,
      });

      // Fire conversion event
      window.gtag('event', 'conversion', {
        'send_to': 'AW-17694251110/CONVERSION_LABEL'
      });
    }
  }, []);

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="container mx-auto px-4 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="glass rounded-2xl p-8 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="mx-auto mb-6"
          >
            <svg
              className="w-16 h-16 mx-auto"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="checkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#818cf8', stopOpacity: 1 }} />
                  <stop offset="50%" style={{ stopColor: '#a78bfa', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#c084fc', stopOpacity: 1 }} />
                </linearGradient>
              </defs>
              <circle cx="12" cy="12" r="10" stroke="url(#checkGradient)" strokeWidth="2" fill="none" />
              <path d="M9 12l2 2 4-4" stroke="url(#checkGradient)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.div>
          <h1 className="text-3xl font-bold text-white mb-4">
            Thank you!
          </h1>
          <p className="text-xl text-neutral-300 mb-8">
            We've received your message and will reach out within 1-2 business days.
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Link
              to="/contact"
              className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md transition focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-0"
            >
              Send Another Message
            </Link>
          </motion.div>

          {/* Google Ads Conversion Tracking Pixel */}
          <img
            src="https://www.googleadservices.com/pagead/conversion/17694251110/?label=CONVERSION_LABEL&guid=ON&script=0"
            alt=""
            style={{ display: 'none' }}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default ContactSuccess;

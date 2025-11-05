import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { Link } from "react-router-dom";

interface FormData {
  name: string;
  email: string;
  company: string;
  message: string;
  privacyConsent: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
  privacyConsent?: string;
}

const Contact: React.FC = () => {
  useEffect(() => {
    document.title = "Contact Us - Get Your Website Quote Today | Pixel Lift";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Contact Pixel Lift to get started on your professional website. Fill out our quick form and we\'ll respond within 24 hours. $20/month, no setup fees, no long-term contracts.');
    }

    // Fire pageview to Google Analytics
    if (window.gtag) {
      window.gtag('config', 'AW-17694251110', {
        page_path: window.location.pathname + window.location.search,
      });
    }
  }, []);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    company: "",
    message: "",
    privacyConsent: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    // Message validation
    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long";
    }

    // Privacy consent validation
    if (!formData.privacyConsent) {
      newErrors.privacyConsent = "Please accept the privacy policy to continue";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const newValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: newValue }));
    
    // Clear error when user starts typing or checks checkbox
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      // Focus first error field
      const firstErrorField = Object.keys(errors)[0] as keyof FormErrors;
      if (firstErrorField) {
        const element = document.querySelector(`[name="${firstErrorField}"]`) as HTMLElement;
        element?.focus();
      }
      return;
    }

    setIsSubmitting(true);

    const scriptURL = "https://script.google.com/macros/s/AKfycbxiPwmNf21hXp66BP5LCbcw_tam9oG-rYqU7qF3sw1up9yavYYrXWSo6C9y3Hxf-fUAnA/exec";

    try {
      // Generate reCAPTCHA token
      let recaptchaToken = '';
      if (window.grecaptcha) {
        await window.grecaptcha.ready(async () => {
          recaptchaToken = await window.grecaptcha.execute('6LcnjwMsAAAAAPssG3xkw34mOltLYslpQi_fW06q', { action: 'submit' });
        });
      }

      await fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          company: formData.company,
          message: formData.message,
          recaptchaToken: recaptchaToken
        })
      });
      
      setIsSuccess(true);
      setFormData({ name: "", email: "", company: "", message: "", privacyConsent: false });
    } catch (error) {
      console.error("Form submission error:", error);
      // Still show success since no-cors mode doesn't allow error detection
      setIsSuccess(true);
      setFormData({ name: "", email: "", company: "", message: "", privacyConsent: false });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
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
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 200 }}
              onClick={() => setIsSuccess(false)}
              className="px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md transition focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-0"
            >
              Send Another Message
            </motion.button>

            {/* Google Ads Conversion Tracking */}
            <img
              src="https://www.googleadservices.com/pagead/conversion/17694251110/?label=CONVERSION_LABEL&guid=ON&script=0"
              alt=""
              style={{ display: 'none' }}
              onLoad={() => {
                // Track conversion event
                if (window.gtag) {
                  window.gtag('event', 'conversion', {
                    'send_to': 'AW-17694251110/CONVERSION_LABEL'
                  });
                }
              }}
            />
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Let's build your
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-violet-400 bg-clip-text text-transparent">
              site
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mx-auto leading-relaxed">
            Tell us about your business and we'll reach out within 1–2 business days.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative max-w-xl mx-auto"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-3xl blur-2xl" />
          <div className="relative glass rounded-3xl p-8 md:p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl bg-black/30 backdrop-blur border text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-purple-500/50 focus:outline-none ${
                    errors.name ? "border-red-500" : "border-purple-500/20"
                  }`}
                  placeholder="Your full name"
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
                {errors.name && (
                  <div id="name-error" className="flex items-center mt-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {errors.name}
                  </div>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-300 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 rounded-xl bg-black/30 backdrop-blur border text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-purple-500/50 focus:outline-none ${
                    errors.email ? "border-red-500" : "border-purple-500/20"
                  }`}
                  placeholder="your@email.com"
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
                {errors.email && (
                  <div id="email-error" className="flex items-center mt-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {errors.email}
                  </div>
                )}
              </div>

              {/* Company Field */}
              <div>
                <label htmlFor="company" className="block text-sm font-medium text-neutral-300 mb-2">
                  Company
                </label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-xl bg-black/30 backdrop-blur border border-purple-500/20 text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-purple-500/50 focus:outline-none"
                  placeholder="Your company name (optional)"
                />
              </div>

              {/* Message Field */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-neutral-300 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  className={`w-full px-4 py-3 rounded-xl bg-black/30 backdrop-blur border text-white placeholder:text-neutral-400 focus:ring-2 focus:ring-purple-500/50 focus:outline-none resize-none ${
                    errors.message ? "border-red-500" : "border-purple-500/20"
                  }`}
                  placeholder="Tell us about your project, goals, and any specific requirements..."
                  aria-describedby={errors.message ? "message-error" : undefined}
                />
                {errors.message && (
                  <div id="message-error" className="flex items-center mt-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {errors.message}
                  </div>
                )}
              </div>

              {/* Privacy Consent Checkbox */}
              <div className="mt-4">
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="privacyConsent"
                    name="privacyConsent"
                    checked={formData.privacyConsent}
                    onChange={handleInputChange}
                    className="mt-1 w-4 h-4 rounded border-white/20 bg-black/30 text-purple-500 focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-0 cursor-pointer accent-purple-500"
                    aria-label="I agree to the privacy policy"
                  />
                  <label htmlFor="privacyConsent" className="text-sm text-gray-300 cursor-pointer">
                    I agree to the{" "}
                    <Link to="/privacy" className="text-purple-400 hover:text-purple-300 underline transition-colors">
                      Privacy Policy
                    </Link>
                  </label>
                </div>
                {errors.privacyConsent && (
                  <div className="flex items-center mt-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {errors.privacyConsent}
                  </div>
                )}
              </div>

              {/* reCAPTCHA Notice */}
              <div className="text-xs text-gray-400 text-center">
                This site is protected by reCAPTCHA and the Google{" "}
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 underline">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 underline">
                  Terms of Service
                </a>{" "}
                apply.
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium rounded-full shadow-md hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { AlertCircle } from "lucide-react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";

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
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const plan = searchParams.get("plan");
  const selectedPlan = plan === "monthly" ? "Monthly" : plan === "annual" ? "Annual" : plan === "custom" ? "Custom" : "";
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    document.title = "Contact Us - Get Your Website Quote Today | Pixel Lift";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Contact Pixel Lift to get started on your professional website. Fill out our quick form and we\'ll respond within 1–2 business days. $50/month, no setup fees, no long-term contracts.');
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

  const validateForm = (): FormErrors => {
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
    return newErrors;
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
    
    if (isSubmitting) return;
    setSubmitError("");
    const firstErrorField = Object.keys(validateForm())[0];
    if (firstErrorField) {
      document.getElementById(firstErrorField)?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const recaptcha = window.grecaptcha;
      if (!recaptcha) throw new Error("reCAPTCHA unavailable");
      const token = await new Promise<string>((resolve, reject) => {
        const timeout = window.setTimeout(() => reject(new Error("reCAPTCHA timed out")), 8_000);
        recaptcha.ready(() => {
          recaptcha.execute("6LcnjwMsAAAAAPssG3xkw34mOltLYslpQi_fW06q", { action: "submit" })
            .then(resolve, reject)
            .finally(() => window.clearTimeout(timeout));
        });
      });

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, plan: selectedPlan, token }),
        signal: AbortSignal.timeout(20_000),
      });
      if (!response.ok || !(await response.json()).ok) throw new Error("Message not accepted");
      navigate("/contact/success", { state: { submitted: true } });
    } catch {
      setSubmitError("We couldn’t confirm your message was sent. Your details are still here. Try again or email us directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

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
            <form noValidate onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  maxLength={120}
                  required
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
                  maxLength={254}
                  required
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
                  maxLength={160}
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
                  maxLength={5000}
                  required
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
                    required
                    aria-describedby={errors.privacyConsent ? "privacy-error" : undefined}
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
                  <div id="privacy-error" className="flex items-center mt-2 text-red-400 text-sm">
                    <AlertCircle className="w-4 h-4 mr-2" />
                    {errors.privacyConsent}
                  </div>
                )}
              </div>

              {selectedPlan && <p className="text-sm text-neutral-200">Selected plan: {selectedPlan}</p>}
              {submitError && <p role="alert" className="text-sm text-red-300">{submitError}</p>}
              <a
                className="block break-all text-center text-sm text-purple-300 underline"
                href={`mailto:danielhowlett2002@gmail.com?subject=${encodeURIComponent("Pixel Lift website inquiry")}&body=${encodeURIComponent([selectedPlan && `Plan: ${selectedPlan}`, formData.name && `Name: ${formData.name}`, formData.email && `Email: ${formData.email}`, formData.company && `Company: ${formData.company}`, formData.message].filter(Boolean).join("\n"))}`}
              >
                Email danielhowlett2002@gmail.com directly
              </a>

              {/* reCAPTCHA Notice */}
              <div className="text-sm text-gray-300 text-center">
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
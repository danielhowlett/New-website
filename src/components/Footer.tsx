import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0a0715] py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <div className="text-gray-400 text-sm transition-colors duration-300">
            © {currentYear} Pixel Lift. All rights reserved.
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-x-4 md:gap-x-6">
            <Link
              to="/"
              className="text-gray-400 hover:text-gray-100 transition-all duration-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0715] rounded-md px-2 py-1"
            >
              Home
            </Link>
            <Link
              to="/pricing"
              className="text-gray-400 hover:text-gray-100 transition-all duration-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0715] rounded-md px-2 py-1"
            >
              Pricing
            </Link>
            <Link
              to="/portfolio"
              className="text-gray-400 hover:text-gray-100 transition-all duration-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0715] rounded-md px-2 py-1"
            >
              Portfolio
            </Link>
            <Link
              to="/features"
              className="text-gray-400 hover:text-gray-100 transition-all duration-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0715] rounded-md px-2 py-1"
            >
              Features
            </Link>
            <Link
              to="/faq"
              className="text-gray-400 hover:text-gray-100 transition-all duration-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0715] rounded-md px-2 py-1"
            >
              FAQ
            </Link>
            <Link
              to="/compare"
              className="text-gray-400 hover:text-gray-100 transition-all duration-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0715] rounded-md px-2 py-1"
            >
              Compare
            </Link>
            <Link
              to="/contact"
              className="text-gray-400 hover:text-gray-100 transition-all duration-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0715] rounded-md px-2 py-1"
            >
              Contact
            </Link>
            <Link
              to="/terms"
              className="text-gray-400 hover:text-gray-100 transition-all duration-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0715] rounded-md px-2 py-1"
            >
              Terms
            </Link>
            <Link
              to="/privacy"
              className="text-gray-400 hover:text-gray-100 transition-all duration-300 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0715] rounded-md px-2 py-1"
            >
              Privacy
            </Link>
          </nav>

          {/* Tech Stack */}
          <div className="text-gray-500 text-xs transition-colors duration-300 hover:text-gray-400">
            Built with React + Vite
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

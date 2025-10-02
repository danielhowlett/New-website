import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-neutral-900/50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Copyright */}
          <div className="text-neutral-400 text-sm">
            © {currentYear} Pixel Lift. All rights reserved.
          </div>

          {/* Quick Links */}
          <nav className="flex space-x-6">
            <Link
              to="/"
              className="text-neutral-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-0 rounded-md px-2 py-1 text-sm"
            >
              Home
            </Link>
            <Link
              to="/pricing"
              className="text-neutral-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-0 rounded-md px-2 py-1 text-sm"
            >
              Pricing
            </Link>
            <Link
              to="/contact"
              className="text-neutral-400 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-0 rounded-md px-2 py-1 text-sm"
            >
              Contact
            </Link>
          </nav>

          {/* Small Print */}
          <div className="text-neutral-500 text-xs">
            Built with React + Vite
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

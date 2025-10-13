import React from "react";
import { Link } from "react-router-dom";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#0a0715] py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <div className="text-gray-400 text-sm">
            © {currentYear} Pixel Lift. All rights reserved.
          </div>

          {/* Navigation */}
          <nav className="flex space-x-6">
            <Link
              to="/"
              className="text-gray-400 hover:text-gray-100 transition-all duration-300 text-sm hover:drop-shadow-sm hover:shadow-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0715] rounded-md px-2 py-1"
            >
              Home
            </Link>
            <Link
              to="/pricing"
              className="text-gray-400 hover:text-gray-100 transition-all duration-300 text-sm hover:drop-shadow-sm hover:shadow-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0715] rounded-md px-2 py-1"
            >
              Pricing
            </Link>
            <Link
              to="/contact"
              className="text-gray-400 hover:text-gray-100 transition-all duration-300 text-sm hover:drop-shadow-sm hover:shadow-white/20 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:ring-offset-2 focus:ring-offset-[#0a0715] rounded-md px-2 py-1"
            >
              Contact
            </Link>
          </nav>

          {/* Tech Stack */}
          <div className="text-gray-500 text-xs">
            Built with React + Vite
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

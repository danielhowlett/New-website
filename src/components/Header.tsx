import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 rounded-full px-6 py-3 flex items-center justify-between w-[90%] max-w-5xl glass">
      {/* Brand */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <Link 
          to="/" 
          className="flex items-center gap-3 text-lg font-bold text-white hover:text-purple-400 transition-colors focus:outline-none rounded-md px-2 py-1"
          onClick={handleMobileMenuClose}
        >
          <img 
            src="/pixel-lift-logo.png" 
            alt="Pixel Lift Logo" 
            className="w-8 h-8 rounded-lg"
          />
          <span>Pixel Lift</span>
        </Link>
      </motion.div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex items-center gap-x-3">
        <NavLink
          to="/"
          className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
        >
          Home
        </NavLink>
        <NavLink
          to="/pricing"
          className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
        >
          Pricing
        </NavLink>
        <NavLink
          to="/portfolio"
          className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
        >
          Portfolio
        </NavLink>
        <NavLink
          to="/features"
          className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
        >
          Features
        </NavLink>
        <NavLink
          to="/faq"
          className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
        >
          FAQ
        </NavLink>
        <NavLink
          to="/compare"
          className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
        >
          Compare
        </NavLink>
        <NavLink
          to="/contact"
          className="px-4 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
        >
          Contact
        </NavLink>
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={handleMobileMenuToggle}
        className="lg:hidden text-white focus:outline-none rounded-md p-2"
        aria-label="Toggle mobile menu"
        aria-expanded={isMobileMenuOpen}
      >
        {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* Mobile Menu Panel */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.2 }}
          className="lg:hidden absolute top-16 left-0 w-full bg-neutral-900/90 backdrop-blur-lg border-b border-white/10 py-4 rounded-lg"
        >
          <nav className="flex flex-col items-center space-y-3">
            <NavLink
              to="/"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
              onClick={handleMobileMenuClose}
            >
              Home
            </NavLink>
            <NavLink
              to="/pricing"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
              onClick={handleMobileMenuClose}
            >
              Pricing
            </NavLink>
            <NavLink
              to="/portfolio"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
              onClick={handleMobileMenuClose}
            >
              Portfolio
            </NavLink>
            <NavLink
              to="/features"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
              onClick={handleMobileMenuClose}
            >
              Features
            </NavLink>
            <NavLink
              to="/faq"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
              onClick={handleMobileMenuClose}
            >
              FAQ
            </NavLink>
            <NavLink
              to="/compare"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
              onClick={handleMobileMenuClose}
            >
              Compare
            </NavLink>
            <NavLink
              to="/contact"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium shadow-md hover:scale-105 hover:shadow-purple-500/50 hover:shadow-2xl transition-all duration-300 focus:outline-none"
              onClick={handleMobileMenuClose}
            >
              Contact
            </NavLink>
          </nav>
        </motion.div>
      )}
    </header>
  );
};

export default Header;

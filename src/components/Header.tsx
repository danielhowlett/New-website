import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "./Button";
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
    <header className="sticky top-0 z-50 w-full glass">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Brand */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 200 }}
          >
            <Link 
              to="/" 
              className="text-xl font-bold text-white hover:text-blue-400 transition-colors focus-ring rounded-md px-2 py-1"
              onClick={handleMobileMenuClose}
            >
              Pixel Lift
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `text-neutral-300 hover:text-white transition-colors focus-ring rounded-md px-3 py-2 ${
                  isActive ? "text-white font-medium" : ""
                }`
              }
            >
              Home
            </NavLink>
            <NavLink
              to="/pricing"
              className={({ isActive }) =>
                `text-neutral-300 hover:text-white transition-colors focus-ring rounded-md px-3 py-2 ${
                  isActive ? "text-white font-medium" : ""
                }`
              }
            >
              Pricing
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `text-neutral-300 hover:text-white transition-colors focus-ring rounded-md px-3 py-2 ${
                  isActive ? "text-white font-medium" : ""
                }`
              }
            >
              Contact
            </NavLink>
            <Button asChild size="md" variant="primary">
              <Link to="/contact">Get a Quote</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={handleMobileMenuToggle}
            className="md:hidden p-2 text-neutral-300 hover:text-white transition-colors focus-ring rounded-md"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle mobile menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-white/10 py-4">
            <nav className="flex flex-col space-y-2">
              <NavLink
                to="/"
                className="text-neutral-300 hover:text-white transition-colors focus-ring rounded-md px-3 py-2"
                onClick={handleMobileMenuClose}
              >
                Home
              </NavLink>
              <NavLink
                to="/pricing"
                className="text-neutral-300 hover:text-white transition-colors focus-ring rounded-md px-3 py-2"
                onClick={handleMobileMenuClose}
              >
                Pricing
              </NavLink>
              <NavLink
                to="/contact"
                className="text-neutral-300 hover:text-white transition-colors focus-ring rounded-md px-3 py-2"
                onClick={handleMobileMenuClose}
              >
                Contact
              </NavLink>
              <div className="mt-4">
                <Button asChild size="md" variant="primary" className="w-full">
                  <Link to="/contact" onClick={handleMobileMenuClose}>Get a Quote</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

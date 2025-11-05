import React, { useEffect, useRef, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreDropdownOpen, setMoreDropdownOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
        setMoreDropdownOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMoreDropdownOpen(false);
  }, [location.pathname]);

  const topLinks = [
    { to: "/", label: "Home" },
    { to: "/pricing", label: "Pricing" },
    { to: "/portfolio", label: "Portfolio" },
  ];

  const moreLinks = [
    { to: "/features", label: "Features" },
    { to: "/faq", label: "FAQ" },
    { to: "/compare", label: "Compare" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-[#0b0b15]/70 backdrop-blur supports-[backdrop-filter]:bg-[#0b0b15]/50 border-b border-white/5">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        {/* Logo */}
        <NavLink to="/" className="flex items-center gap-2 group">
          <img 
            src="/pixel-lift-logo.png" 
            alt="Pixel Lift" 
            className="h-6 w-6 rounded-md group-hover:opacity-90 transition-opacity" 
          />
          <span className="text-white font-semibold tracking-tight group-hover:text-white/90 transition-colors">
            Pixel Lift
          </span>
        </NavLink>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {topLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `nav-link ${isActive ? "data-active" : ""}`
              }
            >
              {link.label}
            </NavLink>
          ))}

          {/* Contact CTA */}
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `nav-cta ${isActive ? "ring-1 ring-white/20" : ""}`
            }
          >
            Contact
          </NavLink>

          {/* More Dropdown */}
          <div className="relative" ref={moreRef}>
            <button
              onClick={() => setMoreDropdownOpen((v) => !v)}
              aria-expanded={moreDropdownOpen}
              aria-controls="more-menu"
              className="nav-link inline-flex items-center gap-1"
            >
              More
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${moreDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
            {moreDropdownOpen && (
              <div
                id="more-menu"
                role="menu"
                className="absolute right-0 mt-2 w-44 rounded-md border border-white/10 bg-[#0b0b15] shadow-lg p-1"
              >
                {moreLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className="block px-3 py-2 text-sm text-white/80 hover:text-white hover:bg-white/5 rounded transition-colors"
                  >
                    {link.label}
                  </NavLink>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-md border border-white/10 text-white/80 hover:text-white hover:border-white/20 transition-colors"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((v) => !v)}
        >
          {mobileMenuOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0b0b15]/95 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 py-3 space-y-1">
            {topLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `block px-3 py-2 rounded-md text-white/80 hover:text-white hover:bg-white/5 transition-colors ${
                    isActive ? "text-white font-medium bg-white/5" : ""
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `block px-3 py-2 rounded-md transition-colors ${
                  isActive
                    ? "bg-white text-[#0b0b15] font-medium"
                    : "bg-white/10 text-white hover:bg-white/15"
                }`
              }
            >
              Contact
            </NavLink>
            <div className="pt-2 border-t border-white/10 space-y-1">
              {moreLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `block px-3 py-2 rounded-md text-white/70 hover:text-white hover:bg-white/5 transition-colors ${
                      isActive ? "text-white font-medium bg-white/5" : ""
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;

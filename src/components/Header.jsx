import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calendar, ChevronDown } from 'lucide-react';
import { treatmentsData } from '../data/treatments';

const Logo = () => (
  <Link to="/" className="flex items-center gap-2 group">
    <div className="relative w-9 h-9 flex items-center justify-center">
      {/* Overlapping kidney-bean/infinity shape in blue */}
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full text-brand-blue group-hover:scale-105 transition-transform duration-300">
        <path
          d="M24 12C16 12 12 18 12 28C12 38 18 48 26 48C30 48 32 44 32 38C32 32 28 28 26 24C24 20 24 16 28 16C30 16 31 18 32 20"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-95"
        />
        <path
          d="M40 12C48 12 52 18 52 28C52 38 46 48 38 48C34 48 32 44 32 38C32 32 36 28 38 24C40 20 40 16 36 16C34 16 33 18 32 20"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="opacity-80"
        />
      </svg>
    </div>
    <div className="flex flex-col">
      <span className="font-bold text-brand-navy leading-none tracking-tight text-xl font-sans">UROVITA</span>
      <span className="text-[7.5px] font-extrabold text-brand-blue tracking-[0.14em] uppercase leading-none mt-1">
        Advanced Urology Care
      </span>
    </div>
  </Link>
);

export default function Header({ onBookAppointment }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on path changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Treatments', path: '/treatments', isDropdown: true },
    { name: 'Facilities', path: '/facilities' },
    { name: 'Patient Care', path: '/patient-care' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-brand-border py-3'
            : 'bg-white py-4 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Logo />

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => {
                if (link.isDropdown) {
                  return (
                    <div
                      key={link.name}
                      className="relative"
                      onMouseEnter={() => setIsDropdownOpen(true)}
                      onMouseLeave={() => setIsDropdownOpen(false)}
                    >
                      <button
                        className={`flex items-center gap-1 font-semibold text-sm transition-colors duration-200 py-2 ${
                          isActive(link.path)
                            ? 'text-brand-blue'
                            : 'text-brand-navy hover:text-brand-blue'
                        }`}
                      >
                        {link.name}
                        <ChevronDown className="w-4 h-4" />
                      </button>

                      {/* Dropdown Menu */}
                      {isDropdownOpen && (
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-80 bg-white rounded-2xl shadow-xl border border-brand-border py-3 z-50 grid grid-cols-1 overflow-hidden transition-all duration-300">
                          <div className="px-4 py-2 border-b border-brand-border">
                            <span className="text-[10px] uppercase font-bold text-brand-blue tracking-wider">
                              Our Specialties
                            </span>
                          </div>
                          {treatmentsData.map((t) => (
                            <Link
                              key={t.slug}
                              to={`/treatments/${t.slug}`}
                              className="px-5 py-2.5 hover:bg-brand-skyTint/50 text-brand-navy hover:text-brand-blue text-xs font-medium transition-colors flex items-center justify-between"
                            >
                              <span>{t.title}</span>
                              <span className="text-brand-blue/30 group-hover:text-brand-blue font-bold">&rarr;</span>
                            </Link>
                          ))}
                          <div className="bg-brand-skyTint/30 px-5 py-2.5 border-t border-brand-border">
                            <Link
                              to="/treatments"
                              className="text-xs font-semibold text-brand-blue hover:text-brand-blueDark flex items-center gap-1"
                            >
                              View All Treatments &rarr;
                            </Link>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`font-semibold text-sm transition-colors duration-200 ${
                      isActive(link.path)
                        ? 'text-brand-blue'
                        : 'text-brand-navy hover:text-brand-blue'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Book Appointment CTA */}
            <div className="hidden lg:block">
              <button
                onClick={() => onBookAppointment()}
                className="bg-brand-blue hover:bg-brand-blueDark text-white px-6 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 flex items-center gap-2 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </button>
            </div>

            {/* Mobile Hamburger Menu Trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-brand-navy p-2 hover:bg-brand-skyTint/50 rounded-full transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Spacer to prevent content cut-off */}
      <div className="h-[73px] lg:h-[80px]" />

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-brand-navy/30 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer Panel */}
          <div className="fixed top-0 right-0 bottom-0 w-80 bg-white shadow-2xl z-50 flex flex-col border-l border-brand-border">
            <div className="p-4 flex items-center justify-between border-b border-brand-border">
              <Logo />
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-brand-navy p-2 hover:bg-brand-skyTint/50 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-6 space-y-4">
              {navLinks.map((link) => {
                if (link.isDropdown) {
                  return (
                    <div key={link.name} className="space-y-2">
                      <span className="text-xs uppercase font-bold text-brand-blue tracking-wider block">
                        {link.name}
                      </span>
                      <div className="pl-3 border-l border-brand-border space-y-2">
                        {treatmentsData.map((t) => (
                          <Link
                            key={t.slug}
                            to={`/treatments/${t.slug}`}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={`block py-1 text-sm font-medium transition-colors ${
                              location.pathname === `/treatments/${t.slug}`
                                ? 'text-brand-blue'
                                : 'text-brand-navy/80 hover:text-brand-blue'
                            }`}
                          >
                            {t.title}
                          </Link>
                        ))}
                        <Link
                          to="/treatments"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block py-1 text-sm font-bold text-brand-blue"
                        >
                          View All &rarr;
                        </Link>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block py-2 text-base font-semibold transition-colors ${
                      isActive(link.path)
                        ? 'text-brand-blue'
                        : 'text-brand-navy hover:text-brand-blue'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            {/* Sticky Book Appointment button at the bottom of the drawer */}
            <div className="p-6 border-t border-brand-border bg-brand-skyTint/20">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onBookAppointment();
                }}
                className="w-full bg-brand-blue hover:bg-brand-blueDark text-white py-3 rounded-full font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-md"
              >
                <Calendar className="w-4 h-4" />
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

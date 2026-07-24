import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';
import { treatmentsData } from '../data/treatments';

const FooterLogo = () => (
  <div className="flex items-center gap-2 mb-4">
    <div className="relative w-8 h-8 flex items-center justify-center bg-white rounded-lg p-0.5">
      <svg viewBox="0 0 64 64" fill="none" className="w-full h-full text-brand-blue">
        <path
          d="M24 12C16 12 12 18 12 28C12 38 18 48 26 48C30 48 32 44 32 38C32 32 28 28 26 24C24 20 24 16 28 16C30 16 31 18 32 20"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M40 12C48 12 52 18 52 28C52 38 46 48 38 48C34 48 32 44 32 38C32 32 36 28 38 24C40 20 40 16 36 16C34 16 33 18 32 20"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
    <div className="flex flex-col">
      <span className="font-bold text-white leading-none tracking-tight text-lg">UROVITA</span>
      <span className="text-[7px] font-extrabold text-brand-skyTint tracking-[0.14em] uppercase leading-none mt-1">
        Advanced Urology Care
      </span>
    </div>
  </div>
);

export default function Footer({ onBookAppointment }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-gray-400 pt-16 pb-8 border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6 mb-12">
          {/* Column 1: Info & Socials */}
          <div className="lg:col-span-1">
            <FooterLogo />
            <p className="text-xs text-gray-400 leading-relaxed mb-6 font-medium">
              Urovita Hospital is Jamshedpur's premier dedicated urology care center, offering advanced diagnostics, laser surgeries, and ethical urological treatments.
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-brand-blue hover:text-white flex items-center justify-center text-gray-300 transition-all duration-300"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-brand-blue hover:text-white flex items-center justify-center text-gray-300 transition-all duration-300"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-brand-blue hover:text-white flex items-center justify-center text-gray-300 transition-all duration-300"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                </svg>
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-brand-blue hover:text-white flex items-center justify-center text-gray-300 transition-all duration-300"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-5 border-l-2 border-brand-blue pl-3">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/treatments" className="hover:text-white transition-colors">
                  Treatments
                </Link>
              </li>
              <li>
                <Link to="/facilities" className="hover:text-white transition-colors">
                  Facilities
                </Link>
              </li>
              <li>
                <Link to="/patient-care" className="hover:text-white transition-colors">
                  Patient Care
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors">
                  Hospital Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Treatments */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-5 border-l-2 border-brand-blue pl-3">
              Our Treatments
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              {treatmentsData.map((t) => (
                <li key={t.slug}>
                  <Link to={`/treatments/${t.slug}`} className="hover:text-white transition-colors">
                    {t.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Patient Care */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-5 border-l-2 border-brand-blue pl-3">
              Patient Care
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <button onClick={onBookAppointment} className="hover:text-white transition-colors text-left">
                  Book Appointment
                </button>
              </li>
              <li>
                <Link to="/patient-care" className="hover:text-white transition-colors">
                  Health Packages
                </Link>
              </li>
              <li>
                <Link to="/patient-care#insurance" className="hover:text-white transition-colors">
                  Insurance Partners
                </Link>
              </li>
              <li>
                <Link to="/patient-care#guidelines" className="hover:text-white transition-colors">
                  Patient Guidelines
                </Link>
              </li>
              <li>
                <Link to="/patient-care#faqs" className="hover:text-white transition-colors">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/facilities#emergency" className="hover:text-white transition-colors text-brand-blue">
                  24x7 Emergency Care
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: Contact Us & Map */}
          <div>
            <h3 className="text-white text-xs font-bold uppercase tracking-widest mb-5 border-l-2 border-brand-blue pl-3">
              Contact Us
            </h3>
            <ul className="space-y-3 text-xs mb-4">
              <li className="flex items-start gap-2.5 leading-relaxed font-medium">
                <MapPin className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                <span>
                  Urovita Hospital,<br />
                  New No. 23, Old No. 11,<br />
                  Near Dhatkidih Market, Sakchi,<br />
                  Jamshedpur, Jharkhand — 831001
                </span>
              </li>
              <li className="flex items-center gap-2.5 font-medium">
                <Phone className="w-4 h-4 text-brand-blue shrink-0" />
                <a href="tel:+919876543210" className="hover:text-white transition-colors">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex items-center gap-2.5 font-medium">
                <Mail className="w-4 h-4 text-brand-blue shrink-0" />
                <a href="mailto:info@urovita.in" className="hover:text-white transition-colors">
                  info@urovita.in
                </a>
              </li>
              <li className="flex items-center gap-2.5 font-medium">
                <Globe className="w-4 h-4 text-brand-blue shrink-0" />
                <a href="https://www.urovita.in" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">
                  www.urovita.in
                </a>
              </li>
            </ul>

            {/* Embedded maps thumbnail block */}
            <a
              href="https://maps.google.com/?q=Urovita+Hospital+Sakchi+Jamshedpur"
              target="_blank"
              rel="noreferrer"
              className="block relative rounded-xl overflow-hidden border border-white/10 group mt-4 h-24"
            >
              {/* Custom SVG mockup map of Sakchi, Jamshedpur */}
              <svg className="w-full h-full bg-[#E8ECEF]" viewBox="0 0 200 100">
                <rect width="200" height="100" fill="#E4E9EC" />
                {/* Rivers/Greens */}
                <path d="M 0,10 Q 50,40 100,20 T 200,30" fill="none" stroke="#A7D2A9" strokeWidth="12" className="opacity-40" />
                {/* Grid roads */}
                <line x1="20" y1="0" x2="20" y2="100" stroke="#FFFFFF" strokeWidth="3" />
                <line x1="80" y1="0" x2="80" y2="100" stroke="#FFFFFF" strokeWidth="4" />
                <line x1="140" y1="0" x2="140" y2="100" stroke="#FFFFFF" strokeWidth="3" />
                <line x1="0" y1="35" x2="200" y2="35" stroke="#FFFFFF" strokeWidth="4" />
                <line x1="0" y1="75" x2="200" y2="75" stroke="#FFFFFF" strokeWidth="3" />
                {/* Secondary roads */}
                <line x1="50" y1="0" x2="120" y2="100" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 2" />
                {/* Red pin in center */}
                <g transform="translate(80, 35)">
                  <circle cx="0" cy="0" r="16" fill="#1D5FD6" fillOpacity="0.15" className="animate-ping" />
                  <path d="M0 -12 C -6 -12, -10 -8, -10 -2 C -10 6, 0 16, 0 16 C 0 16, 10 6, 10 -2 C 10 -8, 6 -12, 0 -12 Z" fill="#EF4444" />
                  <circle cx="0" cy="-2" r="3.5" fill="#FFFFFF" />
                </g>
              </svg>
              <div className="absolute inset-0 bg-brand-navy/0 group-hover:bg-brand-navy/10 transition-colors duration-300 flex items-center justify-center">
                <span className="bg-brand-navy/80 text-white text-[9px] font-bold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5 text-red-500 fill-red-500" />
                  Open in Maps
                </span>
              </div>
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 mt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500 font-medium">
          <p className="mb-4 md:mb-0">
            &copy; {currentYear} Urovita Hospital. All Rights Reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/patient-care" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/patient-care" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

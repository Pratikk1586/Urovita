import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Globe } from 'lucide-react';
import { treatmentsData } from '../data/treatments';
import logo from "../assets/logo.png"
import mapImage from '../assets/map.png';


const FooterLogo = () => (
  <div className="flex items-center gap-2 mb-4">
    <div className="relative w-8 h-8 flex items-center justify-center bg-white rounded-lg p-0.5">
      <img src={logo} alt="Urovita Logo" className="w-full h-full object-contain" />
    </div>
    <div className="flex flex-col">
      <span className="font-bold text-white leading-none tracking-tight text-lg">UROVITA</span>
      <span className="text-[7px] font-extrabold text-brand-skyTint tracking-[0.14em] uppercase leading-none mt-1">
        Advanced Urology Care
      </span>
    </div>
  </div >
);

export default function Footer({ onBookAppointment }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy text-gray-400 pt-16 pb-8 border-t border-white/5 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-6 mb-7">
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
          </div>
        </div>
        <a
          href="https://maps.google.com/?q=Urovita+Hospital+Sakchi+Jamshedpur"
          target="_blank"
          rel="noreferrer"
          className="block relative rounded-xl overflow-hidden border border-white/10 group h-36">
          {/* Real map photo of Urovita Hospital, Sakchi, Jamshedpur */}
          <img
            src={mapImage}
            alt="Urovita Hospital Location Map"
            className="w-full h-full object-cover object-center filter brightness-90 group-hover:brightness-100 transition-all duration-300"
          />
          <div className="absolute inset-0 bg-brand-navy/10 group-hover:bg-brand-navy/0 transition-colors duration-300 flex items-center justify-center">
            <span className="bg-brand-navy/80 text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-1.5 shadow-lg backdrop-blur-sm">
              <MapPin className="w-3.5 h-3.5 text-red-500 fill-red-500" />
              Open in Google Maps
            </span>
          </div>
        </a>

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

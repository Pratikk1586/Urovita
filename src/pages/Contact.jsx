import React, { useState } from 'react';
import { MapPin, Phone, Mail, Globe, Send, CheckCircle2, User, Landmark } from 'lucide-react';
import { SectionEyebrow, Card, Button } from '../components/SharedUI';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      tempErrors.email = 'Email address is required';
    } else if (!emailPattern.test(formData.email)) {
      tempErrors.email = 'Enter a valid email address';
    }

    const phonePattern = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!phonePattern.test(formData.phone)) {
      tempErrors.phone = 'Enter valid 10-digit mobile number';
    }

    if (!formData.message.trim()) {
      tempErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      tempErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
      setErrors({});
    }, 1500);
  };

  return (
    <div className="bg-white">
      {/* 1. Header Hero */}
      <section className="bg-brand-skyTint/40 border-b border-brand-border py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <SectionEyebrow className="text-center">Get in Touch</SectionEyebrow>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight mb-4">
            Contact Urovita Hospital
          </h1>
          <p className="text-sm sm:text-base text-brand-textBody max-w-xl mx-auto leading-relaxed font-semibold">
            Have queries about treatments, bookings, or insurance? Send us a message or reach out using the contact details below.
          </p>
        </div>
      </section>

      {/* 2. Contact Details & Form */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left items-start">
          
          {/* Left Column: Details & Map */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy mb-6">
                Our Contact Information
              </h2>
              <div className="space-y-6">
                
                {/* Address */}
                <div className="flex items-start gap-4 p-4 bg-brand-skyTint/20 border border-brand-border rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-brand-skyTint flex items-center justify-center text-brand-blue shrink-0 border border-brand-border/40">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-brand-navy mb-1">Hospital Address</h3>
                    <p className="text-xs sm:text-sm text-brand-textBody leading-relaxed font-semibold">
                      Urovita Hospital,<br />
                      New No. 23, Old No. 11,<br />
                      Near Dhatkidih Market, Sakchi,<br />
                      Jamshedpur, Jharkhand — 831001
                    </p>
                  </div>
                </div>

                {/* Numbers */}
                <div className="flex items-start gap-4 p-4 bg-brand-skyTint/20 border border-brand-border rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-brand-skyTint flex items-center justify-center text-brand-blue shrink-0 border border-brand-border/40">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-brand-navy mb-1">Phone Call / WhatsApp</h3>
                    <p className="text-xs sm:text-sm text-brand-textBody leading-relaxed font-semibold">
                      Admission Inquiry: <a href="tel:+919876543210" className="text-brand-blue hover:underline">+91 98765 43210</a>
                      <br />
                      Emergency Hotline: <a href="tel:+919876543210" className="text-brand-blue hover:underline">+91 98765 43210</a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4 p-4 bg-brand-skyTint/20 border border-brand-border rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-brand-skyTint flex items-center justify-center text-brand-blue shrink-0 border border-brand-border/40">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-brand-navy mb-1">Electronic Support</h3>
                    <p className="text-xs sm:text-sm text-brand-textBody leading-relaxed font-semibold">
                      General Inquiry: <a href="mailto:info@urovita.in" className="text-brand-blue hover:underline">info@urovita.in</a>
                      <br />
                      Website Portal: <a href="https://www.urovita.in" target="_blank" rel="noreferrer" className="text-brand-blue hover:underline">www.urovita.in</a>
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Embedded maps thumbnail */}
            <div className="space-y-4">
              <h3 className="font-bold text-sm text-brand-navy">Location Map</h3>
              <a
                href="https://maps.google.com/?q=Urovita+Hospital+Sakchi+Jamshedpur"
                target="_blank"
                rel="noreferrer"
                className="block relative rounded-2xl overflow-hidden border border-brand-border shadow-sm group h-56"
              >
                <svg className="w-full h-full bg-[#E8ECEF]" viewBox="0 0 200 100">
                  <rect width="200" height="100" fill="#E4E9EC" />
                  <path d="M 0,10 Q 50,40 100,20 T 200,30" fill="none" stroke="#A7D2A9" strokeWidth="12" className="opacity-40" />
                  <line x1="20" y1="0" x2="20" y2="100" stroke="#FFFFFF" strokeWidth="3" />
                  <line x1="80" y1="0" x2="80" y2="100" stroke="#FFFFFF" strokeWidth="4" />
                  <line x1="140" y1="0" x2="140" y2="100" stroke="#FFFFFF" strokeWidth="3" />
                  <line x1="0" y1="35" x2="200" y2="35" stroke="#FFFFFF" strokeWidth="4" />
                  <line x1="0" y1="75" x2="200" y2="75" stroke="#FFFFFF" strokeWidth="3" />
                  <g transform="translate(80, 35)">
                    <circle cx="0" cy="0" r="16" fill="#1D5FD6" fillOpacity="0.15" className="animate-ping" />
                    <path d="M0 -12 C -6 -12, -10 -8, -10 -2 C -10 6, 0 16, 0 16 C 0 16, 10 6, 10 -2 C 10 -8, 6 -12, 0 -12 Z" fill="#EF4444" />
                    <circle cx="0" cy="-2" r="3.5" fill="#FFFFFF" />
                  </g>
                </svg>
                <div className="absolute inset-0 bg-brand-navy/0 group-hover:bg-brand-navy/10 transition-all duration-300 flex items-center justify-center">
                  <span className="bg-brand-navy text-white text-xs font-bold px-3 py-1.5 rounded-lg opacity-90 shadow-md flex items-center gap-1.5 transform group-hover:scale-102 transition-transform">
                    <MapPin className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-bounce" />
                    Open in Google Maps
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-brand-border p-6 sm:p-8 shadow-glass">
            <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy mb-2">
              Send Us a Message
            </h2>
            <p className="text-xs sm:text-sm text-brand-textBody mb-8 font-medium">
              Fill out this contact form, and our support team will respond to you within 24 hours.
            </p>

            {isSuccess ? (
              <div className="py-12 flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-5 shadow-inner">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <h3 className="font-extrabold text-xl text-brand-navy mb-2">Message Received!</h3>
                <p className="text-xs sm:text-sm text-brand-textBody max-w-sm font-semibold leading-relaxed mb-6">
                  Thank you for writing to us. Our administrative representative will review your message and contact you via email or phone shortly.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="text-xs text-brand-blue font-bold hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Name */}
                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 pl-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full bg-brand-skyTint/20 border ${
                      errors.name ? 'border-red-400 focus:ring-red-200' : 'border-brand-border focus:ring-brand-blue/20'
                    } focus:border-brand-blue rounded-xl py-3 px-4 text-xs sm:text-sm font-medium focus:outline-none focus:ring-4 transition-all text-brand-navy placeholder-brand-textBody/40`}
                  />
                  {errors.name && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 pl-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="yourname@email.com"
                      className={`w-full bg-brand-skyTint/20 border ${
                        errors.email ? 'border-red-400 focus:ring-red-200' : 'border-brand-border focus:ring-brand-blue/20'
                      } focus:border-brand-blue rounded-xl py-3 px-4 text-xs sm:text-sm font-medium focus:outline-none focus:ring-4 transition-all text-brand-navy placeholder-brand-textBody/40`}
                    />
                    {errors.email && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 pl-1">
                      Mobile Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      maxLength="10"
                      placeholder="10-digit number"
                      className={`w-full bg-brand-skyTint/20 border ${
                        errors.phone ? 'border-red-400 focus:ring-red-200' : 'border-brand-border focus:ring-brand-blue/20'
                      } focus:border-brand-blue rounded-xl py-3 px-4 text-xs sm:text-sm font-medium focus:outline-none focus:ring-4 transition-all text-brand-navy placeholder-brand-textBody/40`}
                    />
                    {errors.phone && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.phone}</p>}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 pl-1">
                    Your Message
                  </label>
                  <textarea
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your inquiry in detail (min 10 characters)..."
                    className={`w-full bg-brand-skyTint/20 border ${
                      errors.message ? 'border-red-400 focus:ring-red-200' : 'border-brand-border focus:ring-brand-blue/20'
                    } focus:border-brand-blue rounded-xl py-3 px-4 text-xs sm:text-sm font-medium focus:outline-none focus:ring-4 transition-all text-brand-navy placeholder-brand-textBody/40`}
                  />
                  {errors.message && <p className="text-xs text-red-500 mt-1 pl-1 font-semibold">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-blue hover:bg-brand-blueDark disabled:bg-brand-blue/50 text-white font-bold py-3.5 rounded-full text-xs sm:text-sm shadow-md transition-all duration-300 flex items-center justify-center gap-2 mt-4 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}

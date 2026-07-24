import React, { useState } from 'react';
import { X, Calendar, CheckCircle2, User, Phone, Briefcase } from 'lucide-react';
import { treatmentsData } from '../data/treatments';

export default function AppointmentModal({ isOpen, onClose, selectedTreatment = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    treatment: selectedTreatment,
    date: ''
  });

  const [errors, setErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Set minimum date to tomorrow
  const getMinDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Full name is required';
    
    const phonePattern = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!phonePattern.test(formData.phone)) {
      tempErrors.phone = 'Please enter a valid 10-digit mobile number';
    }

    if (!formData.treatment) tempErrors.treatment = 'Please select a treatment';

    if (!formData.date) {
      tempErrors.date = 'Appointment date is required';
    } else {
      const selected = new Date(formData.date);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (selected <= today) {
        tempErrors.date = 'Appointment must be scheduled for a future date';
      }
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
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', phone: '', treatment: '', date: '' });
      setErrors({});
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-brand-navy/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-brand-border overflow-hidden transform transition-all duration-300 z-10">
        
        {/* Header */}
        <div className="bg-brand-skyTint/40 px-6 py-5 border-b border-brand-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-lg text-brand-navy">Book Appointment</h3>
              <p className="text-xs text-brand-textBody">Request your consultation slot</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-brand-navy/70 hover:text-brand-navy hover:bg-brand-skyTint/60 p-2 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {isSuccess ? (
            <div className="py-8 flex flex-col items-center justify-center text-center animate-fade-in">
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-4 shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h4 className="font-bold text-xl text-brand-navy mb-2">Appointment Request Submitted!</h4>
              <p className="text-sm text-brand-textBody max-w-sm mb-6 leading-relaxed">
                Thank you for choosing Urovita. Our representative will contact you on your registered phone number within 2 hours to confirm your time slot.
              </p>
              <button
                onClick={() => {
                  setIsSuccess(false);
                  onClose();
                }}
                className="bg-brand-blue hover:bg-brand-blueDark text-white px-8 py-2.5 rounded-full font-bold text-sm transition-colors duration-300"
              >
                Close Window
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 pl-1">
                  Full Name
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-textBody/60">
                    <User className="w-4.5 h-4.5" />
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full bg-brand-skyTint/20 border ${
                      errors.name ? 'border-red-400 focus:ring-red-200' : 'border-brand-border focus:ring-brand-blue/20'
                    } focus:border-brand-blue rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:outline-none focus:ring-4 transition-all text-brand-navy placeholder-brand-textBody/50`}
                  />
                </div>
                {errors.name && <p className="text-xs text-red-500 mt-1 pl-1 font-medium">{errors.name}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 pl-1">
                  Phone Number
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-textBody/60">
                    <Phone className="w-4.5 h-4.5" />
                  </span>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    maxLength="10"
                    placeholder="10-digit mobile number"
                    className={`w-full bg-brand-skyTint/20 border ${
                      errors.phone ? 'border-red-400 focus:ring-red-200' : 'border-brand-border focus:ring-brand-blue/20'
                    } focus:border-brand-blue rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:outline-none focus:ring-4 transition-all text-brand-navy placeholder-brand-textBody/50`}
                  />
                </div>
                {errors.phone && <p className="text-xs text-red-500 mt-1 pl-1 font-medium">{errors.phone}</p>}
              </div>

              {/* Treatment selection */}
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 pl-1">
                  Select Treatment
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-textBody/60">
                    <Briefcase className="w-4.5 h-4.5" />
                  </span>
                  <select
                    name="treatment"
                    value={formData.treatment}
                    onChange={handleChange}
                    className={`w-full bg-brand-skyTint/20 border ${
                      errors.treatment ? 'border-red-400 focus:ring-red-200' : 'border-brand-border focus:ring-brand-blue/20'
                    } focus:border-brand-blue rounded-xl py-3 pl-11 pr-4 text-sm font-medium focus:outline-none focus:ring-4 transition-all text-brand-navy appearance-none`}
                  >
                    <option value="" disabled className="text-brand-textBody/30">Select Urology Treatment</option>
                    {treatmentsData.map((t) => (
                      <option key={t.slug} value={t.slug}>{t.title}</option>
                    ))}
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-brand-textBody/60">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
                {errors.treatment && <p className="text-xs text-red-500 mt-1 pl-1 font-medium">{errors.treatment}</p>}
              </div>

              {/* Date picker */}
              <div>
                <label className="block text-xs font-bold text-brand-navy uppercase tracking-wider mb-1.5 pl-1">
                  Select Appointment Date
                </label>
                <div className="relative">
                  <input
                    type="date"
                    name="date"
                    min={getMinDate()}
                    value={formData.date}
                    onChange={handleChange}
                    className={`w-full bg-brand-skyTint/20 border ${
                      errors.date ? 'border-red-400 focus:ring-red-200' : 'border-brand-border focus:ring-brand-blue/20'
                    } focus:border-brand-blue rounded-xl py-3 px-4 text-sm font-medium focus:outline-none focus:ring-4 transition-all text-brand-navy`}
                  />
                </div>
                {errors.date && <p className="text-xs text-red-500 mt-1 pl-1 font-medium">{errors.date}</p>}
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-brand-blue hover:bg-brand-blueDark disabled:bg-brand-blue/50 text-white font-bold py-3.5 rounded-full text-sm shadow-md transition-all duration-300 flex items-center justify-center gap-2 mt-6 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    Processing Request...
                  </>
                ) : (
                  <>
                    <Calendar className="w-4.5 h-4.5" />
                    Confirm & Book Appointment
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

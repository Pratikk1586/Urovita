import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  Zap,
  Shield,
  Activity,
  Award,
  CheckCircle2,
  Phone,
  ArrowRight,
  Star,
  Plus,
  Minus,
  MessageSquare,
  Image as ImageIcon,
  Heart,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Clock,
  ThumbsUp,
  FileText,
  UserCheck
} from 'lucide-react';
import { SectionEyebrow, Button, Card, IconBadge } from '../components/SharedUI';
import { treatmentsData } from '../data/treatments';
import KidneyScene from "../components/KidneyScene";


// Helper for scroll reveal animation trigger
const useScrollReveal = () => {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal');
    const handleScroll = () => {
      revealElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 50) {
          el.classList.add('active');
        }
      });
    };
    window.addEventListener('scroll', handleScroll);
    // Trigger initially
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
};

export default function Home({ onBookAppointment, onSelectTreatment }) {
  useScrollReveal();

  // Testimonials Carousel Logic
  const testimonials = [
    {
      id: 1,
      quote: "Excellent treatment and care by the doctors and staff. Highly recommend Urovita Hospital for any urological problem. The laser kidney stone treatment was completely painless.",
      author: "Rajesh Kumar",
      type: "Kidney Stone Treatment",
      stars: 5
    },
    {
      id: 2,
      quote: "My father underwent HoLEP surgery for prostate enlargement here. The recovery was incredibly fast, and he was home the next day. The doctors are highly professional and ethical.",
      author: "Sanjay Sharma",
      type: "Prostate Care (HoLEP)",
      stars: 5
    },
    {
      id: 3,
      quote: "The best urology hospital in Jamshedpur. Transparent pricing, state of the art equipment, and very caring nursing staff. Strongly recommended.",
      author: "Amit Sen",
      type: "General Urology Care",
      stars: 5
    }
  ];

  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const testimonialTimer = useRef(null);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    testimonialTimer.current = setInterval(nextTestimonial, 5000);
    return () => {
      if (testimonialTimer.current) clearInterval(testimonialTimer.current);
    };
  }, []);

  const handleTestimonialMouseEnter = () => {
    if (testimonialTimer.current) clearInterval(testimonialTimer.current);
  };

  const handleTestimonialMouseLeave = () => {
    testimonialTimer.current = setInterval(nextTestimonial, 5000);
  };

  // FAQ Accordion Logic
  const faqs = [
    {
      id: 'faq-1',
      question: "What are the common symptoms of kidney stones?",
      answer: "Common symptoms include sudden, severe pain in your back or side, pain radiating to your lower abdomen and groin, painful urination, pink/red/brown urine, nausea, and vomiting."
    },
    {
      id: 'faq-2',
      question: "Is robotic or laser surgery safe for urology procedures?",
      answer: "Yes, advanced laser surgeries like HoLEP and RIRS are extremely safe. They are minimally invasive, meaning zero or tiny keyhole cuts, less bleeding, reduced pain, and much faster hospital discharge."
    },
    {
      id: 'faq-3',
      question: "How long is the recovery time after urological laser surgery?",
      answer: "For most laser and endourological procedures (like kidney stones or prostate enucleation), patients are discharged within 24 hours and can resume light daily activities within 2-3 days."
    },
    {
      id: 'faq-4',
      question: "Do you provide 24x7 emergency urology care?",
      answer: "Yes, Urovita Hospital provides round-the-clock (24x7) emergency care, ICU access, and emergency diagnostics for acute urological conditions like severe kidney stone colic or urinary retention."
    }
  ];

  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  // Inline Form Logic
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    treatment: '',
    date: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [formSuccess, setFormSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';

    const phonePattern = /^[6-9]\d{9}$/;
    if (!formData.phone.trim()) {
      tempErrors.phone = 'Phone number is required';
    } else if (!phonePattern.test(formData.phone)) {
      tempErrors.phone = 'Enter valid 10-digit number';
    }

    if (!formData.treatment) tempErrors.treatment = 'Select treatment';

    if (!formData.date) {
      tempErrors.date = 'Date is required';
    } else {
      const selected = new Date(formData.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selected <= today) {
        tempErrors.date = 'Must select a future date';
      }
    }

    setFormErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: '' });
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setFormSuccess(true);
      setFormData({ name: '', phone: '', treatment: '', date: '' });
      setFormErrors({});
    }, 1500);
  };

  return (
    <div className="overflow-hidden">
      {/* 3.1 HERO SECTION */}
      <section className="relative bg-gradient-to-b from-brand-skyTint via-brand-skyTint/60 to-white pt-12 pb-24 lg:pt-16 lg:pb-32 overflow-hidden px-4 sm:px-6 lg:px-8">
        {/* Soft decorative background circles */}
        <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-brand-blue/5 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] rounded-full bg-brand-blue/5 blur-3xl" />

        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Column: Heading and Description */}
            <div className="lg:col-span-5 text-left z-10">
              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-brand-navy leading-[1.08] tracking-tight mb-6">
                Advanced Care.
                <br />
                Better Urology.
                <br />
                <span className="text-brand-blue">Better Life.</span>
              </h1>

              <p className="text-base sm:text-lg text-brand-textBody leading-relaxed mb-8 max-w-lg">
                Urovita is a dedicated urology hospital in Jamshedpur providing advanced, ethical, and compassionate care for all urological conditions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Button
                  variant="filled"
                  onClick={() => onBookAppointment()}
                  className="px-8 py-3.5 group flex items-center gap-2 justify-center"
                >
                  Book Appointment
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>

                <Link to="/treatments">
                  <Button
                    variant="outline"
                    className="w-full px-8 py-3.5 flex items-center gap-2 justify-center"
                  >
                    Explore Treatments
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>

              {/* Patient Count */}
              <div className="flex items-center gap-4 border-t border-brand-border pt-6 max-w-sm">
                <div className="flex -space-x-3.5">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face"
                    alt="Patient avatar"
                    className="w-9 h-9 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face"
                    alt="Patient avatar"
                    className="w-9 h-9 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&h=100&fit=crop&crop=face"
                    alt="Patient avatar"
                    className="w-9 h-9 rounded-full border-2 border-white object-cover"
                  />
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                    alt="Patient avatar"
                    className="w-9 h-9 rounded-full border-2 border-white object-cover"
                  />
                </div>
                <div>
                  <div className="font-extrabold text-brand-navy text-lg leading-none">20,000+</div>
                  <div className="text-xs text-brand-textBody font-semibold mt-0.5">Happy Patients</div>
                </div>
              </div>
            </div>

            {/* Middle Column: Glowing Sphere & Human Urinary System */}
            <div className="lg:col-span-4 flex justify-center items-center relative py-12 lg:py-0">
              {/* Spherical glowing background */}
              <div className="relative w-80 h-80 sm:w-96 sm:h-96 flex items-center justify-center">
                {/* Light reflection outer ring */}
                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand-skyTint to-white/40 border border-white/50 shadow-[0_8px_32px_rgba(29,95,214,0.1)] backdrop-blur-[6px] animate-pulse-slow" />
                {/* Inner radial gradient sphere */}
                <div className="absolute inset-5 rounded-full bg-gradient-to-br from-brand-blue/15 to-brand-blueDark/5 blur-sm" />

                {/* Stylized Human Urinary System SVG */}
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-56 h-56 sm:w-64 sm:h-64 z-10 drop-shadow-[0_10px_20px_rgba(220,38,38,0.15)]">
                  <defs>
                    <linearGradient id="kidneyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EF4444" />
                      <stop offset="100%" stopColor="#991B1B" />
                    </linearGradient>
                    <linearGradient id="plinthGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.8" />
                    </linearGradient>
                    <linearGradient id="ureterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.5" />
                      <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.2" />
                    </linearGradient>
                  </defs>

                  {/* Translucent Base Plinth with reflection */}
                  <ellipse cx="50" cy="88" rx="28" ry="6" fill="url(#plinthGrad)" />
                  <ellipse cx="50" cy="85" rx="24" ry="4" fill="#60A5FA" fillOpacity="0.6" />
                  <ellipse cx="50" cy="85" rx="16" ry="2.5" fill="#FFFFFF" fillOpacity="0.7" />

                  {/* Vertically rising light beam from pedestal */}
                  <path d="M 38 85 L 44 45 L 56 45 L 62 85 Z" fill="url(#ureterGrad)" className="opacity-20" />

                  {/* Left Kidney */}
                  <path
                    d="M 32 25 C 28 25, 25 29, 25 35 C 25 41, 28 45, 32 45 C 34 45, 36 43, 37 41 C 38 38, 38 32, 37 29 C 36 27, 34 25, 32 25 Z"
                    fill="url(#kidneyGrad)"
                    className="opacity-95"
                  />
                  {/* Left Kidney details (cortex line) */}
                  <path d="M 28 32 C 27 34, 27 37, 29 39" stroke="#FCA5A5" strokeWidth="1.5" strokeLinecap="round" className="opacity-70" />

                  {/* Right Kidney */}
                  <path
                    d="M 68 25 C 72 25, 75 29, 75 35 C 75 41, 72 45, 68 45 C 66 45, 64 43, 63 41 C 62 38, 62 32, 63 29 C 64 27, 66 25, 68 25 Z"
                    fill="url(#kidneyGrad)"
                    className="opacity-95"
                  />
                  {/* Right Kidney details */}
                  <path d="M 72 32 C 73 34, 73 37, 71 39" stroke="#FCA5A5" strokeWidth="1.5" strokeLinecap="round" className="opacity-70" />

                  {/* Left Ureter */}
                  <path
                    d="M 36 38 Q 42 55, 48 70"
                    stroke="#EF4444"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="opacity-70"
                  />

                  {/* Right Ureter */}
                  <path
                    d="M 64 38 Q 58 55, 52 70"
                    stroke="#EF4444"
                    strokeWidth="2"
                    strokeLinecap="round"
                    className="opacity-70"
                  />

                  {/* Bladder */}
                  <path
                    d="M 44 70 C 44 68, 56 68, 56 70 C 58 74, 56 80, 50 80 C 44 80, 42 74, 44 70 Z"
                    fill="url(#kidneyGrad)"
                    className="opacity-90"
                  />

                  {/* Bladder glow outline */}
                  <path d="M 46 72 C 48 71, 52 71, 54 72" stroke="#FCA5A5" strokeWidth="1.5" strokeLinecap="round" className="opacity-80" />
                </svg>

                {/* Floating Orbiting Badges */}
                {/* 1. Kidney Icon - top-left */}
                <div className="absolute left-6 top-6 sm:left-4 sm:top-10 z-20 animate-float-slow-1">
                  <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-brand-blue shadow-md border border-white">
                    <Activity className="w-5 h-5" />
                  </div>
                </div>

                {/* 2. Shield Icon - top-right */}
                <div className="absolute right-8 top-10 sm:right-6 sm:top-14 z-20 animate-float-slow-2">
                  <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-brand-blue shadow-md border border-white">
                    <Shield className="w-5 h-5" />
                  </div>
                </div>

                {/* 3. Laser/Zap Icon - mid-left */}
                <div className="absolute left-0 top-1/2 -translate-y-8 z-20 animate-float-slow-3">
                  <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-brand-blue shadow-md border border-white">
                    <Zap className="w-5 h-5" />
                  </div>
                </div>

                {/* 4. Person Icon - mid-right */}
                <div className="absolute right-0 top-1/2 translate-y-6 z-20 animate-float-slow-4">
                  <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-brand-blue shadow-md border border-white">
                    <UserCheck className="w-5 h-5" />
                  </div>
                </div>

                {/* 5. Prostate Icon - bottom-left */}
                <div className="absolute left-10 bottom-6 sm:left-14 sm:bottom-10 z-20 animate-float-slow-5">
                  <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-brand-blue shadow-md border border-white">
                    <Heart className="w-5 h-5" />
                  </div>
                </div>

                {/* 6. Endourology Icon - bottom-right */}
                <div className="absolute right-12 bottom-4 sm:right-16 sm:bottom-8 z-20 animate-float-slow-6">
                  <div className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-brand-blue shadow-md border border-white">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Floating Specialty Cards */}
            <div className="lg:col-span-3 space-y-4 text-left z-10">
              {[
                { icon: <Activity className="w-5 h-5 text-brand-blue" />, title: "Kidney Stones", sub: "Specialised Care" },
                { icon: <Shield className="w-5 h-5 text-brand-blue" />, title: "Prostate Care", sub: "Advanced Treatment" },
                { icon: <Zap className="w-5 h-5 text-brand-blue" />, title: "Laser & Endourology", sub: "Minimally Invasive" },
                { icon: <Clock className="w-5 h-5 text-brand-blue" />, title: "24x7 Emergency Care", sub: "Always Here For You" }
              ].map((card, idx) => (
                <div
                  key={idx}
                  className="glass-panel p-4.5 rounded-2xl flex items-center gap-4 hover:shadow-premium hover:-translate-y-0.5 transition-all duration-300 border border-white"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-skyTint flex items-center justify-center shrink-0">
                    {card.icon}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs sm:text-sm text-brand-navy leading-none mb-1">{card.title}</h4>
                    <p className="text-[11px] text-brand-textBody font-medium leading-none">{card.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-full h-[400px] bg-gray-900">
          <KidneyScene />
        </div>

      </section>

      {/* 3.2 STATS BAR */}
      <section className="relative px-4 sm:px-6 lg:px-8 z-20">
        <div className="max-w-7xl mx-auto -mt-10 lg:-mt-16">
          <div className="bg-white rounded-3xl border border-brand-border shadow-premium py-8 px-6 lg:px-12">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-4 items-center divide-y md:divide-y-0 lg:divide-x divide-brand-border">
              {[
                { icon: <UserCheck className="w-5 h-5" />, num: "20,000+", label: "Happy Patients", pt: "" },
                { icon: <Award className="w-5 h-5" />, num: "15+", label: "Expert Urologists", pt: "pt-6 md:pt-0" },
                { icon: <Activity className="w-5 h-5" />, num: "20+", label: "Years Experience", pt: "pt-6 md:pt-0" },
                { icon: <CheckCircle2 className="w-5 h-5" />, num: "5000+", label: "Successful Surgeries", pt: "pt-6 lg:pt-0" },
                { icon: <Clock className="w-5 h-5" />, num: "24x7", label: "Emergency Care", pt: "pt-6 lg:pt-0" }
              ].map((stat, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col sm:flex-row items-center justify-center gap-3 lg:px-4 ${stat.pt}`}
                >
                  <div className="w-10 h-10 rounded-full bg-brand-skyTint flex items-center justify-center text-brand-blue shrink-0">
                    {stat.icon}
                  </div>
                  <div className="text-center sm:text-left">
                    <div className="font-extrabold text-brand-navy text-lg sm:text-xl leading-none mb-1">{stat.num}</div>
                    <div className="text-[11px] text-brand-textBody font-bold uppercase tracking-wider leading-none">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3.3 COMPREHENSIVE UROLOGY CARE (SERVICES GRID) */}
      <section className="py-20 lg:py-28 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto text-center reveal">
          <SectionEyebrow>Our Services</SectionEyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mb-16">
            Comprehensive Urology Care
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 text-left">
            {treatmentsData.map((t) => {
              // Map icon name
              const iconMap = {
                Zap: <Zap className="w-6 h-6 text-brand-blue" />,
                Shield: <Shield className="w-6 h-6 text-brand-blue" />,
                Activity: <Activity className="w-6 h-6 text-brand-blue" />,
                Award: <Award className="w-6 h-6 text-brand-blue" />,
                CheckCircle: <CheckCircle2 className="w-6 h-6 text-brand-blue" />,
                HelpCircle: <TrendingUp className="w-6 h-6 text-brand-blue" />
              };

              return (
                <Card key={t.slug} className="flex flex-col h-full group">
                  <IconBadge size="md" className="mb-6 group-hover:scale-105 transition-transform duration-300">
                    {iconMap[t.iconName] || <Zap className="w-6 h-6 text-brand-blue" />}
                  </IconBadge>

                  <h3 className="text-brand-navy font-bold text-lg mb-3 tracking-tight group-hover:text-brand-blue transition-colors">
                    {t.title}
                  </h3>

                  <p className="text-brand-textBody text-sm leading-relaxed mb-8 flex-grow">
                    {t.short}
                  </p>

                  <Link
                    to={`/treatments/${t.slug}`}
                    className="text-brand-blue font-bold text-sm flex items-center gap-1.5 hover:text-brand-blueDark transition-colors group/link mt-auto"
                  >
                    Explore Details
                    <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </Card>
              );
            })}
          </div>

          <div className="flex justify-center">
            <Link to="/treatments">
              <Button variant="outline" className="px-8 py-3.5 flex items-center gap-2">
                View All Treatments
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* 3.4 ABOUT UROVITA HOSPITAL */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-brand-skyTint/20 border-y border-brand-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Building Photo */}
            <div className="lg:col-span-6 reveal">
              <div className="relative rounded-3xl overflow-hidden border border-brand-border shadow-lg aspect-[4/3] sm:aspect-[1.4] lg:aspect-[1.3] group">
                <img
                  src="/images/hospital-building.png"
                  alt="Urovita Hospital Building, Jagdish Modi Tower, Sakchi, Jamshedpur"
                  className="w-full h-full object-cover transform group-hover:scale-102 transition-transform duration-700"
                />
              </div>
            </div>

            {/* Right: Description & Checklist */}
            <div className="lg:col-span-6 text-left reveal">
              <SectionEyebrow>About Urovita Hospital</SectionEyebrow>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mb-4">
                Jamshedpur's Leading Urology Hospital
              </h2>
              <p className="text-base text-brand-textBody font-medium leading-relaxed mb-8">
                Compassionate care, advanced technology, and ethical practices. We are committed to rendering top-notch patient experiences and outcomes.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  "Highly experienced, super-specialized urologists",
                  "Advanced technology & minimally invasive procedures",
                  "Personalised care & ethical treatment",
                  "State-of-the-art infrastructure & modular OT",
                  "24x7 emergency & ICU support",
                  "Affordable treatment with transparent pricing"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-brand-navy font-semibold leading-snug">{item}</span>
                  </div>
                ))}
              </div>

              <Link to="/about">
                <Button variant="filled" className="px-8 py-3.5">
                  Know More About Us
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5 DOCTOR SPOTLIGHT */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="bg-brand-skyTint/40 rounded-3xl border border-brand-border p-8 lg:p-12 reveal">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Column: Portrait */}
              <div className="lg:col-span-4 flex justify-center">
                <div className="relative w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden border-4 border-white shadow-lg bg-white shrink-0 group">
                  {/* Stylized placeholder headshot that looks highly premium */}
                  <img
                    src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face"
                    alt="Dr. K. P. K. Singh - Lead Consultant Urologist"
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/35 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>

              {/* Middle Column: Doctor details */}
              <div className="lg:col-span-4 text-left">
                <SectionEyebrow>Our Lead Urologist</SectionEyebrow>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-navy tracking-tight mb-1">
                  Dr. K. P. K. Singh
                </h3>
                <div className="text-brand-blue font-bold text-sm sm:text-base mb-3 leading-snug">
                  MS, MCh (Urology)
                </div>
                <div className="text-xs uppercase font-extrabold text-brand-navy tracking-wider mb-1">
                  Consultant Urologist
                </div>
                <div className="text-xs text-brand-textBody font-bold flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-brand-blue" />
                  19+ Years of Expert Experience
                </div>
              </div>

              {/* Right Column: Bio card */}
              <div className="lg:col-span-4 text-left">
                <div className="bg-white rounded-2xl border border-brand-border p-6 shadow-sm">
                  <div className="text-[10px] uppercase font-extrabold text-brand-blue tracking-wider mb-2 block">
                    About the Doctor
                  </div>
                  <p className="text-xs sm:text-sm text-brand-textBody leading-relaxed mb-6 font-medium">
                    Dr. K. P. K. Singh is a highly experienced urologist in Jamshedpur with expertise in advanced endourology, HoLEP laser surgery for prostate, RIRS, laparoscopic cancer surgeries, and male infertility management.
                  </p>

                  <Link to="/about#doctor">
                    <Button variant="outline" className="px-6 py-2.5 w-full text-xs font-bold">
                      View Profile
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.6 ADVANCED TECHNOLOGY BAND (DARK SECTION) */}
      <section className="py-20 bg-brand-navy text-white relative overflow-hidden px-4 sm:px-6 lg:px-8">
        {/* Subtle low opacity abstract mesh pattern */}
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="absolute top-1/2 left-1/4 w-96 h-96 rounded-full bg-brand-blue/10 blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left column */}
            <div className="lg:col-span-5 text-left reveal">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                Advanced Technology For Better Outcomes
              </h2>
              <p className="text-gray-400 text-sm sm:text-base mb-8 max-w-md font-medium leading-relaxed">
                We use the latest technology and minimally invasive techniques to ensure precise diagnosis, minimal pain, and faster recovery.
              </p>

              <Link to="/facilities">
                <Button variant="filled" className="bg-brand-blue hover:bg-brand-blueDark text-white px-8 py-3.5 border-none">
                  Explore Technology
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>

            {/* Right column: 4-across row */}
            <div className="lg:col-span-7 grid grid-cols-2 gap-6 reveal">
              {[
                { title: "RIRS & Flexible Ureteroscopy", desc: "No cut kidney stone dusting with laser" },
                { title: "Holmium Laser (HoLEP)", desc: "Enucleation of prostate with near-zero bleeding" },
                { title: "Laparoscopy & Oncology", desc: "Keyhole surgeries for kidney & bladder tumors" },
                { title: "24x7 ICU & Monitoring", desc: "High-dependency advanced life support systems" }
              ].map((tech, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-5 hover:bg-white/10 transition-colors duration-300 flex flex-col text-left"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-blue/20 text-brand-blue flex items-center justify-center shrink-0 mb-4 border border-brand-blue/30 shadow-md">
                    <Zap className="w-5 h-5" />
                  </div>
                  <h4 className="text-white font-bold text-sm mb-1.5 leading-snug">{tech.title}</h4>
                  <p className="text-gray-400 text-[11px] leading-relaxed font-medium">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3.7 WHY CHOOSE UROVITA */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-white border-b border-brand-border">
        <div className="max-w-7xl mx-auto text-center reveal">
          <SectionEyebrow>Why Choose Urovita?</SectionEyebrow>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mb-16">
            Standards of Excellence
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {[
              { icon: <Award className="w-6 h-6" />, label: "Experienced Urologists" },
              { icon: <Zap className="w-6 h-6" />, label: "Advanced Technology" },
              { icon: <Heart className="w-6 h-6" />, label: "Personalised Care" },
              { icon: <CheckCircle2 className="w-6 h-6" />, label: "Ethical & Transparent" },
              { icon: <Activity className="w-6 h-6" />, label: "State-of-the-Art OT" },
              { icon: <Clock className="w-6 h-6" />, label: "24x7 Emergency Care" }
            ].map((item, idx) => (
              <div key={idx} className="flex flex-col items-center text-center group">
                <div className="w-14 h-14 rounded-full bg-brand-skyTint/70 text-brand-blue flex items-center justify-center mb-4 group-hover:scale-105 transition-transform duration-300 shadow-sm border border-brand-border/30">
                  {item.icon}
                </div>
                <h4 className="font-bold text-xs sm:text-sm text-brand-navy leading-snug max-w-[120px]">
                  {item.label}
                </h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3.8 TESTIMONIALS / GALLERY / FAQS (3-COLUMN SECTION) */}
      <section className="py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-brand-skyTint/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">

            {/* Column 1: Testimonials Carousel */}
            <div
              className="lg:col-span-4 text-left bg-white border border-brand-border rounded-3xl p-6 sm:p-8 shadow-glass h-full flex flex-col min-h-[420px] justify-between reveal"
              onMouseEnter={handleTestimonialMouseEnter}
              onMouseLeave={handleTestimonialMouseLeave}
            >
              <div>
                <SectionEyebrow>Patient Stories</SectionEyebrow>
                <h3 className="text-2xl font-extrabold text-brand-navy tracking-tight mb-4">
                  Trusted by Thousands
                </h3>

                {/* Stars */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonials[activeTestimonial].stars)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                  ))}
                </div>

                {/* Quote Text */}
                <div className="relative">
                  <span className="text-brand-blue/15 text-6xl font-serif absolute -top-4 -left-2 select-none">“</span>
                  <p className="text-xs sm:text-sm text-brand-textBody leading-relaxed italic relative z-10 pl-4 mb-6 font-medium">
                    {testimonials[activeTestimonial].quote}
                  </p>
                </div>
              </div>

              {/* Attribution & Carousel Nav */}
              <div className="border-t border-brand-border pt-4 flex items-center justify-between">
                <div>
                  <div className="font-bold text-xs sm:text-sm text-brand-navy">{testimonials[activeTestimonial].author}</div>
                  <div className="text-[10px] uppercase font-extrabold text-brand-blue mt-0.5 tracking-wider">
                    {testimonials[activeTestimonial].type}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={prevTestimonial}
                    className="w-8 h-8 rounded-full border border-brand-border flex items-center justify-center hover:bg-brand-skyTint/30 text-brand-navy transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="w-8 h-8 rounded-full border border-brand-border flex items-center justify-center hover:bg-brand-skyTint/30 text-brand-navy transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Column 2: Gallery Grid */}
            <div className="lg:col-span-4 text-left reveal h-full flex flex-col justify-between min-h-[420px]">
              <div>
                <SectionEyebrow>Hospital Gallery</SectionEyebrow>
                <h3 className="text-2xl font-extrabold text-brand-navy tracking-tight mb-6">
                  Modern Facilities
                </h3>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {[
                    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=300&h=200&fit=crop",
                    "https://images.unsplash.com/photo-1516549655169-df83a0774514?w=300&h=200&fit=crop",
                    "https://images.unsplash.com/photo-1584515901367-f1c27b1f5131?w=300&h=200&fit=crop",
                    "https://images.unsplash.com/photo-1579684389782-64d84b5e901a?w=300&h=200&fit=crop"
                  ].map((imgUrl, idx) => (
                    <div key={idx} className="rounded-xl overflow-hidden border border-brand-border shadow-sm aspect-video relative group bg-brand-skyTint">
                      <img
                        src={imgUrl}
                        alt="Hospital facility"
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Link to="/gallery" className="mt-auto">
                <Button variant="outline" className="px-6 py-2.5 w-full text-xs font-bold">
                  View More Photos
                  <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>

            {/* Column 3: FAQ Accordion */}
            <div className="lg:col-span-4 text-left reveal h-full min-h-[420px] flex flex-col justify-between">
              <div>
                <SectionEyebrow>FAQs</SectionEyebrow>
                <h3 className="text-2xl font-extrabold text-brand-navy tracking-tight mb-6">
                  Common Inquiries
                </h3>

                <div className="space-y-3">
                  {faqs.map((faq) => {
                    const isOpen = openFaq === faq.id;
                    return (
                      <div
                        key={faq.id}
                        className="bg-white border border-brand-border rounded-xl overflow-hidden transition-all duration-300 shadow-sm"
                      >
                        <button
                          onClick={() => toggleFaq(faq.id)}
                          className="w-full py-3.5 px-4 flex items-center justify-between text-left font-bold text-xs sm:text-sm text-brand-navy hover:text-brand-blue transition-colors cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <span className="shrink-0 ml-2">
                            {isOpen ? <Minus className="w-4 h-4 text-brand-blue" /> : <Plus className="w-4 h-4 text-brand-blue" />}
                          </span>
                        </button>

                        {/* Slide open container */}
                        <div
                          className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-40 border-t border-brand-border' : 'max-h-0'
                            }`}
                        >
                          <div className="p-4 text-xs sm:text-sm text-brand-textBody leading-relaxed font-medium">
                            {faq.answer}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3.9 APPOINTMENT CTA BAND */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          {/* Main card */}
          <div className="bg-gradient-to-r from-brand-blue to-brand-blueDark rounded-[32px] overflow-hidden shadow-xl p-8 lg:p-12 relative">

            {/* Kidney Watermark Graphic */}
            <div className="absolute left-0 bottom-0 top-0 w-80 opacity-5 pointer-events-none z-0 flex items-center justify-center translate-x-[-15%]">
              <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-white">
                <path d="M35 30C22 30 15 40 15 50C15 60 22 70 35 70C45 70 50 62 55 56C58 52 61 48 65 44C70 38 78 30 85 30C92 30 95 36 95 44C95 56 82 70 65 70C55 70 50 62 45 56C42 52 39 48 35 44C30 38 22 30 15 30" stroke="currentColor" strokeWidth="8" />
              </svg>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              {/* Left Side: Call and Info */}
              <div className="lg:col-span-6 text-left text-white">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4">
                  Take the First Step Towards Better Urological Health
                </h2>
                <p className="text-blue-100 text-sm sm:text-base mb-8 max-w-md font-medium">
                  Book your appointment online today and experience ethical, advanced, and highly compassionate medical treatment.
                </p>

                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-3 bg-white/10 hover:bg-white/20 text-white font-bold py-3.5 px-6 rounded-full border border-white/20 transition-all duration-300 shadow-md transform hover:-translate-y-0.5"
                >
                  <Phone className="w-5 h-5 text-white" />
                  <span>Call Us: +91 98765 43210</span>
                </a>
              </div>

              {/* Right Side: Appointment Booking Card Form */}
              <div id="booking-section" className="lg:col-span-6">
                <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-brand-border">
                  <h3 className="font-extrabold text-brand-navy text-lg sm:text-xl mb-1 text-left">Quick Booking Form</h3>
                  <p className="text-xs text-brand-textBody mb-6 text-left font-medium">Submit details to request a quick call back</p>

                  {formSuccess ? (
                    <div className="py-6 flex flex-col items-center justify-center text-center">
                      <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center text-green-600 mb-4">
                        <CheckCircle2 className="w-8 h-8" />
                      </div>
                      <h4 className="font-bold text-lg text-brand-navy mb-1">Appointment Request Sent!</h4>
                      <p className="text-xs text-brand-textBody max-w-xs font-semibold leading-relaxed">
                        Our clinical representative will contact you shortly to confirm your booking date and time.
                      </p>
                      <button
                        onClick={() => setFormSuccess(false)}
                        className="mt-5 text-xs text-brand-blue font-bold hover:underline"
                      >
                        Book another appointment
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name */}
                        <div>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleFormChange}
                            placeholder="Full Name"
                            className={`w-full bg-brand-skyTint/25 border ${formErrors.name ? 'border-red-400 focus:ring-red-100' : 'border-brand-border focus:ring-brand-blue/10'
                              } focus:border-brand-blue rounded-xl py-3 px-4 text-xs font-medium focus:outline-none focus:ring-4 transition-all text-brand-navy`}
                          />
                          {formErrors.name && <p className="text-[10px] text-red-500 mt-1 text-left font-semibold">{formErrors.name}</p>}
                        </div>

                        {/* Phone */}
                        <div>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleFormChange}
                            maxLength="10"
                            placeholder="Phone Number"
                            className={`w-full bg-brand-skyTint/25 border ${formErrors.phone ? 'border-red-400 focus:ring-red-100' : 'border-brand-border focus:ring-brand-blue/10'
                              } focus:border-brand-blue rounded-xl py-3 px-4 text-xs font-medium focus:outline-none focus:ring-4 transition-all text-brand-navy`}
                          />
                          {formErrors.phone && <p className="text-[10px] text-red-500 mt-1 text-left font-semibold">{formErrors.phone}</p>}
                        </div>

                        {/* Treatment dropdown */}
                        <div>
                          <select
                            name="treatment"
                            value={formData.treatment}
                            onChange={handleFormChange}
                            className={`w-full bg-brand-skyTint/25 border ${formErrors.treatment ? 'border-red-400 focus:ring-red-100' : 'border-brand-border focus:ring-brand-blue/10'
                              } focus:border-brand-blue rounded-xl py-3 px-4 text-xs font-medium focus:outline-none focus:ring-4 transition-all text-brand-navy appearance-none`}
                          >
                            <option value="">Select Treatment</option>
                            {treatmentsData.map((t) => (
                              <option key={t.slug} value={t.slug}>{t.title}</option>
                            ))}
                          </select>
                          {formErrors.treatment && <p className="text-[10px] text-red-500 mt-1 text-left font-semibold">{formErrors.treatment}</p>}
                        </div>

                        {/* Date picker */}
                        <div>
                          <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleFormChange}
                            className={`w-full bg-brand-skyTint/25 border ${formErrors.date ? 'border-red-400 focus:ring-red-100' : 'border-brand-border focus:ring-brand-blue/10'
                              } focus:border-brand-blue rounded-xl py-3 px-4 text-xs font-medium focus:outline-none focus:ring-4 transition-all text-brand-navy`}
                          />
                          {formErrors.date && <p className="text-[10px] text-red-500 mt-1 text-left font-semibold">{formErrors.date}</p>}
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-brand-blue hover:bg-brand-blueDark disabled:bg-brand-blue/50 text-white font-bold py-3.5 rounded-full text-xs shadow-md transition-all duration-300 flex items-center justify-center gap-2 mt-4 cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                            </svg>
                            Booking...
                          </>
                        ) : (
                          <>
                            <Calendar className="w-4 h-4" />
                            Book Appointment Now
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

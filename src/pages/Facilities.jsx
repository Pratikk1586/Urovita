import React from 'react';
import { Shield, Zap, Activity, Heart, Clock, Award, Coffee, Eye, Star } from 'lucide-react';
import { SectionEyebrow, Card, IconBadge, Button } from '../components/SharedUI';

export default function Facilities({ onBookAppointment }) {
  const facilitiesList = [
    {
      icon: <Activity className="w-6 h-6 text-brand-blue" />,
      title: "Modular Operation Theatre",
      desc: "Laminar airflow filtration systems and modular stainless-steel boundaries to guarantee maximum sterilization during advanced endourological and open surgeries."
    },
    {
      icon: <Shield className="w-6 h-6 text-brand-blue" />,
      title: "Advanced ICU & HDU Units",
      desc: "Fully-equipped Intensive Care and High Dependency Units with ventilator access, multi-channel invasive monitoring, and round-the-clock intensive care nursing."
    },
    {
      icon: <Zap className="w-6 h-6 text-brand-blue" />,
      title: "Holmium Laser & Dusting Setup",
      desc: "High-powered HoLEP and RIRS platforms for zero-incision kidney stone dusting and bloodless prostate enucleation."
    },
    {
      icon: <Eye className="w-6 h-6 text-brand-blue" />,
      title: "Diagnostics & Pathology Lab",
      desc: "In-house lab offering prompt uroflowmetry, ultrasounds, blood analysis, tumor marker evaluations, and urine cultures."
    },
    {
      icon: <Clock className="w-6 h-6 text-brand-blue" />,
      title: "24x7 Emergency Ward",
      desc: "Emergency urological care for severe kidney colic, urinary retention, and trauma, with ready-to-operate surgical support."
    },
    {
      icon: <Coffee className="w-6 h-6 text-brand-blue" />,
      title: "Premium Patient Rooms",
      desc: "Comfortable private suites, semi-private rooms, and general wards designed for patient comfort, including nurse call panels and visitor seating."
    }
  ];

  return (
    <div className="bg-white">
      {/* 1. Header Hero */}
      <section className="bg-brand-skyTint/40 border-b border-brand-border py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <SectionEyebrow className="text-center">Our Infrastructure</SectionEyebrow>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight mb-4">
            State-of-the-Art Facilities
          </h1>
          <p className="text-sm sm:text-base text-brand-textBody max-w-xl mx-auto leading-relaxed font-semibold">
            Explore Urovita Hospital's modern surgical infrastructure, built to ensure optimal patient outcomes and comfort.
          </p>
        </div>
      </section>

      {/* 2. Facilities Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left mb-16">
          {facilitiesList.map((f, idx) => (
            <Card key={idx} className="flex flex-col h-full group">
              <IconBadge size="md" className="mb-6 group-hover:scale-105 transition-transform duration-300">
                {f.icon}
              </IconBadge>
              <h3 className="text-brand-navy font-bold text-lg mb-3 tracking-tight group-hover:text-brand-blue transition-colors">
                {f.title}
              </h3>
              <p className="text-brand-textBody text-sm leading-relaxed font-medium">
                {f.desc}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* 3. Reused Advanced Technology Band / Dark Section */}
      <section id="emergency" className="py-20 bg-brand-navy text-white relative overflow-hidden px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left column */}
            <div className="lg:col-span-6 text-left">
              <span className="text-[12px] lg:text-[13px] font-extrabold text-brand-blue tracking-[0.08em] uppercase block mb-3 font-sans">
                Emergency & ICU
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                24x7 Critical Care Operations
              </h2>
              <p className="text-gray-400 text-sm sm:text-base mb-8 max-w-md font-medium leading-relaxed">
                Our surgical team, ICU specialists, and nursing support are available 24x7. We provide immediate diagnosis and emergency laser treatment for acute renal colic and urological conditions.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  variant="filled"
                  onClick={() => onBookAppointment()}
                  className="bg-brand-blue hover:bg-brand-blueDark text-white px-8 py-3.5 border-none"
                >
                  Request Booking
                </Button>
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-2 border-2 border-white/20 hover:border-white text-white hover:bg-white/10 px-8 py-3.5 rounded-full font-bold text-sm transition-all duration-300"
                >
                  <Clock className="w-4 h-4 text-red-400" />
                  Emergency: +91 98765 43210
                </a>
              </div>
            </div>

            {/* Right column */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {[
                { title: "Defibrillators & Ventilators", desc: "Equipped with modern resuscitation platforms" },
                { title: "Continuous Patient Monitoring", desc: "Multi-channel bedside vital tracking units" },
                { title: "Bedside Arterial Blood Gas", desc: "Rapid biochemical profile analysis systems" },
                { title: "Emergency Crash Carts", desc: "Standardized clinical response protocols" }
              ].map((tech, idx) => (
                <div
                  key={idx}
                  className="bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-5 flex flex-col text-left"
                >
                  <div className="w-9 h-9 rounded-full bg-brand-blue/20 text-brand-blue flex items-center justify-center shrink-0 mb-3.5">
                    <Star className="w-4 h-4" />
                  </div>
                  <h4 className="text-white font-bold text-sm mb-1.5 leading-snug">{tech.title}</h4>
                  <p className="text-gray-400 text-[10px] leading-relaxed font-medium">{tech.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

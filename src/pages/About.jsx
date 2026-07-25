import React from 'react';
import { Award, Shield, Users, Heart, CheckCircle2, ChevronRight } from 'lucide-react';
import { SectionEyebrow, Card, IconBadge } from '../components/SharedUI';
import harprit from '../assets/drharprit.png';
import building from '../assets/hospital-building.png';

export default function About() {
  const milestones = [
    { year: "2006", title: "Foundation", desc: "Started as a specialized outpatient urology clinic in Sakchi, Jamshedpur." },
    { year: "2012", title: "Advanced Laser Unit", desc: "Introduced advanced Holmium Laser technology for prostate treatments." },
    { year: "2018", title: "Jagdish Modi Tower Facility", desc: "Moved to our current multi-story state-of-the-art surgical hospital facility." },
    { year: "2022", title: "Super Specialty Accreditations", desc: "Recognized as a leading referral hospital for RIRS and flexible endourology." },
    { year: "2026", title: "Expanding Clinical Frontiers", desc: "Advanced laser services and comprehensive male infertility centers." }
  ];

  const team = [
    {
      name: "Dr. Harprit Singh",
      role: "Urologist",
      credentials: "MS General Surgery, DNB Urology",
      exp: "30+ Years Experience",
      image: harprit,
      bio: "Dr. Harprit Singh is a trusted Urologist in Sakchi, Jamshedpur. He has been practicing Urology and Andrology for 30 years. He studied and completed MS General Surgery, DNB( Urology) . You can consult Dr. Harprit Singh at Urovita Hospital, Sakchi, Jamshedpur."
    },
    // {
    //   name: "Dr. Ananya Ray",
    //   role: "Consultant Nephrologist & Renal Specialist",
    //   credentials: "MD, DM (Nephrology)",
    //   exp: "12+ Years Experience",
    //   image: "https://images.unsplash.com/photo-1594824813573-246434de83fb?w=400&h=400&fit=crop&crop=face",
    //   bio: "Expertise in clinical nephrology, dialysis management, renal hypertension, and preventive kidney care."
    // },
    // {
    //   name: "Dr. Vikram Aditya",
    //   role: "Senior Consultant Urologist",
    //   credentials: "MS, DNB (Urology)",
    //   exp: "15+ Years Experience",
    //   image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
    //   bio: "Specialises in uro-oncology, laparoscopic urology, reconstructive urology, and pediatric urological surgeries."
    // }
  ];

  return (
    <div className="bg-white">
      {/* 1. Hero banner with building image */}
      <section className="relative h-[360px] md:h-[480px] flex items-center justify-center overflow-hidden">
        {/* Exact Building Image used larger, hero-style */}
        <div className="absolute inset-0 z-0">
          <img
            src={building}
            alt="Urovita Hospital Building"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-brand-navy/70 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center px-4 text-white">
          <SectionEyebrow className="text-brand-skyTint text-center">About Our Hospital</SectionEyebrow>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Compassionate Care. Advanced Technology.
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Since our inception, Urovita has dedicated itself to providing ethical, transparent, and superior urology and renal care services to Jamshedpur and surrounding regions.
          </p>
        </div>
      </section>

      {/* 2. Story / Mission */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 text-left">
            <SectionEyebrow>Our Journey</SectionEyebrow>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight mb-6">
              A Legacy of Dedicated Urological Excellence
            </h2>
            <p className="text-sm sm:text-base text-brand-textBody leading-relaxed mb-6 font-medium">
              Urovita Hospital was established with the vision of offering super-specialized urological treatments under one roof. Over the years, we have grown from a local urology clinic into a state-of-the-art super-specialty hospital, equipped with cutting-edge surgical technologies.
            </p>
            <p className="text-sm sm:text-base text-brand-textBody leading-relaxed font-medium">
              We operate on the principles of medical ethics, clinical transparency, and patient comfort. Our clinical team works tirelessly to deliver high surgical success rates and quick recoveries.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Card hoverEffect={false} className="bg-brand-skyTint/25 border-none text-left">
                <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue mb-4">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-brand-navy text-base mb-2">Our Mission</h3>
                <p className="text-xs sm:text-sm text-brand-textBody leading-relaxed font-medium">
                  To provide accessible, affordable, and advanced urology treatments with ethical care and clinical excellence.
                </p>
              </Card>

              <Card hoverEffect={false} className="bg-brand-skyTint/25 border-none text-left">
                <div className="w-10 h-10 rounded-full bg-brand-blue/10 flex items-center justify-center text-brand-blue mb-4">
                  <Shield className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-brand-navy text-base mb-2">Our Vision</h3>
                <p className="text-xs sm:text-sm text-brand-textBody leading-relaxed font-medium">
                  To be the preferred urological healthcare center in East India, known for clinical outcomes, integrity, and innovation.
                </p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Milestone Timeline */}
      <section className="py-20 bg-brand-skyTint/20 border-y border-brand-border px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-left">
          <div className="max-w-xl mb-12">
            <SectionEyebrow>Milestones</SectionEyebrow>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
              Our Historic Milestones
            </h2>
          </div>

          <div className="relative border-l-2 border-brand-blue/30 ml-4 md:ml-10 space-y-12">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative pl-8 sm:pl-12 group">
                {/* Year tag */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full border-2 border-brand-blue bg-white group-hover:bg-brand-blue transition-colors duration-300" />
                <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-6">
                  <div className="text-brand-blue font-extrabold text-lg sm:text-xl leading-none">
                    {m.year}
                  </div>
                  <div>
                    <h3 className="font-bold text-brand-navy text-base sm:text-lg mb-1 leading-snug">
                      {m.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-textBody font-medium max-w-2xl leading-relaxed">
                      {m.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Leadership & Doctors Grid */}
      <section id="doctor" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <SectionEyebrow>Our Medical Team</SectionEyebrow>
          <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
            Super-Specialists at Urovita
          </h2>
          <p className="text-sm text-brand-textBody max-w-md mx-auto mt-3 font-semibold">
            Our doctors have clinical experience from premier global medical institutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((doc, idx) => (
            <Card key={idx} className="flex flex-col text-left group">
              <div className="w-full aspect-square rounded-2xl overflow-hidden mb-6 border border-brand-border bg-brand-skyTint">
                <img
                  src={doc.image}
                  alt={doc.name}
                  className="w-full h-full object-cover transform group-hover:scale-103 transition-transform duration-500"
                />
              </div>
              <div className="mb-2">
                <h3 className="font-extrabold text-brand-navy text-lg leading-snug">{doc.name}</h3>
                <div className="text-brand-blue font-bold text-xs uppercase mt-0.5 tracking-wider">{doc.credentials}</div>
              </div>
              <div className="text-xs text-brand-navy font-bold mb-4">{doc.role} — <span className="text-brand-textBody font-semibold">{doc.exp}</span></div>
              <p className="text-xs sm:text-sm text-brand-textBody leading-relaxed font-medium">
                {doc.bio}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* 5. Accreditations Banner */}
      <section className="py-12 bg-brand-navy text-white px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-left">
            <h3 className="text-lg font-bold text-white mb-1">Accredited Healthcare Provider</h3>
            <p className="text-xs text-gray-400 font-medium">Approved by leading quality boards and clinical systems.</p>
          </div>
          <div className="flex flex-wrap items-center gap-8 lg:gap-12 justify-center opacity-60">
            {["NABH Accredited Clinic", "ISO 9001:2015 Quality Certified", "NABL Laboratory Approved"].map((cert, i) => (
              <span key={i} className="text-xs font-bold uppercase tracking-widest text-brand-skyTint border border-white/20 px-4 py-2 rounded-lg">
                {cert}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

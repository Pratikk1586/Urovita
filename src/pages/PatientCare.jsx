import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Shield, FileText, CheckCircle2, ChevronRight, Activity, Plus, Minus, Heart, Phone } from 'lucide-react';
import { SectionEyebrow, Card, IconBadge, Button } from '../components/SharedUI';

export default function PatientCare({ onBookAppointment }) {
  const [openAccordion, setOpenAccordion] = useState(null);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  const healthPackages = [
    {
      title: "Basic Urology Screening",
      price: "₹1,499",
      features: ["Urologist Consultation", "Urine Routine & Microscopy", "Serum Creatinine", "Ultrasound KUB (Kidney, Ureter, Bladder)"]
    },
    {
      title: "Comprehensive Prostate Screening",
      price: "₹2,499",
      features: ["Urologist Consultation", "PSA (Prostate Specific Antigen) Test", "Uroflowmetry Test", "Ultrasound Prostate & KUB", "Post-void Residual Volume check"]
    },
    {
      title: "Stone Prevention & Metabolic Package",
      price: "₹1,999",
      features: ["Urologist Consultation", "Serum Uric Acid & Calcium", "Urine Chemistry analysis", "Ultrasound KUB", "Dietary Counselling slot"]
    }
  ];

  const guidanceItems = [
    {
      id: "guide-1",
      title: "Pre-Operative Instructions (Before Surgery)",
      content: "Ensure you undergo all prescribed pre-anesthetic checkups (PAC). Do not consume any food or water for at least 6-8 hours before your scheduled surgery (NBM state). Inform our clinical team about any regular medications you take, particularly blood thinners like aspirin, which must be stopped under supervision."
    },
    {
      id: "guide-2",
      title: "Post-Operative Instructions (After Discharge)",
      content: "Consume soft and fiber-rich foods for the first few days to avoid straining during bowel movements. Take all prescribed antibiotics and pain relievers regularly. Drink at least 3 liters of water daily to flush the urinary tract. Avoid heavy lifting and intense physical strain for at least 3-4 weeks."
    },
    {
      id: "guide-3",
      title: "Admission & Billing Guidelines",
      content: "For planned surgeries, please report to the reception desk at least 2 hours before the scheduled time with your doctor prescription, government ID proof, and diagnostic files. For insurance patients, please submit all pre-authorization papers at least 24 hours prior to admission."
    },
    {
      id: "guide-4",
      title: "Visitor & Patient Rules",
      content: "Only one attendant is allowed in private rooms during night hours. Visiting hours for general wards are from 4:00 PM to 6:00 PM. Visitors must maintain absolute silence, avoid bringing food from outside, and follow strict sanitization protocols before entering ICU or ward areas."
    }
  ];

  return (
    <div className="bg-white">
      {/* 1. Header Hero */}
      <section className="bg-brand-skyTint/40 border-b border-brand-border py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <SectionEyebrow className="text-center">Patient Resources</SectionEyebrow>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight mb-4">
            Patient Care & Guidelines
          </h1>
          <p className="text-sm sm:text-base text-brand-textBody max-w-xl mx-auto leading-relaxed font-semibold">
            Everything you need to know about health packages, insurance, and instructions for your treatment journey at Urovita.
          </p>
        </div>
      </section>

      {/* 2. Health Packages */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-left">
        <div className="text-center mb-16">
          <SectionEyebrow>Health Packages</SectionEyebrow>
          <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
            Preventative Urology Packages
          </h2>
          <p className="text-sm text-brand-textBody max-w-md mx-auto mt-3 font-semibold">
            Choose our curated screening packages to monitor renal and urological wellness.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {healthPackages.map((pkg, idx) => (
            <Card key={idx} className="flex flex-col h-full bg-white border border-brand-border group hover:border-brand-blue/30">
              <div className="border-b border-brand-border pb-6 mb-6">
                <h3 className="font-extrabold text-brand-navy text-lg leading-snug mb-2 group-hover:text-brand-blue transition-colors">
                  {pkg.title}
                </h3>
                <div className="flex items-baseline gap-1 mt-3">
                  <span className="text-3xl font-extrabold text-brand-navy">{pkg.price}</span>
                  <span className="text-xs text-brand-textBody font-bold uppercase tracking-wider">All Inclusive</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8 flex-grow">
                {pkg.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2 text-xs sm:text-sm text-brand-navy font-semibold">
                    <CheckCircle2 className="w-4 h-4 text-brand-blue shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant="outline"
                onClick={() => onBookAppointment()}
                className="w-full py-3 text-xs font-bold mt-auto"
              >
                Book Package Screen
              </Button>
            </Card>
          ))}
        </div>
      </section>

      {/* 3. Insurance Partners */}
      <section id="insurance" className="py-20 bg-brand-skyTint/20 border-y border-brand-border px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-left">
          <div className="max-w-2xl mb-12">
            <SectionEyebrow>Cashless Claims</SectionEyebrow>
            <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight mb-4">
              Insurance & TPA Partners
            </h2>
            <p className="text-sm sm:text-base text-brand-textBody font-medium leading-relaxed">
              Urovita Hospital provides cashless treatment facilities with major insurance providers, government healthcare schemes, and third-party administrators (TPAs).
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              "Star Health Insurance",
              "HDFC ERGO General",
              "ICICI Lombard Health",
              "NHA Ayushman Bharat",
              "SBI General Insurance",
              "Bajaj Allianz TPA",
              "Religare Health (Care)",
              "Max Bupa (Niva Bupa)"
            ].map((ins, idx) => (
              <div
                key={idx}
                className="bg-white rounded-xl border border-brand-border p-5 text-center flex items-center justify-center font-bold text-xs sm:text-sm text-brand-navy hover:text-brand-blue hover:border-brand-blue/30 transition-all shadow-sm"
              >
                {ins}
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-2 bg-white/70 border border-brand-border p-4 rounded-xl max-w-xl text-xs sm:text-sm text-brand-textBody font-medium">
            <Shield className="w-5 h-5 text-brand-blue shrink-0" />
            <span>
              For insurance pre-authorizations, please visit our Cashless Helpdesk or contact us on{' '}
              <a href="tel:+918235045749" className="text-brand-blue font-bold hover:underline">
                +91 82350 45749
              </a>.
            </span>
          </div>
        </div>
      </section>

      {/* 4. Guidelines Accordion Section */}
      <section id="guidelines" className="py-20 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-left">
        <div className="text-center mb-16">
          <SectionEyebrow>Patient Guidelines</SectionEyebrow>
          <h2 className="text-3xl font-extrabold text-brand-navy tracking-tight">
            Important Guidelines & Instructions
          </h2>
          <p className="text-sm text-brand-textBody max-w-md mx-auto mt-3 font-semibold">
            Please read these guidelines carefully to prepare for admission or recovery.
          </p>
        </div>

        <div className="space-y-4">
          {guidanceItems.map((item) => {
            const isOpen = openAccordion === item.id;
            return (
              <div
                key={item.id}
                className="bg-white border border-brand-border rounded-2xl overflow-hidden transition-all duration-300 shadow-glass hover:shadow-premium"
              >
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full py-4.5 px-6 flex items-center justify-between text-left font-bold text-sm sm:text-base text-brand-navy hover:text-brand-blue transition-colors cursor-pointer"
                >
                  <span>{item.title}</span>
                  <span className="shrink-0 ml-2">
                    {isOpen ? (
                      <Minus className="w-5 h-5 text-brand-blue" />
                    ) : (
                      <Plus className="w-5 h-5 text-brand-blue" />
                    )}
                  </span>
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out overflow-hidden ${
                    isOpen ? 'max-h-[300px] border-t border-brand-border' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 text-xs sm:text-sm text-brand-textBody leading-relaxed font-medium bg-brand-skyTint/10">
                    {item.content}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  Zap,
  Shield,
  Activity,
  Award,
  CheckCircle2,
  Phone,
  ArrowRight,
  Plus,
  Minus,
  AlertCircle,
  Clock,
  Heart,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { SectionEyebrow, Card, IconBadge, Button } from '../components/SharedUI';
import { treatmentsData } from '../data/treatments';

// Sub-component for Treatment Detail View
const TreatmentDetail = ({ slug, onBookAppointment }) => {
  const treatment = treatmentsData.find((t) => t.slug === slug);
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  if (!treatment) {
    return (
      <div className="max-w-4xl mx-auto py-20 px-4 text-center">
        <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-brand-navy mb-2">Treatment Not Found</h2>
        <p className="text-brand-textBody mb-6">The requested urology treatment page does not exist.</p>
        <Link to="/treatments">
          <Button variant="filled">Back to Treatments</Button>
        </Link>
      </div>
    );
  }

  // Icon map matching
  const iconMap = {
    Zap: <Zap className="w-8 h-8 text-brand-blue" />,
    Shield: <Shield className="w-8 h-8 text-brand-blue" />,
    Activity: <Activity className="w-8 h-8 text-brand-blue" />,
    Award: <Award className="w-8 h-8 text-brand-blue" />,
    CheckCircle: <CheckCircle2 className="w-8 h-8 text-brand-blue" />,
    HelpCircle: <Activity className="w-8 h-8 text-brand-blue" />
  };

  return (
    <div className="bg-white">
      {/* 1. Header Hero */}
      <section className="bg-brand-skyTint/40 border-b border-brand-border py-16 px-4 sm:px-6 lg:px-8 text-left">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-3xl">
            <SectionEyebrow>Specialised Urology Treatment</SectionEyebrow>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mb-3">
              {treatment.title}
            </h1>
            <p className="text-sm sm:text-base text-brand-blue font-semibold">
              {treatment.tagline}
            </p>
          </div>
          <div className="shrink-0">
            <IconBadge size="lg" className="bg-white shadow-sm border border-brand-border">
              {iconMap[treatment.iconName] || <Zap className="w-8 h-8 text-brand-blue" />}
            </IconBadge>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left">
          
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-12">
            
            {/* Overview */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy mb-4 border-b border-brand-border pb-3">
                Overview
              </h2>
              <p className="text-sm sm:text-base text-brand-textBody leading-relaxed font-medium">
                {treatment.overview}
              </p>
            </div>

            {/* Symptoms */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy mb-4 border-b border-brand-border pb-3">
                Common Symptoms
              </h2>
              <p className="text-xs sm:text-sm text-brand-textBody mb-6 font-semibold">
                Consult a urologist if you experience any of the following symptoms:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {treatment.symptoms.map((symp, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 bg-brand-skyTint/10 border border-brand-border/40 p-3.5 rounded-xl">
                    <CheckCircle2 className="w-4.5 h-4.5 text-brand-blue shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-brand-navy font-semibold leading-snug">{symp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Procedures */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy mb-6 border-b border-brand-border pb-3">
                Available Procedures
              </h2>
              <div className="space-y-4">
                {treatment.procedures.map((proc, idx) => (
                  <div key={idx} className="bg-white border border-brand-border rounded-2xl p-5 shadow-sm">
                    <h3 className="font-extrabold text-brand-navy text-sm sm:text-base mb-2 flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-brand-blue/10 text-brand-blue text-xs flex items-center justify-center font-bold">
                        {idx + 1}
                      </span>
                      {proc.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-brand-textBody leading-relaxed pl-8 font-medium">
                      {proc.details}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Recovery */}
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy mb-4 border-b border-brand-border pb-3">
                Recovery Outcomes
              </h2>
              <p className="text-sm sm:text-base text-brand-textBody leading-relaxed font-medium bg-brand-skyTint/20 border border-brand-border p-5 rounded-2xl">
                {treatment.recovery}
              </p>
            </div>

            {/* FAQs */}
            {treatment.faqs && treatment.faqs.length > 0 && (
              <div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-brand-navy mb-6 border-b border-brand-border pb-3">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {treatment.faqs.map((faq, idx) => {
                    const isOpen = openFaqIdx === idx;
                    return (
                      <div key={idx} className="border border-brand-border rounded-xl bg-white overflow-hidden shadow-sm">
                        <button
                          onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                          className="w-full py-3.5 px-4 flex items-center justify-between text-left font-bold text-xs sm:text-sm text-brand-navy hover:text-brand-blue transition-colors"
                        >
                          <span>{faq.q}</span>
                          <span className="shrink-0">
                            {isOpen ? <Minus className="w-4 h-4 text-brand-blue" /> : <Plus className="w-4 h-4 text-brand-blue" />}
                          </span>
                        </button>
                        {isOpen && (
                          <div className="p-4 border-t border-brand-border text-xs sm:text-sm text-brand-textBody leading-relaxed bg-brand-skyTint/10 font-medium animate-fade-in">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

          {/* Sidebar Book Card */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-brand-navy text-white rounded-3xl p-6 shadow-md border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/10 rounded-full blur-2xl" />
              <h3 className="font-extrabold text-lg sm:text-xl text-white mb-3 relative z-10 leading-snug">Need Consultation?</h3>
              <p className="text-xs text-gray-300 mb-6 relative z-10 leading-relaxed font-medium">
                Schedule a consultation with our chief urologist Dr. K. P. K. Singh for advanced diagnostics and treatment.
              </p>
              
              <Button
                variant="filled"
                onClick={() => onBookAppointment(treatment.slug)}
                className="w-full bg-brand-blue hover:bg-brand-blueDark border-none text-white py-3 text-xs font-bold shadow-md z-10 relative"
              >
                Book Appointment
              </Button>
            </div>

            <div className="bg-brand-skyTint/30 border border-brand-border rounded-3xl p-6">
              <h3 className="font-extrabold text-brand-navy text-sm mb-4">Other Treatments</h3>
              <div className="space-y-2.5">
                {treatmentsData
                  .filter((t) => t.slug !== slug)
                  .map((t) => (
                    <Link
                      key={t.slug}
                      to={`/treatments/${t.slug}`}
                      className="block text-xs font-bold text-brand-navy hover:text-brand-blue transition-colors flex items-center justify-between border-b border-brand-border/40 pb-2"
                    >
                      <span>{t.title}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-brand-blue/60" />
                    </Link>
                  ))}
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
};

// Main Export Component supporting list & details
export default function Treatments({ onBookAppointment }) {
  const { slug } = useParams();

  // If a slug is specified, render the detail page
  if (slug) {
    return <TreatmentDetail slug={slug} onBookAppointment={onBookAppointment} />;
  }

  // Icon map matching
  const iconMap = {
    Zap: <Zap className="w-6 h-6 text-brand-blue" />,
    Shield: <Shield className="w-6 h-6 text-brand-blue" />,
    Activity: <Activity className="w-6 h-6 text-brand-blue" />,
    Award: <Award className="w-6 h-6 text-brand-blue" />,
    CheckCircle: <CheckCircle2 className="w-6 h-6 text-brand-blue" />,
    HelpCircle: <Activity className="w-6 h-6 text-brand-blue" />
  };

  return (
    <div className="bg-white">
      {/* 1. Header */}
      <section className="bg-brand-skyTint/40 border-b border-brand-border py-16 px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          <SectionEyebrow className="text-center">Treatments Directory</SectionEyebrow>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-navy tracking-tight mb-4">
            Advanced Urology Treatments
          </h1>
          <p className="text-sm sm:text-base text-brand-textBody max-w-xl mx-auto leading-relaxed font-semibold">
            We provide super-specialised care across endourology, laser surgeries, oncology, and reproductive medicine.
          </p>
        </div>
      </section>

      {/* 2. Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-left mb-16">
          {treatmentsData.map((t) => (
            <Card key={t.slug} className="flex flex-col h-full group">
              <IconBadge size="md" className="mb-6">
                {iconMap[t.iconName] || <Zap className="w-6 h-6 text-brand-blue" />}
              </IconBadge>
              
              <h3 className="text-brand-navy font-bold text-lg mb-3 tracking-tight group-hover:text-brand-blue transition-colors">
                {t.title}
              </h3>
              
              <p className="text-brand-textBody text-sm leading-relaxed mb-8 flex-grow">
                {t.description}
              </p>

              <div className="space-y-4 border-t border-brand-border pt-4 mt-auto">
                <div className="flex flex-wrap gap-1.5">
                  {t.procedures.slice(0, 2).map((proc, i) => (
                    <span key={i} className="text-[10px] bg-brand-skyTint text-brand-blue font-bold px-2 py-1 rounded">
                      {proc.name.split(' (')[0]}
                    </span>
                  ))}
                  {t.procedures.length > 2 && (
                    <span className="text-[10px] bg-brand-skyTint text-brand-blue font-bold px-2 py-1 rounded">
                      +{t.procedures.length - 2} more
                    </span>
                  )}
                </div>

                <Link
                  to={`/treatments/${t.slug}`}
                  className="text-brand-blue font-bold text-sm flex items-center gap-1.5 hover:text-brand-blueDark transition-colors group/link mt-2"
                >
                  Explore Symptoms & Procedures
                  <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Card>
          ))}
        </div>

        {/* Dynamic CTA box */}
        <div className="bg-brand-skyTint/30 border border-brand-border rounded-[32px] p-8 lg:p-12 text-center max-w-4xl mx-auto">
          <Sparkles className="w-10 h-10 text-brand-blue mx-auto mb-4 animate-float-slow-1" />
          <h3 className="text-xl sm:text-2xl font-extrabold text-brand-navy mb-3">Not sure about your symptoms?</h3>
          <p className="text-xs sm:text-sm text-brand-textBody max-w-lg mx-auto leading-relaxed mb-6 font-semibold">
            Urinary track conditions require proper clinical diagnostics. Speak with our experts to understand the root cause and get customized treatment plans.
          </p>
          <div className="flex justify-center">
            <Button variant="filled" onClick={() => onBookAppointment()} className="px-8 py-3 flex items-center gap-2">
              Book Doctor Consultation
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

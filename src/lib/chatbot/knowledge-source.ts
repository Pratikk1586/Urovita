/**
 * UROVITA WEBSITE CHATBOT — KNOWLEDGE BASE FACT SOURCE INVENTORY
 * 
 * Below is a listing of the distinct fact sources discovered and integrated from the codebase:
 * 
 * 1. File Source: src/data/treatments.js
 *    - Treatments Data:
 *      * Kidney Stones (Laser & endoscopic treatments: RIRS, URS, PCNL, ESWL, recovery, symptoms)
 *      * Prostate Care (HoLEP, TURP, symptoms, BPH diagnostics, recovery)
 *      * Laser & Endourology (Laser Lithotripsy, VIU, TURBT)
 *      * Uro Oncology (Radical/Partial Nephrectomy, Prostatectomy, Cystectomy, symptoms)
 *      * Male Infertility (Microsurgical Varicocelectomy, Micro-TESE/TESA, medical/hormonal therapies)
 *      * General Urology (UTIs, Diagnostic Cystoscopy, Circumcision, vasectomy, DJ stent insertion)
 * 
 * 2. File Source: src/pages/About.jsx
 *    - Doctor Profile: Dr. Harprit Singh (MS General Surgery, DNB Urology, 30+ Years Experience)
 *    - Milestones: sakchi clinic (2006), Laser Unit (2012), Jagdish Modi Tower facility (2018), Super Specialty RIRS (2022), Expand frontiers (2026)
 *    - Hospital Credentials: NABH Accredited, ISO 9001:2015, NABL Laboratory Approved
 *    - Hospital Mission: Ethical care, accessible and affordable urology treatments
 *    - Hospital Vision: Preferred urological healthcare center in East India
 * 
 * 3. File Source: src/pages/Facilities.jsx
 *    - Infrastructure: Modular operation theatre (laminar airflow), ICU & HDU Units (ventilators, monitoring), Holmium Laser, pathology lab, premium patient rooms
 *    - Emergency services: 24x7 emergency urology care, emergency hotline (+91 98765 43210)
 * 
 * 4. File Source: src/pages/Contact.jsx
 *    - Hospital Address: Near Dhatkidih Market, Sakchi, Jamshedpur, Jharkhand - 831001
 *    - Phone Contacts: Call & WhatsApp: +91 98765 43210 (Inquiry and Emergency hotline)
 *    - Email Support: info@urovita.in, Website: www.urovita.in
 * 
 * 5. File Source: src/pages/PatientCare.jsx
 *    - Health Packages: Basic Urology (₹1,499), Comprehensive Prostate (₹2,499), Stone Prevention (₹1,999)
 *    - Cashless Insurance TPA Partners: Star Health, HDFC ERGO, ICICI Lombard, NHA Ayushman Bharat, SBI General, Bajaj Allianz TPA, Religare (Care), Max Bupa (Niva Bupa)
 *    - Pre-Operative Guidelines: PAC tests, NBM state for 6-8 hours, stop blood thinners like aspirin
 *    - Post-Operative Guidelines: Fiber-rich foods, meds, drink 3L water, avoid heavy lifting for 3-4 weeks
 *    - Admission & Billing: Report 2 hours early, submit authorization papers 24 hours prior
 *    - Visitor Rules: Max 1 attendant at night, visiting hours 4-6 PM, no outside food, absolute silence
 * 
 * 6. File Source: src/pages/Home.jsx
 *    - Testimonials: Rajesh Kumar (kidney stone laser), Sanjay Sharma (father HoLEP), Amit Sen (transparent pricing, caring staff)
 *    - FAQs: Kidney stone symptoms, laser surgery safety (HoLEP/RIRS), recovery times, emergency care availability
 */

import { treatmentsData } from '../data/treatments';

export interface KnowledgeChunk {
  id: string;
  topic: "treatment" | "doctor" | "faq" | "hospital-info" | "technology" | "trust" | "stats";
  title: string;
  content: string;
  keywords: string[];
}

let cachedKnowledgeBase: KnowledgeChunk[] | null = null;

export function getKnowledgeBase(): KnowledgeChunk[] {
  if (cachedKnowledgeBase) {
    return cachedKnowledgeBase;
  }

  const chunks: KnowledgeChunk[] = [];

  // 1. Add Treatments (from src/data/treatments.js)
  treatmentsData.forEach((t) => {
    // Main overview chunk
    chunks.push({
      id: `treatment-${t.slug}`,
      topic: "treatment",
      title: t.title,
      content: `${t.title}: ${t.tagline}. ${t.description} ${t.overview} Symptoms include: ${t.symptoms.join(', ')}.`,
      keywords: [
        t.slug,
        t.title.toLowerCase(),
        ...t.slug.split('-'),
        "ilaj", "upchar", "symptoms", "lakshan", "treatment", "cure", "pain", "dard"
      ]
    });

    // Procedures chunk
    const procText = t.procedures.map(p => `${p.name}: ${p.details}`).join('. ');
    chunks.push({
      id: `treatment-${t.slug}-procedures`,
      topic: "technology",
      title: `${t.title} Procedures & Technology`,
      content: `Procedures offered for ${t.title}: ${procText}. Recovery detail: ${t.recovery}`,
      keywords: [
        t.slug, "procedure", "surgery", "operation", "laser", "dusting", "rirs", "holep", "pcnl", "eswl", "turp", "vieu", "turbt",
        "laser surgery", "laser urology", "recovery", "downtime", "stitch", "incision"
      ]
    });

    // Treatment specific FAQs
    t.faqs.forEach((faq, idx) => {
      chunks.push({
        id: `treatment-${t.slug}-faq-${idx}`,
        topic: "faq",
        title: `${t.title} FAQ: ${faq.q}`,
        content: `Question: ${faq.q} Answer: ${faq.a}`,
        keywords: [
          t.slug, "faq", "question", "answer", "sawaal", "jawaab",
          ...faq.q.toLowerCase().split(' ').filter(w => w.length > 3)
        ]
      });
    });
  });

  // 2. Add Doctor Profile (from src/pages/About.jsx)
  chunks.push({
    id: "doctor-harprit-singh",
    topic: "doctor",
    title: "Dr. Harprit Singh (Urologist)",
    content: "Dr. Harprit Singh is a trusted Urologist and Andrologist in Sakchi, Jamshedpur with over 30 years of clinical experience. He completed MS in General Surgery and DNB in Urology. He practices at Urovita Hospital, Sakchi, Jamshedpur, offering super-specialist consultations for kidney stones, prostate care, laser urology, and male infertility.",
    keywords: [
      "doctor", "urologist", "harprit", "singh", "dr", "dr.", "credentials", "experience", "qualification",
      "specialist", "andrologist", "consultant", "urology doctor", "fees", "timings"
    ]
  });

  // 3. Add Hospital Info & Location (from src/pages/Contact.jsx & Footer.jsx)
  chunks.push({
    id: "hospital-general-info",
    topic: "hospital-info",
    title: "Urovita Hospital Details, Address & Timings",
    content: "Urovita Hospital is Jamshedpur's premier dedicated urology care center located at: New No. 23, Old No. 11, Near Dhatkidih Market, Sakchi, Jamshedpur, Jharkhand - 831001. Admission inquiry and general phone call/WhatsApp: +91 98765 43210. Emergency Hotline: +91 98765 43210. Email support: info@urovita.in. Website: www.urovita.in. The hospital operates 24x7 for emergencies and critical care.",
    keywords: [
      "address", "location", "sakchi", "jamshedpur", "jharkhand", "dhatkidih", "where", "phone", "whatsapp",
      "number", "email", "contact", "timings", "hours", "map", "emergency number", "phone number", "hospital location"
    ]
  });

  // 4. Add Facilities (from src/pages/Facilities.jsx)
  chunks.push({
    id: "hospital-facilities",
    topic: "technology",
    title: "Urovita Hospital Facilities & Infrastructure",
    content: "Urovita Hospital features state-of-the-art facilities: 1) Modular Operation Theatre with laminar airflow filtration. 2) Advanced ICU & HDU units with ventilators and bedside monitoring. 3) Holmium Laser & Dusting Setup for stone and prostate treatments. 4) In-house Diagnostics & Pathology Lab (uroflowmetry, ultrasound, blood analysis). 5) 24x7 Emergency Ward for renal colic or urinary retention. 6) Premium Private Rooms, semi-private, and general wards.",
    keywords: [
      "facility", "facilities", "icu", "hdu", "operation", "theatre", "ot", "laser", "lab", "pathology",
      "emergency", "room", "ward", "private room", "bed", "ventilator", "suicide", "resuscitation", "monitoring"
    ]
  });

  // 5. Add Health Packages (from src/pages/PatientCare.jsx)
  chunks.push({
    id: "health-packages",
    topic: "stats",
    title: "Preventative Urology Health Packages & Prices",
    content: "Urovita offers 3 curated health packages: 1) Basic Urology Screening (₹1,499) - includes Urologist Consultation, Urine Routine, Serum Creatinine, and Ultrasound KUB. 2) Comprehensive Prostate Screening (₹2,499) - includes Consultation, PSA Test, Uroflowmetry Test, Ultrasound Prostate/KUB, and Post-void Residual Volume check. 3) Stone Prevention & Metabolic Package (₹1,999) - includes Consultation, Serum Uric Acid & Calcium, Urine Chemistry, Ultrasound KUB, and Dietary Counselling.",
    keywords: [
      "package", "health package", "price", "cost", "screening", "checkup", "test", "basic", "prostate", "stone prevention",
      "psa", "uroflowmetry", "ultrasound", "kidney checkup", "fees"
    ]
  });

  // 6. Add Cashless Insurance & TPAs (from src/pages/PatientCare.jsx)
  chunks.push({
    id: "insurance-partners",
    topic: "trust",
    title: "Cashless Insurance Partners & TPA List",
    content: "Urovita Hospital provides cashless treatment facilities with major insurance providers and TPAs, including: Star Health Insurance, HDFC ERGO General, ICICI Lombard Health, NHA Ayushman Bharat, SBI General Insurance, Bajaj Allianz TPA, Religare Health (Care), and Max Bupa (Niva Bupa). For pre-authorizations, please visit the Cashless Helpdesk or contact +91 98765 43210 at least 24 hours prior.",
    keywords: [
      "insurance", "tpa", "cashless", "claim", "star health", "hdfc", "icici", "ayushman", "bharat", "religare",
      "sbi", "bajaj", "niva bupa", "max bupa", "tpa desk", "pre-auth", "cashless treatment"
    ]
  });

  // 7. Add Patient Guidelines (from src/pages/PatientCare.jsx)
  chunks.push({
    id: "patient-guidelines",
    topic: "hospital-info",
    title: "Patient Guidelines (Admission, Pre-op, Post-op & Visitors)",
    content: "1) Pre-op: Undergo PAC checks, do not consume food/water 6-8 hours before (NBM state), and stop blood thinners like aspirin under urologist instructions. 2) Post-op: Eat soft and fiber-rich foods, take prescribed medicines, drink 3L water, avoid lifting for 3-4 weeks. 3) Admission: Report 2 hours prior with ID, prescription and files. 4) Visitors: 1 attendant at night in private rooms, general visiting hours are 4-6 PM. Silence must be maintained.",
    keywords: [
      "instructions", "guidelines", "pre-operative", "post-operative", "visitor", "attendant", "rules", "admission",
      "before surgery", "after surgery", "diet", "water", "aspirin", "blood thinner", "visiting hours"
    ]
  });

  // 8. Add Testimonials & Accreditations (from src/pages/Home.jsx & About.jsx)
  chunks.push({
    id: "hospital-trust-points",
    topic: "trust",
    title: "Urovita Trust Points, Reviews & Accreditations",
    content: "Urovita Hospital is NABH Accredited, ISO 9001:2015 Quality Certified, and NABL Laboratory Approved. Highly rated by patients: Rajesh Kumar reports a completely painless laser stone treatment; Sanjay Sharma's father underwent HoLEP for enlarged prostate and recovered within 24 hours; Amit Sen recommends the hospital for transparent pricing and caring nursing staff.",
    keywords: [
      "trust", "review", "testimonial", "accreditation", "nabh", "iso", "nabl", "rajesh", "sanjay", "amit",
      "painless", "success rate", "rating", "best urology", "jamshedpur review"
    ]
  });

  // 9. Add Homepage General FAQs (from src/pages/Home.jsx)
  chunks.push({
    id: "faq-stone-symptoms",
    topic: "faq",
    title: "FAQ: What are the common symptoms of kidney stones?",
    content: "Kidney stone symptoms include sudden, severe pain in the back or side, pain radiating to the lower abdomen/groin, painful urination, pink/red/brown urine, nausea, and vomiting.",
    keywords: ["faq", "stone", "symptom", "kidney stone symptoms", "dard", "pathri", "pain", "radiating"]
  });

  chunks.push({
    id: "faq-laser-safety",
    topic: "faq",
    title: "FAQ: Is robotic or laser surgery safe for urology procedures?",
    content: "Yes, advanced laser surgeries like HoLEP (for prostate) and RIRS (for stones) are extremely safe, minimally invasive, cause less bleeding and pain, and allow rapid hospital discharge (usually within 24 hours).",
    keywords: ["faq", "safety", "laser", "surgery", "safe", "robotic", "holeg", "holep", "rirs", "minimally invasive"]
  });

  chunks.push({
    id: "faq-laser-recovery",
    topic: "faq",
    title: "FAQ: How long is the recovery time after urological laser surgery?",
    content: "For laser and endourological procedures, patients are typically discharged within 24 hours and can resume light daily activities in 2-3 days, with complete recovery in about a week.",
    keywords: ["faq", "recovery", "discharge", "how long", "time", "days", "activities", "rest"]
  });

  chunks.push({
    id: "faq-emergency-availability",
    topic: "faq",
    title: "FAQ: Do you provide 24x7 emergency urology care?",
    content: "Yes, Urovita Hospital provides 24x7 emergency care, ICU access, and emergency diagnostics for acute conditions like severe kidney stone colic or acute urinary retention.",
    keywords: ["faq", "emergency", "24x7", "night", "open", "icu", "critical care", "urinary retention", "pain help"]
  });

  // Add some transliterated Hindi keywords to aid retrieval
  chunks.forEach(chunk => {
    // Add common Hindi equivalent keywords
    if (chunk.id.includes("stone")) {
      chunk.keywords.push("pathri", "patthar", "kidney stone", "garda", "gurde ki pathri");
    }
    if (chunk.id.includes("prostate")) {
      chunk.keywords.push("gadood", "gland", "prostate enlargement", "peshab me rukavat");
    }
    if (chunk.id.includes("doctor")) {
      chunk.keywords.push("dr", "vaidya", "chikitsak", "fees", "appointment");
    }
    if (chunk.id.includes("location") || chunk.id.includes("info")) {
      chunk.keywords.push("kahan", "patta", "address", "phone number", "hospital ka address");
    }
    if (chunk.id.includes("emergency")) {
      chunk.keywords.push("aapatkalin", "24 ghante", "timings");
    }
  });

  cachedKnowledgeBase = chunks;
  return chunks;
}

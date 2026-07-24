import { Zap, Shield, Activity, Award, CheckCircle, HelpCircle } from 'lucide-react';

export const treatmentsData = [
  {
    slug: 'kidney-stones',
    title: 'Kidney Stones Treatment',
    short: 'Advanced laser & endoscopic treatment for stones',
    iconName: 'Zap',
    tagline: 'Precision laser treatments for pain-free stone removal',
    description: 'Specialised care and advanced laser & endoscopic treatments for all types and sizes of kidney stones, ensuring minimal discomfort and rapid recovery.',
    overview: 'Kidney stones are hard deposits made of minerals and salts that form inside your kidneys. They can affect any part of your urinary tract and can be extremely painful. At Urovita, we employ advanced diagnostic imaging and cutting-edge minimally invasive treatment options to dissolve or remove stones effectively without open surgery.',
    symptoms: [
      'Severe, sharp pain in the side and back, below the ribs',
      'Pain that radiates to the lower abdomen and groin',
      'Pain or burning sensation while urinating',
      'Pink, red or brown urine, or cloudy/foul-smelling urine',
      'Persistent need to urinate, or urinating more often than usual',
      'Nausea and vomiting, sometimes accompanied by fever and chills'
    ],
    procedures: [
      {
        name: 'RIRS (Retrograde Intrarenal Surgery)',
        details: 'A highly advanced endoscopic procedure using a flexible ureteroscope and Holmium laser to dust stones inside the kidney without any incisions.'
      },
      {
        name: 'URS (Ureteroscopy)',
        details: 'An endoscopic procedure to treat stones located in the ureter using a semi-rigid scope and laser energy.'
      },
      {
        name: 'PCNL (Percutaneous Nephrolithotomy)',
        details: 'A minimally invasive procedure for large or complex kidney stones (greater than 2cm) through a tiny keyhole in the back.'
      },
      {
        name: 'ESWL (Extracorporeal Shock Wave Lithotripsy)',
        details: 'A non-invasive treatment that uses high-energy acoustic shock waves to break kidney stones into small particles that can pass naturally.'
      }
    ],
    recovery: 'Most patient discharge occurs within 24 hours of endoscopic laser procedures (RIRS/URS). Normal light activities can be resumed in 2-3 days, and full recovery is typically achieved within a week. High fluid intake is advised to flush out residual stone dust.',
    faqs: [
      {
        q: 'How can I prevent kidney stones from recurring?',
        a: 'Staying well-hydrated is key. Drink at least 3-4 liters of water daily, reduce dietary sodium/salt, limit animal protein, and consult our specialists for a metabolic evaluation to customize your diet.'
      },
      {
        q: 'Is laser kidney stone surgery painful?',
        a: 'The procedure is performed under general or spinal anesthesia, so you will feel no pain. Post-procedure discomfort is minimal and managed effectively with oral pain relievers.'
      }
    ]
  },
  {
    slug: 'prostate-care',
    title: 'Prostate Care',
    short: 'Diagnosis & treatment for enlarged prostate (LEP) & more',
    iconName: 'Shield',
    tagline: 'Comprehensive therapies for benign and complex prostate conditions',
    description: 'Comprehensive diagnosis and advanced treatments for benign prostatic hyperplasia (BPH), prostatitis, and prostate health management.',
    overview: 'As men age, the prostate gland naturally enlarges, a condition known as Benign Prostatic Hyperplasia (BPH). This can compress the urethra and cause bothersome urinary symptoms. Urovita offers advanced diagnostic tools including uroflowmetry and ultrasound, and features gold-standard laser therapies for surgical enlargement.',
    symptoms: [
      'Frequent or urgent need to urinate, especially at night (nocturia)',
      'Difficulty starting urination or a weak/hesitant urine stream',
      'Dribbling at the end of urination or inability to completely empty the bladder',
      'Urinary tract infections (UTIs) or sudden inability to urinate'
    ],
    procedures: [
      {
        name: 'HoLEP (Holmium Laser Enucleation of Prostate)',
        details: 'The modern gold standard for enlarged prostate. It uses a high-powered laser to cleanly enucleate the obstructing prostate tissue, suitable for any prostate size with minimal bleeding.'
      },
      {
        name: 'TURP (Transurethral Resection of the Prostate)',
        details: 'A traditional endoscopic surgical treatment where obstructing prostate tissue is shaved away using electrical current.'
      },
      {
        name: 'Medical Management',
        details: 'Tailored drug therapies (alpha-blockers, 5-ARIs) to relax the prostate muscles or shrink the gland in early-stage enlargement.'
      }
    ],
    recovery: 'HoLEP patients experience significantly shorter catheterization times (usually under 24 hours) and stay only one night in the hospital. Normal activities can be resumed in 1-2 weeks, avoiding heavy lifting for about a month.',
    faqs: [
      {
        q: 'Is HoLEP better than TURP?',
        a: 'Yes, HoLEP is superior for larger prostates, causes significantly less bleeding, has a shorter recovery time, and has a near-zero rate of recurrence compared to traditional TURP.'
      },
      {
        q: 'Does prostate enlargement mean I have prostate cancer?',
        a: 'No. BPH is benign and does not increase your risk of cancer. However, the symptoms can overlap, which is why a proper evaluation including a PSA blood test is essential.'
      }
    ]
  },
  {
    slug: 'laser-endourology',
    title: 'Laser & Endourology',
    short: 'Minimally invasive surgeries for faster recovery',
    iconName: 'Activity',
    tagline: 'Advanced laser procedures with zero external cuts',
    description: 'Advanced laser procedures and endourological techniques for treating urinary tract conditions with minimal downtime and no external cuts.',
    overview: 'Endourology is a subspecialty where minimally invasive surgical devices and lasers are used to look inside the urinary tract and perform surgeries. This eliminates the need for large abdominal cuts, drastically reducing postoperative pain, hospital stays, and scarring.',
    symptoms: [
      'Urinary tract obstructions or strictures',
      'Bladder tumors or abnormal growths',
      'Blood in urine (hematuria)',
      'Unresolved urinary tract symptoms'
    ],
    procedures: [
      {
        name: 'Laser Lithotripsy',
        details: 'Using fiber-optic lasers to break urinary stones in the bladder, ureter, or kidney.'
      },
      {
        name: 'VIU (Visual Internal Urethrotomy)',
        details: 'An endoscopic laser procedure to treat urethral strictures (narrowing of the urinary passage).'
      },
      {
        name: 'TURBT (Transurethral Resection of Bladder Tumor)',
        details: 'An endoscopic procedure to diagnose and remove early-stage bladder tumors.'
      }
    ],
    recovery: 'Recovery is rapid. Most patients return home within 24 to 48 hours. Pain is minimal, and standard activities can usually be resumed within a few days under our clinical guidance.',
    faqs: [
      {
        q: 'What is the benefit of laser surgery over open surgery?',
        a: 'Laser surgery involves no external incisions, leading to minimal pain, negligible blood loss, faster healing, shorter hospital stays, and a lower risk of infection.'
      }
    ]
  },
  {
    slug: 'uro-oncology',
    title: 'Uro Oncology',
    short: 'Advanced diagnosis & treatment for urinary tract cancers',
    iconName: 'Award',
    tagline: 'Expert multidisciplinary care for urological cancers',
    description: 'Specialized multidisciplinary oncology care for bladder, kidney, prostate, and testicular cancers using advanced surgical oncology.',
    overview: 'Urologic oncology focuses on the treatment of cancers of the urinary tract and male reproductive system. At Urovita, we provide a compassionate, comprehensive approach combining advanced diagnostic imaging, pathology, and super-specialized oncological surgeries.',
    symptoms: [
      'Painless blood in urine (the primary warning sign for kidney/bladder cancer)',
      'A lump or mass in the abdomen or side',
      'Unexplained weight loss or persistent lower back pain',
      'Changes in testicular size or shape'
    ],
    procedures: [
      {
        name: 'Radical & Partial Nephrectomy',
        details: 'Removal of the entire kidney or just the tumorous part (nephron-sparing) for kidney cancer, performed laparoscopically.'
      },
      {
        name: 'Radical Prostatectomy',
        details: 'Surgical removal of the prostate gland for localized prostate cancer.'
      },
      {
        name: 'Radical Cystectomy',
        details: 'Removal of the urinary bladder for muscle-invasive bladder cancer, followed by urinary diversion.'
      }
    ],
    recovery: 'Oncology surgeries are major procedures. Laparoscopic approaches reduce recovery times to 5-7 days in-hospital. Comprehensive post-operative care and rehabilitation are provided to ensure a safe transition home.',
    faqs: [
      {
        q: 'Is hematuria (blood in urine) always a sign of cancer?',
        a: 'No. Hematuria is more commonly caused by infections, stones, or enlarged prostate. However, because it is the primary symptom of bladder and kidney cancers, it must always be immediately evaluated by a urologist.'
      }
    ]
  },
  {
    slug: 'male-infertility',
    title: 'Male Infertility Treatment',
    short: 'Complete evaluation & treatment for male infertility',
    iconName: 'CheckCircle',
    tagline: 'Personalised medical and surgical options for reproductive health',
    description: 'Compassionate and expert evaluation, diagnostics, and advanced medical/surgical solutions for male reproductive health and conception.',
    overview: 'Male infertility accounts for nearly half of all infertility cases. It can arise due to structural abnormalities, hormonal imbalances, genetic factors, or lifestyle issues. Urovita provides a private, supportive environment for couples, offering complete semen diagnostics and microsurgical corrective procedures.',
    symptoms: [
      'Inability to conceive a child after one year of regular, unprotected intercourse',
      'Problems with sexual function (e.g. difficulty with ejaculation, reduced sexual desire)',
      'Pain, swelling, or a lump in the testicular area',
      'Abnormal semen analysis parameters'
    ],
    procedures: [
      {
        name: 'Microsurgical Varicocelectomy',
        details: 'A high-precision microsurgical procedure to tie off swollen veins (varicoceles) in the scrotum, improving sperm count and quality.'
      },
      {
        name: 'Micro-TESE / TESA',
        details: 'Microsurgical testicular sperm extraction techniques for men with azoospermia (zero sperm in ejaculate) for use in IVF/ICSI.'
      },
      {
        name: 'Medical & Hormonal Therapy',
        details: 'Correcting hormonal imbalances and optimizing sperm parameters through targeted medications.'
      }
    ],
    recovery: 'Microsurgical outpatient procedures allow discharge on the same day. Normal light desk work can resume in 2 days, and physical strain is avoided for 2 weeks.',
    faqs: [
      {
        q: 'Can varicoceles cause infertility?',
        a: 'Yes, varicoceles can cause increased testicular temperature and pooling of blood, which impairs sperm production and quality. Microsurgical repair can significantly improve fertility outcomes.'
      }
    ]
  },
  {
    slug: 'general-urology',
    title: 'General Urology',
    short: 'All routine urology problems with expert consultation',
    iconName: 'HelpCircle',
    tagline: 'Expert care for daily urological health and wellness',
    description: 'Diagnosis and treatment for common urological issues, urinary tract infections (UTIs), incontinence, and outpatient clinical consultations.',
    overview: 'General urology covers standard disorders of the bladder, kidneys, ureters, and male genitalia. We provide quick and effective clinical care for everyday issues like recurrent urinary infections, painful urination, bladder control issues, and minor day-care surgical procedures.',
    symptoms: [
      'Pain or burning sensation when urinating',
      'Frequent urge to urinate without success',
      'Accidental leakage of urine (incontinence)',
      'Pain or swelling in the genitals'
    ],
    procedures: [
      {
        name: 'UTI Diagnostic & Therapy',
        details: 'Urine culture analysis and targeted antibiotic therapies for chronic, recurrent urinary tract infections.'
      },
      {
        name: 'Diagnostic Cystoscopy',
        details: 'A simple outpatient procedure using a tiny camera to inspect the lining of the bladder and urethra.'
      },
      {
        name: 'Day-care Procedures',
        details: 'Standard urological procedures like circumcision, vasectomy, frenuloplasty, and double-J (DJ) stent insertions/removals.'
      }
    ],
    recovery: 'Most general urology procedures are outpatient or day-care, allowing you to return home the same day. Recovery times range from immediate (for UTIs) to 2-5 days for minor surgeries.',
    faqs: [
      {
        q: 'Why do I keep getting recurrent UTIs?',
        a: 'Recurrent UTIs can result from anatomical issues, kidney stones, bladder emptying problems, or habits. A thorough urological screening is necessary to identify the root cause and prescribe a preventative plan.'
      }
    ]
  }
];

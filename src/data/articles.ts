export interface Article {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: 'Fundamentals' | 'Comparisons' | 'Conditions' | 'Preparation';
  readTime: string;
  publishDate: string;
  excerpt: string;
  imageKey: string;
  imageAlt: string;
  featured?: boolean;
  sections: {
    heading?: string;
    paragraphs?: string[];
    bullets?: string[];
    quote?: string;
  }[];
  relatedSlugs: string[];
}

export const ARTICLES: Article[] = [
  {
    slug: 'what-is-fibroscan',
    title: 'What Is a FibroScan Test?',
    seoTitle: 'What Is a FibroScan Test? | Tricity Fibroscan Diagnostic',
    metaDescription:
      'Learn what a FibroScan test is, how transient elastography assesses liver stiffness and fatty change, and why clinicians may recommend it.',
    category: 'Fundamentals',
    readTime: '4 min read',
    publishDate: '2026-12-24',
    excerpt:
      'An accessible guide to ultrasound-based liver stiffness and steatosis assessment—how it works externally, what it helps clinicians observe, and its clinical limits.',
    imageKey: 'liver-anatomy',
    imageAlt: 'Editorial anatomical illustration of the human liver on warm ivory paper',
    featured: true,
    relatedSlugs: ['fibroscan-vs-ultrasound', 'what-is-liver-stiffness', 'how-to-prepare-for-fibroscan'],
    sections: [
      {
        paragraphs: [
          'FibroScan is an advanced, non-invasive diagnostic test that measures liver stiffness and fat content using ultrasound-based technology. It helps doctors assess conditions such as fatty liver, liver fibrosis, cirrhosis, and chronic liver disease — without surgery or liver biopsy in many routine assessment pathways.',
          'Rather than capturing a cross-sectional picture like a conventional camera scan, FibroScan uses Vibration-Controlled Transient Elastography (VCTE™) to measure how quickly a gentle mechanical pulse travels through liver tissue. Healthy liver tissue tends to be softer and more elastic, whereas tissue affected by scarring generally becomes stiffer.',
        ],
        quote:
          'Quantitative liver measurements are most meaningful when interpreted by a qualified clinician alongside medical history, blood tests, and imaging.',
      },
      {
        heading: 'Two Key Concepts: Stiffness and Attenuation',
        paragraphs: [
          'Depending on the installed device configuration and enabled features, a FibroScan examination can offer two complementary parameters:',
        ],
        bullets: [
          'Liver stiffness (E, measured in kPa): Assists clinicians in assessing tissue elasticity related to fibrosis or cirrhosis.',
          'Controlled Attenuation Parameter (CAP™, measured in dB/m): Available on compatible configurations (such as mini+ 430 systems with CAP™ enabled) to aid in assessing fatty change (steatosis) within the liver.',
        ],
      },
      {
        heading: 'Why Doctors Often Consider FibroScan',
        paragraphs: [
          'Because the probe rests externally against the skin over the right rib cage, there are no needles, no incisions, and no radiation exposure. Measurements typically take only a few minutes once you are comfortably positioned.',
          'It is important to remember that FibroScan is an assessment aid—it does not replace a full medical consultation, blood panel, or specialist evaluation, and a liver biopsy may still be necessary in specific clinical situations.',
        ],
      },
    ],
  },
  {
    slug: 'fibroscan-vs-ultrasound',
    title: 'FibroScan vs Ultrasound: How Do They Differ?',
    seoTitle: 'FibroScan vs Ultrasound | Liver Health Guide Mohali',
    metaDescription:
      'Compare FibroScan transient elastography and routine abdominal ultrasound—understand what each test observes and why doctors often use both.',
    category: 'Comparisons',
    readTime: '5 min read',
    publishDate: '2026-12-24',
    excerpt:
      'Routine ultrasound shows the liver’s visual appearance and surrounding organs. FibroScan focuses on measuring tissue stiffness and fat attenuation.',
    imageKey: 'concept-wave',
    imageAlt: 'Conceptual editorial artwork showing gentle acoustic wave ripples moving toward a liver silhouette',
    featured: true,
    relatedSlugs: ['what-is-fibroscan', 'fibroscan-for-fatty-liver', 'understanding-liver-fibrosis'],
    sections: [
      {
        paragraphs: [
          'Patients in Mohali and across the Tricity are often puzzled when their doctor recommends a FibroScan after they have already had a routine abdominal ultrasound. Although both rely on ultrasound physics, they answer very different clinical questions.',
        ],
      },
      {
        heading: 'What a Routine Abdominal Ultrasound Shows',
        paragraphs: [
          'Standard greyscale ultrasound creates real-time images of internal structures. It helps doctors inspect liver size and contours, gallstones, bile ducts, cysts, fluid, or visible masses, and gives a visual impression of whether the liver appears brighter (echogenic), which can suggest fatty change.',
        ],
      },
      {
        heading: 'What FibroScan Adds',
        paragraphs: [
          'FibroScan does not generate an anatomical picture of every organ in the abdomen. Instead, it produces quantitative measurements of liver stiffness (and, on compatible models, CAP™ attenuation for steatosis). This helps physicians gauge whether tissue elasticity has changed over time or whether closer hepatology follow-up may be helpful.',
        ],
        bullets: [
          'Routine ultrasound excels at structural anatomy and screening nearby organs.',
          'FibroScan focuses specifically on liver elasticity (stiffness) and optional fat attenuation.',
          'Doctors frequently combine both tests with liver function blood tests (LFTs) for a fuller clinical picture.',
        ],
      },
      {
        heading: 'Which Test Do You Need?',
        paragraphs: [
          'Neither investigation universally replaces the other. Your physician or gastroenterologist will recommend the right combination based on your symptoms, lab findings, and medical history.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-liver-fibrosis',
    title: 'Understanding Liver Fibrosis and Scarring',
    seoTitle: 'Understanding Liver Fibrosis | Tricity Fibroscan Diagnostic',
    metaDescription:
      'A calm, medically responsible explanation of liver fibrosis, how scarring develops over time, and how liver stiffness assessment supports follow-up.',
    category: 'Conditions',
    readTime: '5 min read',
    publishDate: '2026-12-24',
    excerpt:
      'Fibrosis reflects the liver’s healing response to ongoing irritation. Early awareness helps doctors monitor health and address underlying causes thoughtfully.',
    imageKey: 'fibrosis-tissue',
    imageAlt: 'Calm editorial cross-section artwork comparing healthy smooth liver tissue and structured fibrotic webbing',
    relatedSlugs: ['what-is-liver-stiffness', 'what-is-fibroscan', 'fibroscan-for-fatty-liver'],
    sections: [
      {
        paragraphs: [
          'The liver performs hundreds of vital metabolic functions every day and possesses a remarkable capacity to repair itself. When liver cells experience repeated irritation or inflammation over months or years, the body lays down extra connective tissue—a process known as liver fibrosis.',
        ],
      },
      {
        heading: 'Common Underlying Factors',
        paragraphs: [
          'Healthcare professionals may investigate for fibrosis in patients living with any of the following conditions:',
        ],
        bullets: [
          'Fatty liver disease or metabolic health factors including obesity and type 2 diabetes',
          'Long-term alcohol-related liver stress (alcoholic liver disease)',
          'Chronic viral hepatitis B or hepatitis C',
          'Other chronic inflammatory, autoimmune, or medication-related liver problems',
        ],
      },
      {
        heading: 'Fibrosis vs Cirrhosis',
        paragraphs: [
          'Mild to moderate fibrosis may cause no noticeable symptoms at all, which is why proactive clinical assessment can be so valuable. When scarring becomes extensive and alters normal liver architecture over a long period, clinicians refer to this advanced stage as cirrhosis.',
          'Non-invasive liver stiffness measurement helps doctors stratify risk, refine specialist referral pathways, and monitor whether management strategies are helping stabilise liver health over time.',
        ],
      },
    ],
  },
  {
    slug: 'fibroscan-for-fatty-liver',
    title: 'Understanding Fatty Liver and Steatosis Assessment',
    seoTitle: 'FibroScan for Fatty Liver | Mohali Liver Health Guide',
    metaDescription:
      'Discover how fatty liver (hepatic steatosis) is evaluated, the role of CAP™ measurement on compatible FibroScan devices, and next steps with your doctor.',
    category: 'Conditions',
    readTime: '4 min read',
    publishDate: '2026-12-24',
    excerpt:
      'Fatty liver often develops quietly without discomfort. Understanding steatosis—and whether fibrosis is also present—guides sensible clinical follow-up.',
    imageKey: 'fatty-liver',
    imageAlt: 'Translucent 3D editorial illustration depicting delicate golden droplets inside liver cellular architecture',
    relatedSlugs: ['understanding-cap-measurement', 'fibroscan-vs-ultrasound', 'understanding-liver-fibrosis'],
    sections: [
      {
        paragraphs: [
          'Fatty liver (hepatic steatosis) occurs when excess fat accumulates inside liver cells. It is increasingly noticed during routine health check-ups, often linked with sedentary routines, metabolic changes, elevated body weight, or alcohol exposure.',
        ],
      },
      {
        heading: 'Why Assessing Stiffness Matters Alongside Fat',
        paragraphs: [
          'Having fat in the liver is only part of the clinical story. Doctors also want to know whether ongoing fatty change is accompanied by inflammation or early scarring (fibrosis). On compatible FibroScan configurations, measuring both CAP™ attenuation and liver stiffness in a single session gives clinicians broader context.',
        ],
      },
      {
        heading: 'Practical Follow-Up With Your Physician',
        paragraphs: [
          'Because fatty liver can improve when underlying contributors are addressed early, clinicians often use periodic evaluation to encourage consistent lifestyle care, nutrition adjustments, activity planning, and targeted medical monitoring where required.',
          'Always consult your doctor before making dietary, medication, or exercise changes based on any diagnostic report.',
        ],
      },
    ],
  },
  {
    slug: 'how-to-prepare-for-fibroscan',
    title: 'How to Prepare for a FibroScan Examination',
    seoTitle: 'How to Prepare for FibroScan | Patient Guide Mohali',
    metaDescription:
      'Practical patient guidance before a FibroScan visit, including why fasting instructions may apply, clothing tips, and what to bring along.',
    category: 'Preparation',
    readTime: '3 min read',
    publishDate: '2026-12-24',
    excerpt:
      'Simple practical tips to ensure a comfortable visit—while remembering to confirm the centre’s exact fasting protocol prior to your appointment.',
    imageKey: 'liver-hero',
    imageAlt: 'Calm editorial architectural still life representing liver health assessment preparation',
    relatedSlugs: ['what-is-fibroscan', 'what-is-liver-stiffness', 'fibroscan-vs-ultrasound'],
    sections: [
      {
        paragraphs: [
          'A FibroScan appointment requires minimal disruption to your day, yet a few thoughtful steps help support smooth, comfortable measurements.',
        ],
      },
      {
        heading: 'Confirm Fasting Instructions First',
        paragraphs: [
          'Recent meals can temporarily increase blood flow to the liver and subtly influence stiffness values. Because fasting windows and water allowances should be tailored to individual health needs (especially for patients managing diabetes), please confirm the centre’s exact preparation protocol when booking at +91 84276 43831.',
        ],
      },
      {
        heading: 'What to Wear and Bring',
        bullets: [
          'Wear comfortable, loose-fitting clothing that allows easy access to the upper right side of your abdomen and rib cage.',
          'Bring prior liver function blood reports, ultrasound results, or your doctor’s referral note if available.',
          'Let the clinical staff know if you have an implanted cardiac device, are pregnant, or experience abdominal discomfort before the scan begins.',
        ],
      },
    ],
  },
  {
    slug: 'what-is-liver-stiffness',
    title: 'What Is Liver Stiffness?',
    seoTitle: 'What Is Liver Stiffness? | FibroScan Education',
    metaDescription:
      'A clear explanation of what liver stiffness means, why kilopascals (kPa) are used in transient elastography, and factors that can affect readings.',
    category: 'Fundamentals',
    readTime: '4 min read',
    publishDate: '2026-12-24',
    excerpt:
      'Tissue elasticity offers an indirect window into liver health—here is why clinicians evaluate stiffness carefully alongside other clinical clues.',
    imageKey: 'concept-wave',
    imageAlt: 'Abstract botanical green and champagne illustration of acoustic shear wave propagation',
    relatedSlugs: ['understanding-liver-fibrosis', 'what-is-fibroscan', 'understanding-cap-measurement'],
    sections: [
      {
        paragraphs: [
          'Just as skin and muscle naturally feel supple when healthy, healthy liver tissue exhibits soft elasticity. Using Vibration-Controlled Transient Elastography, a FibroScan probe emits a gentle mechanical vibration and tracks the speed of the resulting shear wave passing through a small region of liver tissue.',
        ],
      },
      {
        heading: 'Why Context Always Matters',
        paragraphs: [
          'The shear wave velocity is converted into a stiffness measurement expressed in kilopascals (kPa). While higher stiffness values are often associated with greater fibrosis or scarring, stiffness is not exclusively caused by scarring.',
        ],
        bullets: [
          'Recent food intake before the scan can transiently elevate values.',
          'Acute liver inflammation, congestion, or bile duct obstruction may influence readings.',
          'Only a qualified physician can connect the measurement with your full clinical history.',
        ],
      },
    ],
  },
  {
    slug: 'understanding-cap-measurement',
    title: 'Understanding CAP™ Measurement',
    seoTitle: 'Understanding CAP™ Measurement | Fatty Liver Assessment',
    metaDescription:
      'Learn what the Controlled Attenuation Parameter (CAP™) measures on compatible FibroScan devices and how clinicians use it in fatty liver follow-up.',
    category: 'Fundamentals',
    readTime: '4 min read',
    publishDate: '2026-12-24',
    excerpt:
      'How ultrasound wave attenuation helps compatible FibroScan systems assist physicians in assessing fatty change in the liver.',
    imageKey: 'fatty-liver',
    imageAlt: '3D editorial sculpture depicting liver cellular structure and golden lipid droplets',
    relatedSlugs: ['fibroscan-for-fatty-liver', 'what-is-liver-stiffness', 'fibroscan-vs-ultrasound'],
    sections: [
      {
        paragraphs: [
          'CAP™ stands for Controlled Attenuation Parameter. On compatible Echosens FibroScan configurations (such as mini+ 430 systems with the CAP™ feature enabled), it measures how rapidly ultrasound energy diminishes (attenuates) as it passes through liver tissue.',
        ],
      },
      {
        heading: 'How Fat Changes Ultrasound Attenuation',
        paragraphs: [
          'When extra fat droplets are present inside liver cells, ultrasound waves scatter and lose strength differently compared with lean liver tissue. Expressed in decibels per metre (dB/m), CAP™ offers physicians an objective reference to aid in assessing steatosis.',
        ],
      },
      {
        heading: 'Before Booking: Confirm Feature Availability',
        paragraphs: [
          'Because Echosens offers both the mini 430 (VCTE™ stiffness assessment) and mini+ 430 (which adds CAP™ steatosis assessment), please confirm with Tricity Fibroscan Diagnostic when scheduling whether CAP™ reporting is enabled on your examination.',
        ],
      },
    ],
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(slugs: string[]): Article[] {
  return slugs.map((s) => ARTICLES.find((a) => a.slug === s)).filter((a): a is Article => Boolean(a));
}

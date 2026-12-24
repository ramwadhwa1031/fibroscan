export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Overview' | 'Preparation & Visit' | 'Clinical Scope' | 'Booking';
}

export const FAQS: FAQItem[] = [
  {
    id: 'what-is-fibroscan',
    question: 'What is a FibroScan test?',
    answer:
      'FibroScan is an advanced, non-invasive test that measures liver stiffness and fat content using ultrasound-based technology. It helps doctors assess fatty liver, liver fibrosis, cirrhosis, and chronic liver disease without surgery or liver biopsy.',
    category: 'Overview',
  },
  {
    id: 'what-does-it-measure',
    question: 'What does FibroScan measure?',
    answer:
      'Using our FibroScan mini+ 430 system, it measures liver stiffness via VCTE (to evaluate tissue elasticity) and liver fat content via CAP (to evaluate steatosis).',
    category: 'Overview',
  },
  {
    id: 'is-it-painful',
    question: 'Is FibroScan painful?',
    answer:
      'No. A handheld probe rests lightly against the skin over the right rib cage. There are no needles, incisions, or sedation—only a gentle tapping sensation on the skin.',
    category: 'Preparation & Visit',
  },
  {
    id: 'do-i-need-to-fast',
    question: 'Do I need to fast before the test?',
    answer:
      'Fasting is commonly advised before a FibroScan because recent meals can affect stiffness readings. Please follow the guidance shared when your appointment is confirmed.',
    category: 'Preparation & Visit',
  },
  {
    id: 'how-to-book',
    question: 'How do I book a FibroScan in Mohali?',
    answer:
      'Tap any Book button to send a WhatsApp request, or call +91 84276 43831 directly. We are at Ground Floor, near Khullar Dental, Phase 11, Tarf Kumbra, Mohali 160062.',
    category: 'Booking',
  },
  {
    id: 'assess-fatty-liver',
    question: 'Can FibroScan assess fatty liver?',
    answer:
      'Compatible FibroScan systems support CAP™ (Controlled Attenuation Parameter) to aid clinicians in assessing liver steatosis (fatty change) alongside liver stiffness. Confirm with the centre that CAP™ measurement is enabled for your scheduled examination, and always interpret findings together with your doctor’s clinical review.',
    category: 'Clinical Scope',
  },
  {
    id: 'assess-liver-fibrosis',
    question: 'Can FibroScan assess liver fibrosis?',
    answer:
      'Yes. Transient elastography measures shear wave propagation speed to estimate liver stiffness, which helps clinicians assess suspected liver fibrosis and monitor progression over time. Because stiffness can also be influenced by inflammation, congestion, recent meals, or other factors, results must be interpreted by a qualified clinician.',
    category: 'Clinical Scope',
  },
  {
    id: 'vs-ultrasound',
    question: 'Is FibroScan different from a standard ultrasound?',
    answer:
      'A standard abdominal ultrasound produces visual images of liver structure, size, cysts, stones, or echogenicity. FibroScan uses vibration-controlled transient elastography to quantify liver stiffness (and, on compatible models, fatty attenuation). Clinicians frequently use both investigations together as complementary tools rather than direct replacements.',
    category: 'Clinical Scope',
  },
  {
    id: 'who-may-need',
    question: 'Who may be recommended a FibroScan?',
    answer:
      'Doctors may consider a FibroScan for individuals being evaluated or monitored for cirrhosis, obesity-related metabolic risk, fatty liver disease, alcoholic liver disease, chronic hepatitis B or C, or other liver problems. Clinical suitability should always be determined by a healthcare professional.',
    category: 'Clinical Scope',
  },
  {
    id: 'where-in-mohali',
    question: 'Where can I get a FibroScan in Mohali?',
    answer:
      'Tricity Fibroscan Diagnostic is located at Ground Floor, near Khullar Dental, Phase 11, Tarf Kumbra, Sahibzada Ajit Singh Nagar (Mohali), Punjab 160062—convenient for Phase 9, Phase 10, Phase 11, Sector 65–71, Aerocity, Zirakpur, Kharar, Chandigarh, and Panchkula. Call +91 84276 43831 to confirm opening hours and appointment availability before travelling.',
    category: 'Booking',
  },
  {
    id: 'how-long-note',
    question: 'How long does the examination take?',
    answer:
      'Measurements themselves are completed quickly through the external probe. Please ask about total appointment time when confirming your slot.',
    category: 'Preparation & Visit',
  },
];

export const EQUIPMENT_FAQS: Pick<FAQItem, 'id' | 'question' | 'answer'>[] = [
  {
    id: 'equip-model',
    question: 'Which FibroScan model is shown in the centre photographs?',
    answer:
      'Photographs taken at our centre display an Echosens FibroScan mini+ startup screen with an M probe mounted on a mobile clinical trolley. Before publishing full model-specific specifications, the centre will confirm the exact variant (mini 430 vs mini+ 430) and active software options.',
  },
  {
    id: 'equip-cap',
    question: 'Is CAP™ steatosis assessment available on this unit?',
    answer:
      'The manufacturer brochure distinguishes between the FibroScan mini 430 and mini+ 430, listing CAP™ steatosis assessment under the mini+ 430 column. Because the startup screen shows "FibroScan mini+", please confirm directly with the centre whether CAP™ reporting is enabled on your appointment.',
  },
  {
    id: 'equip-probes',
    question: 'Which probes are used during an examination?',
    answer:
      'An orange-accented M probe is visible on the unit in our centre photograph. The brochure notes adaptability across body morphologies and two probe connectors. Probe selection depends on individual anatomy and available probes confirmed by the centre.',
  },
  {
    id: 'equip-readings',
    question: 'Are the sample screen images on this page actual patient results?',
    answer:
      'No. Any clinical examination reference images showing numeric values are manufacturer or educational reference visuals only and never represent results from Tricity Fibroscan Diagnostic patients.',
  },
];

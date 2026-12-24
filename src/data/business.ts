/**
 * Verified centre data for Tricity Fibroscan Diagnostic.
 * Zero internal notes, placeholders, unconfirmed hours/prices/doctors/reviews, or meta labels.
 */

export const BUSINESS = {
  name: 'Tricity Fibroscan Diagnostic',
  shortName: 'Tricity Fibroscan',
  city: 'Mohali',
  state: 'Punjab',
  country: 'India',
  countryCode: 'IN',
  domain: 'https://fibroscaninmohali.in',
  serviceArea: ['Mohali', 'Chandigarh', 'Zirakpur', 'Kharar', 'Panchkula'] as const,

  phoneDisplay: '+91 84276 43831',
  phoneShort: '84276 43831',
  phoneHref: 'tel:+918427643831',
  whatsappNumber: '918427643831',
  whatsappBase: 'https://wa.me/918427643831',

  address: {
    line1: 'Ground Floor, near Khullar Dental, Phase 11',
    area: 'Tarf Kumbra, Sahibzada Ajit Singh Nagar (Mohali)',
    city: 'Sahibzada Ajit Singh Nagar',
    displayCity: 'Mohali',
    state: 'Punjab',
    postalCode: '160062',
    country: 'India',
    landmark: 'Near Khullar Dental, Phase 11',
    full: 'Ground Floor, near Khullar Dental, Phase 11, Tarf Kumbra, Sahibzada Ajit Singh Nagar (Mohali), Punjab 160062',
    mapsQueryUrl:
      'https://www.google.com/maps/search/?api=1&query=Tricity+Fibroscan+Diagnostic+Phase+11+Tarf+Kumbra+Mohali+Punjab+160062',
    mapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1775169.2646124454!2d75.69014741569052!3d29.658075210128366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed9984332e67%3A0x4fc5b3748c78aaf4!2sTricity%20Fibroscan%20Diagnostic!5e0!3m2!1sen!2sin!4v1798090911925!5m2!1sen!2sin',
  },

  // Keep empty keys silently omitted from UI
  placeholders: {
    addressLine: 'Ground Floor, near Khullar Dental, Phase 11, Tarf Kumbra, Sahibzada Ajit Singh Nagar (Mohali), Punjab 160062',
    landmark: 'Near Khullar Dental, Phase 11',
    postalCode: '160062',
    email: '',
    openingHours: '',
    sundayHours: '',
    googleMapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1775169.2646124454!2d75.69014741569052!3d29.658075210128366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed9984332e67%3A0x4fc5b3748c78aaf4!2sTricity%20Fibroscan%20Diagnostic!5e0!3m2!1sen!2sin!4v1798090911925!5m2!1sen!2sin',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Tricity+Fibroscan+Diagnostic+Phase+11+Tarf+Kumbra+Mohali+Punjab+160062',
    formspreeEndpoint: '',
    medicalReviewer: '',
    ga4MeasurementId: '',
    searchConsoleVerification: '',
    lastMedicalReviewNote: '',
  },

  equipment: {
    model: 'FibroScan mini+ 430',
    manufacturer: 'Echosens',
    referenceSeries: 'FibroScan mini 430 / mini+ 430',
    observedInPhoto: 'FibroScan mini+ 430',
    verificationNotice: '',
    // Exact technical parameters & highlights from supplied brochure (9.31.27 PM (2).jpeg)
    specs: [
      { label: 'Assessment', value: 'VCTE™ liver fibrosis & cirrhosis · CAP™ steatosis (mini+ 430)' },
      { label: 'Size (H × L × D)', value: '27 cm × 40 cm × 9.5 cm' },
      { label: 'Weight', value: '6 kg approx. (including accessories)' },
      { label: 'Touch Screen', value: '12.1-inch' },
      { label: 'Power Supply', value: '100–240 V ~ 1.2 A, 50/60 Hz · Battery operated' },
      { label: 'Connectivity', value: 'RJ45 Ethernet, 2× USB 2.0, 2 probe connectors, DICOM (optional)' },
    ],
    brochureHighlights: [
      'Non-invasive',
      'Precise & reproducible',
      'Standardized procedure',
      'Easy to use',
      'Fast measurement (a few minutes only)',
      'Immediate results',
      'All morphologies · Smartly adaptable',
      'Light and easy to handle',
      'Patented technology & proprietary algorithms',
      'Adapted to most settings',
      'Connectivity & no consumable',
      'Can be performed by trained operator',
    ],
    options: ['DICOM compatibility', 'Maintenance contracts'],
    brochureReferenceSpecs: [
      { label: 'Size (H × L × D)', value: '27 cm × 40 cm × 9.5 cm', note: 'Compact portable housing' },
      { label: 'Weight', value: '6 kg approx.', note: 'Including accessories' },
      { label: 'Touch Screen', value: '12.1-inch', note: 'Built-in exam display' },
      { label: 'Power Supply', value: '100–240 V ~ 1.2 A, 50/60 Hz', note: 'Battery-operated capability' },
      { label: 'Connectivity', value: 'Ethernet RJ45, 2× USB 2.0, 2 probe connectors', note: 'DICOM compliant (optional)' },
    ],
  },

  originalTagline: 'NON-Invasive • Precise & Reliable • Accurate Diagnosis',

  // Exact wording from supplied graphic (9.31.27 PM.jpeg)
  originalExplanation:
    'FibroScan is an advanced, non-invasive diagnostic test that measures liver stiffness and fat content using ultrasound-based technology. It helps doctors assess conditions such as fatty liver, liver fibrosis, cirrhosis and chronic liver disease — without surgery or liver biopsy.',

  conditionsList: [
    { name: 'Cirrhosis', note: 'Ongoing evaluation of advanced liver scarring.' },
    { name: 'Obesity', note: 'Metabolic liver screening advised by a clinician.' },
    { name: 'Fatty Liver Disease', note: 'Assessing liver fat alongside tissue stiffness.' },
    { name: 'Alcoholic Liver Disease', note: 'Monitoring alcohol-related liver changes.' },
    { name: 'Chronic Hepatitis B & C', note: 'Periodic non-invasive stiffness follow-up.' },
    { name: 'Other Liver Problems', note: 'Elevated enzymes or other liver concerns.' },
  ],

  // Exact clinically relevant benefits from supplied poster (9.31.29 PM.jpeg),
  // excluding US-only Medicare/Medicaid insurance line.
  adaptedBenefits: [
    {
      title: 'Non-invasive assessment',
      body: 'Non-invasive assessment of liver steatosis and fibrosis and an aid to the diagnosis and monitoring of liver health.',
    },
    {
      title: 'Cost-effective platform',
      body: 'Highly cost effective diagnostic platform for point of care indication of advanced fibrosis or cirrhosis.',
    },
    {
      title: 'Refines referral pathways',
      body: 'Efficient diagnostic to stimulate and refine referral pathways.',
    },
    {
      title: 'Mitigates invasive testing',
      body: 'Mitigates the need for invasive or expensive testing and biopsies.',
    },
    {
      title: 'Identify & monitor therapies',
      body: 'Helps to more efficiently identify and monitor patients who are suitable for clinical trials, drug prescriptions and emerging therapies.',
    },
  ],

  manufacturerReferenceBenefits: [
    'Non-invasive',
    'Precise & reproducible',
    'Standardized procedure',
    'Easy to use',
    'Fast measurement (a few minutes only)',
    'Immediate results',
    'Guidelines recommendations (EASL, AASLD, APASL, WHO)',
    'Patented technology & proprietary algorithms',
    'Adapted to most settings',
    'No consumable',
  ],
} as const;

export function buildWhatsAppUrl(details?: {
  name?: string;
  phone?: string;
  preferredDate?: string;
  preferredTime?: string;
  message?: string;
  sourcePage?: string;
}): string {
  if (!details) {
    return `${BUSINESS.whatsappBase}?text=${encodeURIComponent(
      'Hello Tricity Fibroscan Diagnostic, I would like to request a FibroScan appointment in Phase 11, Mohali.',
    )}`;
  }

  const lines = [
    'Hello Tricity Fibroscan Diagnostic, I would like to request a FibroScan appointment (request only, awaiting confirmation).',
  ];
  if (details.name) lines.push(`Name: ${details.name}`);
  if (details.phone) lines.push(`Phone: ${details.phone}`);
  if (details.preferredDate) lines.push(`Preferred Date: ${details.preferredDate}`);
  if (details.preferredTime) lines.push(`Preferred Time: ${details.preferredTime}`);
  if (details.message) lines.push(`Message: ${details.message}`);

  return `${BUSINESS.whatsappBase}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const DESKTOP_NAV: NavItem[] = [
  { label: 'About', href: '/about-fibroscan/' },
  { label: 'Mohali Test', href: '/fibroscan-test-in-mohali/' },
  { label: 'Equipment', href: '/our-equipment/' },
  { label: 'Procedure', href: '/fibroscan-procedure/' },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Resources', href: '/health-resources/' },
  { label: 'Contact', href: '/contact/' },
];

export const MOBILE_MENU_SECTIONS: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Explore',
    items: [
      { label: 'Home', href: '/', description: 'Overview & appointment access' },
      { label: 'About FibroScan', href: '/about-fibroscan/', description: 'Transient elastography explained' },
      { label: 'FibroScan in Mohali', href: '/fibroscan-test-in-mohali/', description: 'Local centre information' },
      { label: 'Examination & Preparation', href: '/fibroscan-procedure/', description: 'Four-stage visit guide' },
    ],
  },
  {
    heading: 'Clinical Topics',
    items: [
      { label: 'Liver Fibrosis & Cirrhosis', href: '/liver-fibrosis-cirrhosis/', description: 'Stiffness assessment context' },
      { label: 'Fatty Liver Assessment', href: '/fatty-liver-fibroscan/', description: 'Steatosis & CAP overview' },
      { label: 'Our Equipment', href: '/our-equipment/', description: 'Real Echosens FibroScan device' },
      { label: 'Real Gallery', href: '/gallery/', description: 'Centre & equipment photographs' },
    ],
  },
  {
    heading: 'Support & Library',
    items: [
      { label: 'Health Resources', href: '/health-resources/', description: 'Educational medical articles' },
      { label: 'Frequently Asked Questions', href: '/fibroscan-faq/', description: 'Clear patient answers' },
      { label: 'Contact & Appointment', href: '/contact/', description: 'Call, WhatsApp & directions' },
    ],
  },
];

export const MOBILE_BOTTOM_TABS = [
  { id: 'home', label: 'Home', href: '/', matchPrefixes: ['/'] },
  { id: 'fibroscan', label: 'FibroScan', href: '/about-fibroscan/', matchPrefixes: ['/about-fibroscan/', '/fibroscan-test-in-mohali/', '/liver-fibrosis-cirrhosis/', '/fatty-liver-fibroscan/', '/fibroscan-procedure/', '/our-equipment/', '/fibroscan-faq/', '/health-resources/'] },
  { id: 'gallery', label: 'Gallery', href: '/gallery/', matchPrefixes: ['/gallery/'] },
  { id: 'contact', label: 'Contact', href: '/contact/', matchPrefixes: ['/contact/'] },
] as const;

export const FOOTER_COLUMNS = [
  {
    title: 'Assessments',
    links: [
      { label: 'About FibroScan', href: '/about-fibroscan/' },
      { label: 'FibroScan Test in Mohali', href: '/fibroscan-test-in-mohali/' },
      { label: 'Liver Fibrosis & Cirrhosis', href: '/liver-fibrosis-cirrhosis/' },
      { label: 'Fatty Liver Assessment', href: '/fatty-liver-fibroscan/' },
      { label: 'Procedure & Preparation', href: '/fibroscan-procedure/' },
    ],
  },
  {
    title: 'Centre',
    links: [
      { label: 'Our Equipment', href: '/our-equipment/' },
      { label: 'Real Gallery', href: '/gallery/' },
      { label: 'Health Resources', href: '/health-resources/' },
      { label: 'FAQs', href: '/fibroscan-faq/' },
      { label: 'Contact & Booking', href: '/contact/' },
    ],
  },
  {
    title: 'Policies',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy/' },
      { label: 'Medical Disclaimer', href: '/medical-disclaimer/' },
    ],
  },
];

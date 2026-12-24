export interface GalleryItem {
  id: string;
  title: string;
  category: 'Installed Centre Equipment' | 'Clinical Photography' | '3D Liver Visuals';
  caption: string;
  alt: string;
  aspect: 'landscape' | 'portrait' | 'square' | 'wide';
  imageKey: string;
  authenticityNote: string;
  featured?: boolean;
}

/**
 * Pure photography & 3D visual gallery — raw text/quote posters have been removed
 * (their wording is presented directly as accessible HTML typography on the relevant pages).
 */
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'centre-mini-plus-closeup',
    title: 'Installed FibroScan mini+ Unit',
    category: 'Installed Centre Equipment',
    caption:
      'Direct photograph of the FibroScan mini+ display and orange-accented M probe mounted on its clinical trolley at our Phase 11, Mohali centre.',
    alt: 'Real photograph of Echosens FibroScan mini+ display screen and orange M probe at Tricity Fibroscan Diagnostic, Phase 11, Mohali',
    aspect: 'wide',
    imageKey: 'centre-unit-closeup',
    authenticityNote: 'Actual centre photograph (cleanly framed, zero AI alteration to the device)',
    featured: true,
  },
  {
    id: 'centre-examination-suite',
    title: 'Mobile Trolley & Examination Setup',
    category: 'Installed Centre Equipment',
    caption:
      'Full view of the FibroScan trolley showing the Echosens startup screen positioned beside the examination couch in Phase 11, Tarf Kumbra.',
    alt: 'Actual photograph of the Echosens FibroScan trolley positioned next to the examination couch inside the Mohali centre',
    aspect: 'landscape',
    imageKey: 'centre-room-full',
    authenticityNote: 'Actual unedited centre photograph',
    featured: true,
  },
  {
    id: 'centre-device-uncropped',
    title: 'Compact Portable System Footprint',
    category: 'Installed Centre Equipment',
    caption:
      'Uncropped view showing the portable trolley footprint, probe holder, and cable assembly of the installed mini+ unit.',
    alt: 'Uncropped real photograph showing the FibroScan mini+ unit, probe cable, and storage trolley',
    aspect: 'wide',
    imageKey: 'centre-unit-full',
    authenticityNote: 'Actual unedited centre photograph',
  },
  {
    id: 'ref-mini-exam-action',
    title: 'Handheld Probe Placement Reference',
    category: 'Clinical Photography',
    caption:
      'Reference demonstration showing how the handheld FibroScan probe rests externally over the right rib cage during assessment.',
    alt: 'Clinical reference photo demonstrating a clinician applying a FibroScan probe beside a portable unit',
    aspect: 'portrait',
    imageKey: 'ref-mini-exam',
    authenticityNote: 'Supplied clinical reference photo (on-screen numbers are illustrative, not centre patient records)',
    featured: true,
  },
  {
    id: 'ref-supine-positioning',
    title: 'Comfortable Supine Positioning',
    category: 'Clinical Photography',
    caption:
      'Illustration of supine patient positioning with the right arm raised gently to expose the intercostal space for comfortable scanning.',
    alt: 'Reference photograph of a patient lying supine during a non-invasive liver elastography examination',
    aspect: 'landscape',
    imageKey: 'ref-supine-exam',
    authenticityNote: 'Supplied clinical reference photograph (depicts an upright tower variant)',
  },
  {
    id: 'art-3d-liver-hero',
    title: '3D Sculptural Liver Study',
    category: '3D Liver Visuals',
    caption:
      'Custom 3D translucent glass anatomical liver study crafted to visually anchor our calm, non-alarming liver health brand.',
    alt: '3D frosted amber glass human liver sculpture with delicate champagne gold arc',
    aspect: 'square',
    imageKey: 'liver-hero',
    authenticityNote: 'Custom 3D editorial artwork (educational & brand imagery)',
  },
  {
    id: 'art-3d-steatosis',
    title: '3D Steatosis Architecture Study',
    category: '3D Liver Visuals',
    caption:
      'Translucent 3D liver cutaway representing lipid droplets within cellular tissue to explain fatty liver assessment calmly.',
    alt: '3D translucent liver sculpture illustrating golden lipid droplets inside tissue',
    aspect: 'wide',
    imageKey: 'fatty-liver',
    authenticityNote: 'Custom 3D editorial artwork (educational illustration)',
  },
  {
    id: 'art-3d-waves',
    title: 'Acoustic Shear-Wave Visualization',
    category: '3D Liver Visuals',
    caption:
      'Minimalist 3D visualization depicting gentle vibration-controlled acoustic ripples gliding through soft tissue layers toward the liver.',
    alt: '3D conceptual render showing golden acoustic shear wave ripples above a liver silhouette',
    aspect: 'landscape',
    imageKey: 'concept-wave',
    authenticityNote: 'Custom 3D conceptual visualization',
  },
];

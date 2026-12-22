/**
 * Configuration for the four-slide RK Architect cinematic homepage hero.
 * All entries represent illustrative architectural study essays without invented
 * client names, locations, or completion dates.
 */
export const HERO_SLIDE_DURATION_MS = 8200;

export const HERO_SLIDES = [
  {
    id: 'monumental-architecture',
    index: '01',
    eyebrow: '01 · Monumental Architecture',
    headlineLine1: 'Proportion Carved',
    headlineLine2: 'in Travertine & Light',
    description:
      'A cantilevered stone portal opening onto double-height glass and illuminated steps calibrated to horizon scale.',
    metadata: 'Portal Massing · Travertine & Low-Iron Glass',
    ctaLabel: 'Explore Projects',
    ctaPath: '/projects',
    image: '/assets/images/hero_monumental_travertine.jpg',
    imageAlt:
      'Monumental travertine stone pavilion at twilight framing glowing interior staircase and lit entry steps',
    mobileObjectPosition: 'object-[46%_48%]',
    desktopObjectPosition: 'md:object-[50%_48%]',
    transformOrigin: '50% 48%',
    cameraStart: { scale: 1.03, x: '-1.4%', y: '0.8%', rotateX: 0.3, rotateY: -0.35 },
    cameraEnd: { scale: 1.13, x: '1.6%', y: '-1.2%', rotateX: -0.2, rotateY: 0.3 },
    parallax: { xStart: '0.6%', xEnd: '-0.6%' },
    revealInitial: { opacity: 0, clipPath: 'inset(0% 0% 0% 0%)', scale: 1.06 },
    revealAnimate: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
  },
  {
    id: 'spatial-composition',
    index: '02',
    eyebrow: '02 · Spatial Composition',
    headlineLine1: 'Weight Suspended',
    headlineLine2: 'Around Open Voids',
    description:
      'Clean structural planes, bridging concrete spans, and spiral circulation proportioned around human movement and cast shadow.',
    metadata: 'Spatial Sequence · Cast Concrete & Courtyard Void',
    ctaLabel: 'Architecture Practice',
    ctaPath: '/architecture',
    image: '/assets/images/hero_spatial_courtyard.jpg',
    imageAlt:
      'Minimalist cast-in-place concrete architectural court with spanning bridge volume and curved concrete stair in crisp daylight',
    mobileObjectPosition: 'object-[55%_66%]',
    desktopObjectPosition: 'md:object-[52%_58%]',
    transformOrigin: '52% 58%',
    cameraStart: { scale: 1.12, x: '1.8%', y: '1.4%', rotateX: -0.25, rotateY: 0.35 },
    cameraEnd: { scale: 1.02, x: '-1.4%', y: '-1.2%', rotateX: 0.2, rotateY: -0.25 },
    parallax: { xStart: '-0.7%', xEnd: '0.7%' },
    revealInitial: { opacity: 0, clipPath: 'inset(2.5% 0% 0% 0%)', scale: 1.05 },
    revealAnimate: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
  },
  {
    id: 'material-expression',
    index: '03',
    eyebrow: '03 · Material Expression',
    headlineLine1: 'Honed Stone,',
    headlineLine2: 'Timber & Quiet Warmth',
    description:
      'Tactile honed slate surfaces and hearth warmth enclosing full-height glazed thresholds toward serene outdoor landscape.',
    metadata: 'Interior Architecture · Honed Slate & Glazing',
    ctaLabel: 'Interior Architecture',
    ctaPath: '/interior-design',
    image: '/assets/images/image_17c35abf.webp',
    imageAlt:
      'Double-height dark honed slate interior hall with recessed hearth fire opening onto tall misty woodland glazing',
    mobileObjectPosition: 'object-[58%_50%]',
    desktopObjectPosition: 'md:object-[52%_50%]',
    transformOrigin: '56% 44%',
    cameraStart: { scale: 1.11, x: '-1.8%', y: '2.0%', rotateX: 0.35, rotateY: -0.3 },
    cameraEnd: { scale: 1.03, x: '1.8%', y: '-1.8%', rotateX: -0.2, rotateY: 0.3 },
    parallax: { xStart: '0.6%', xEnd: '-0.6%' },
    revealInitial: { opacity: 0, clipPath: 'inset(0% 2.5% 0% 0%)', scale: 1.05 },
    revealAnimate: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
  },
  {
    id: 'civic-tectonics',
    index: '04',
    eyebrow: '04 · Civic Tectonics',
    headlineLine1: 'Monolithic Form',
    headlineLine2: 'Engineered to Endure',
    description:
      'Board-formed concrete shear volumes stepped upward with crisp structural reveals and deep shadow joints under open sky.',
    metadata: 'Construction & Structure · In-Situ Concrete Massing',
    ctaLabel: 'Construction Systems',
    ctaPath: '/construction',
    image: '/assets/images/hero_civic_concrete.jpg',
    imageAlt:
      'Stepped brutalist board-formed concrete architectural volumes framed dramatically against brooding grey sky',
    mobileObjectPosition: 'object-[50%_40%]',
    desktopObjectPosition: 'md:object-[50%_42%]',
    transformOrigin: '50% 38%',
    cameraStart: { scale: 1.02, x: '0.8%', y: '2.0%', rotateX: 0.3, rotateY: 0.25 },
    cameraEnd: { scale: 1.13, x: '-1.2%', y: '-2.0%', rotateX: -0.3, rotateY: -0.2 },
    parallax: { xStart: '-0.6%', xEnd: '0.6%' },
    revealInitial: { opacity: 0, clipPath: 'inset(0% 0% 2.5% 0%)', scale: 1.05 },
    revealAnimate: { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 },
  },
];

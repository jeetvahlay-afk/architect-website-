export const ESTIMATOR_DISCIPLINES = [
  'Turnkey',
  'Construction',
  'Architecture',
  'Interior Design',
];

export const ESTIMATOR_PROJECT_TYPES = [
  'Private Residence',
  'Commercial Block',
  'Adaptive Reuse',
  'Pavilion / Villa',
];

export const ESTIMATOR_FINISH_TIERS = [
  'Essential Architectural',
  'Refined Bespoke',
  'Bespoke Architectural',
];

export const ESTIMATOR_SITE_COMPLEXITIES = [
  'Level / Open',
  'Urban / Tight',
  'Sloped / Coastal',
];

export const MIN_AREA_SQFT = 1200;
export const MAX_AREA_SQFT = 45000;

const DISCIPLINE_BASE_WEEKS = {
  Turnkey: 42,
  Construction: 32,
  Architecture: 18,
  'Interior Design': 16,
};

const TYPE_MULTIPLIER = {
  'Private Residence': 1.0,
  'Commercial Block': 1.28,
  'Adaptive Reuse': 1.15,
  'Pavilion / Villa': 0.92,
};

const FINISH_MULTIPLIER = {
  'Essential Architectural': 0.92,
  'Refined Bespoke': 1.08,
  'Bespoke Architectural': 1.25,
};

const SITE_MULTIPLIER = {
  'Level / Open': 1.0,
  'Urban / Tight': 1.14,
  'Sloped / Coastal': 1.24,
};

const PHASE_TEMPLATES = {
  Turnkey: [
    {
      index: '01',
      title: 'Feasibility & Concept',
      share: 0.14,
      deliverables: ['Geotechnical & site survey', 'Massing study & structural grid'],
    },
    {
      index: '02',
      title: 'Technical Documentation',
      share: 0.18,
      deliverables: ['Coordinated working drawings', 'Statutory approvals & BOQ'],
    },
    {
      index: '03',
      title: 'Substructure & Frame',
      share: 0.28,
      deliverables: ['Foundations & shear core', 'Concrete/steel superstructure'],
    },
    {
      index: '04',
      title: 'Envelope & Glazing',
      share: 0.2,
      deliverables: ['Curtain wall & waterproofing', 'Thermal cladding & roofs'],
    },
    {
      index: '05',
      title: 'Interiors & Commissioning',
      share: 0.2,
      deliverables: ['Stone, joinery & lighting', 'Snagging & as-built handover'],
    },
  ],
  Construction: [
    {
      index: '01',
      title: 'Mobilisation & Setting Out',
      share: 0.12,
      deliverables: ['Survey datums & hoarding', 'Temporary site services'],
    },
    {
      index: '02',
      title: 'Excavation & Footings',
      share: 0.2,
      deliverables: ['Dewatering & retaining works', 'Reinforced foundations'],
    },
    {
      index: '03',
      title: 'Structural Superstructure',
      share: 0.34,
      deliverables: ['Shear core & column grid', 'Suspended slabs & steel roof'],
    },
    {
      index: '04',
      title: 'Envelope & MEP Rough-In',
      share: 0.2,
      deliverables: ['Watertight shell closure', 'Primary services distribution'],
    },
    {
      index: '05',
      title: 'Testing & Handover',
      share: 0.14,
      deliverables: ['Cube/weld QA archive', 'Commissioning sign-off'],
    },
  ],
  Architecture: [
    {
      index: '01',
      title: 'Site Reading & Brief',
      share: 0.18,
      deliverables: ['Solar & wind orientation', 'Spatial programme diagram'],
    },
    {
      index: '02',
      title: 'Concept Massing',
      share: 0.28,
      deliverables: ['Physical & digital studies', 'Material direction boards'],
    },
    {
      index: '03',
      title: 'Developed Design',
      share: 0.26,
      deliverables: ['Structural grid alignment', 'Elevation & section sets'],
    },
    {
      index: '04',
      title: 'Tender Documentation',
      share: 0.28,
      deliverables: ['Construction drawing package', 'Specification schedules'],
    },
  ],
  'Interior Design': [
    {
      index: '01',
      title: 'Spatial Audit & Concept',
      share: 0.2,
      deliverables: ['Circulation zoning', 'Material & stone curation'],
    },
    {
      index: '02',
      title: 'Lighting & Joinery Design',
      share: 0.3,
      deliverables: ['Reflected ceiling plans', 'Millwork shop drawings'],
    },
    {
      index: '03',
      title: 'Procurement & Fabrication',
      share: 0.25,
      deliverables: ['Sample approvals', 'Bespoke furniture & stone'],
    },
    {
      index: '04',
      title: 'Site Installation & Styling',
      share: 0.25,
      deliverables: ['Fitting tolerances', 'Final lighting calibration'],
    },
  ],
};

function mapSuggestedCategory(discipline) {
  switch (discipline) {
    case 'Turnkey':
      return 'Turnkey Project';
    case 'Construction':
      return 'Construction Enquiry';
    case 'Architecture':
      return 'Architectural Design';
    case 'Interior Design':
      return 'Interior Design';
  }
}

export function clampAreaSqFt(areaSqFt) {
  if (!Number.isFinite(areaSqFt)) {
    return 4500;
  }
  return Math.round(Math.min(MAX_AREA_SQFT, Math.max(MIN_AREA_SQFT, areaSqFt)));
}

export function calculateScopeEstimate(input) {
  const clampedAreaSqFt = clampAreaSqFt(input.areaSqFt);
  // Logarithmic area scaling so huge footprints expand realistically without exploding timelines
  const areaFactor = 0.72 + Math.pow(clampedAreaSqFt / 3200, 0.34) * 0.32;

  const base = DISCIPLINE_BASE_WEEKS[input.discipline];
  const rawCenter =
    base *
    areaFactor *
    TYPE_MULTIPLIER[input.projectType] *
    FINISH_MULTIPLIER[input.finishTier] *
    SITE_MULTIPLIER[input.siteComplexity];

  const totalWeeksMin = Math.max(6, Math.round(rawCenter * 0.9));
  const totalWeeksMax = Math.max(totalWeeksMin + 2, Math.round(rawCenter * 1.14));

  const minMonths = Math.max(1.5, Math.round((totalWeeksMin / 4.33) * 10) / 10);
  const maxMonths = Math.max(minMonths + 0.5, Math.round((totalWeeksMax / 4.33) * 10) / 10);

  const templates = PHASE_TEMPLATES[input.discipline];
  let runningShare = 0;

  const phases = templates.map((template, idx) => {
    const isLast = idx === templates.length - 1;
    const sharePercent = isLast ? 100 - runningShare : Math.round(template.share * 100);
    runningShare += sharePercent;

    const weeksMin = Math.max(1, Math.round(totalWeeksMin * template.share));
    const weeksMax = Math.max(weeksMin + 1, Math.round(totalWeeksMax * template.share));

    return {
      index: template.index,
      title: template.title,
      weeksMin,
      weeksMax,
      sharePercent,
      deliverables: template.deliverables,
    };
  });

  const formattedArea = clampedAreaSqFt.toLocaleString('en-US');
  const totalMonthsLabel = `${minMonths.toFixed(1)}–${maxMonths.toFixed(1)} months`;

  const consultationBrief = [
    `Discipline: ${input.discipline}`,
    `Typology: ${input.projectType}`,
    `Approximate Built Area: ${formattedArea} sq ft`,
    `Finish Standard: ${input.finishTier}`,
    `Site Condition: ${input.siteComplexity}`,
    `Indicative Programme: ${totalWeeksMin}–${totalWeeksMax} weeks (${totalMonthsLabel})`,
    'Note: Generated via the online Scope Estimator. Please verify timeline after site inspection and statutory review.',
  ].join('\n');

  return {
    clampedAreaSqFt,
    totalWeeksMin,
    totalWeeksMax,
    totalMonthsLabel,
    phases,
    suggestedCategory: mapSuggestedCategory(input.discipline),
    consultationBrief,
  };
}

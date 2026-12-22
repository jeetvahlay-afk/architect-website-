export const ENQUIRY_CATEGORIES = [
  'Construction Enquiry',
  'Residential Construction',
  'Commercial Construction',
  'Architectural Design',
  'Interior Design',
  'Turnkey Project',
  'General Consultation',
];

export const BUDGET_RANGES = [
  'To be discussed',
  'Under $250,000 (placeholder)',
  '$250,000 - $750,000 (placeholder)',
  '$750,000 - $2M (placeholder)',
  'Above $2M (placeholder)',
];

export const PROJECT_STAGES = [
  'Early feasibility / Site evaluation',
  'Concept & spatial design',
  'Statutory approvals / Tender ready',
  'Site construction / Execution',
  'Interior fit-out / Renovation',
];

export const TARGET_TIMELINES = [
  'Flexible / To be discussed',
  'Immediate exploration (0–3 months)',
  'Mid-term planning (3–6 months)',
  'Longer horizon (6+ months)',
];

const CATEGORY_ALIASES = {
  construction: 'Construction Enquiry',
  'construction enquiry': 'Construction Enquiry',
  'residential construction': 'Residential Construction',
  'commercial construction': 'Commercial Construction',
  architecture: 'Architectural Design',
  'architectural design': 'Architectural Design',
  'interior design': 'Interior Design',
  interiors: 'Interior Design',
  turnkey: 'Turnkey Project',
  'turnkey project': 'Turnkey Project',
  general: 'General Consultation',
  'general consultation': 'General Consultation',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+\-()\s]{7,25}$/;

export function resolveEnquiryCategory(rawCategory) {
  if (typeof rawCategory !== 'string') {
    return ENQUIRY_CATEGORIES[0];
  }
  const normalized = rawCategory.trim().toLowerCase();
  if (!normalized) {
    return ENQUIRY_CATEGORIES[0];
  }
  return CATEGORY_ALIASES[normalized] ?? ENQUIRY_CATEGORIES[0];
}

export function sanitizeEnquiryText(value, maxLength) {
  return String(value ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function validateEnquiryPayload(payload) {
  const errors = {};

  const fullName = String(payload.fullName ?? '').trim();
  const email = String(payload.email ?? '').trim();
  const phone = String(payload.phone ?? '').trim();
  const category = String(payload.category ?? '').trim();
  const location = String(payload.location ?? '').trim();
  const approximateSize = String(payload.approximateSize ?? '').trim();
  const projectStage = String(payload.projectStage ?? '').trim();
  const timeline = String(payload.timeline ?? '').trim();
  const projectReference = String(payload.projectReference ?? '').trim();
  const requirements = String(payload.requirements ?? '').trim();
  const message = String(payload.message ?? '').trim();

  if (fullName.length < 2) {
    errors.fullName = 'Enter your full name (at least 2 characters).';
  } else if (fullName.length > 120) {
    errors.fullName = 'Full name must be 120 characters or fewer.';
  }

  if (!email) {
    errors.email = 'Enter a valid email address so we can respond.';
  } else if (email.length > 160 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address (for example, name@domain.com).';
  }

  if (phone.length > 0 && !PHONE_PATTERN.test(phone)) {
    errors.phone = 'Enter a valid telephone number using digits, spaces, +, or hyphens.';
  }

  if (!category) {
    errors.category = 'Select the project category closest to your enquiry.';
  } else if (category.length > 60) {
    errors.category = 'Selected category exceeds the allowed length.';
  }

  if (location.length > 160) {
    errors.location = 'Project location must be 160 characters or fewer.';
  }

  if (approximateSize.length > 80) {
    errors.approximateSize = 'Approximate project size must be 80 characters or fewer.';
  }

  if (projectStage.length > 80) {
    errors.projectStage = 'Selected stage exceeds the allowed length.';
  }

  if (timeline.length > 80) {
    errors.timeline = 'Selected timeline exceeds the allowed length.';
  }

  if (projectReference.length > 120) {
    errors.projectReference = 'Project reference exceeds the allowed length.';
  }

  if (requirements.length < 10) {
    errors.requirements = 'Briefly describe your project requirements (at least 10 characters).';
  } else if (requirements.length > 1200) {
    errors.requirements = 'Requirements summary must be 1,200 characters or fewer.';
  }

  if (message.length > 2000) {
    errors.message = 'Additional message must be 2,000 characters or fewer.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

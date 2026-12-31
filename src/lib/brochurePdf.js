/**
 * Pure-JS PDF 1.4 generator for project-specific JP build_tech 1-page brochures.
 * Computes exact UTF-8 byte offsets dynamically so xref tables are always valid.
 */

function toPdfAscii(text) {
  return String(text || '')
    .replace(/[·•]/g, ' | ')
    .replace(/[—–]/g, '-')
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapePdfText(text) {
  return toPdfAscii(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapLines(text, maxChars = 76) {
  const clean = toPdfAscii(text);
  if (!clean) return [];
  const words = clean.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

const DELIVERABLES = [
  'Integrated architectural massing, spatial planning, and Vastu alignment',
  'Coordinated working drawings, 3D visualization, and material boards',
  'Dedicated on-site engineering, laser alignment, and milestone QA checks',
  'Bespoke interior joinery, 2700K lighting, and single-point turnkey handover',
];

/**
 * Generates a valid single-page PDF Data URL containing full project & studio details.
 */
export function createProjectBrochurePdfUrl({
  title,
  subtitle,
  desc,
  specs = [],
  studioAddress,
  studioTel,
  studioEmail,
  studioWebsite,
}) {
  const ops = [];

  // Top navy header band (#030638)
  ops.push('0.012 0.024 0.220 rg');
  ops.push('0 692 612 100 re f');

  ops.push('BT');
  ops.push('1 1 1 rg');
  ops.push('/F2 20 Tf');
  ops.push('48 750 Td');
  ops.push(`(${escapePdfText('JP build_tech')}) Tj`);
  ops.push('/F1 10 Tf');
  ops.push('0 -18 Td');
  ops.push(`(${escapePdfText('Architecture  |  Interior  |  Developments')}) Tj`);
  ops.push('ET');

  // Accent blue rule under header
  ops.push('0.000 0.012 0.573 rg');
  ops.push('48 672 516 2 re f');

  // Project title & subtitle
  let y = 642;
  const titleLines = wrapLines(title || 'Project Brochure', 36).slice(0, 2);
  ops.push('BT');
  ops.push('0.012 0.024 0.220 rg');
  ops.push('/F2 22 Tf');
  ops.push(`48 ${y} Td`);
  titleLines.forEach((line, idx) => {
    if (idx > 0) ops.push('0 -26 Td');
    ops.push(`(${escapePdfText(line)}) Tj`);
    y -= 26;
  });
  ops.push('ET');

  y -= 4;
  ops.push('BT');
  ops.push('0.294 0.337 0.471 rg');
  ops.push('/F1 11 Tf');
  ops.push(`48 ${y} Td`);
  ops.push(`(${escapePdfText(subtitle || 'Architectural Commission')}) Tj`);
  ops.push('ET');

  // Specifications section
  y -= 26;
  ops.push('0.867 0.890 0.949 rg');
  ops.push(`48 ${y} 516 1 re f`);
  y -= 18;

  ops.push('BT');
  ops.push('0.000 0.012 0.573 rg');
  ops.push('/F2 10 Tf');
  ops.push(`48 ${y} Td`);
  ops.push('(PROJECT SPECIFICATIONS) Tj');
  ops.push('ET');

  y -= 18;
  for (const spec of specs.slice(0, 6)) {
    ops.push('BT');
    ops.push('0.420 0.463 0.600 rg');
    ops.push('/F2 9 Tf');
    ops.push(`48 ${y} Td`);
    ops.push(`(${escapePdfText((spec.label || '').toUpperCase())}) Tj`);
    ops.push('ET');

    ops.push('BT');
    ops.push('0.012 0.024 0.220 rg');
    ops.push('/F1 10.5 Tf');
    ops.push(`190 ${y} Td`);
    ops.push(`(${escapePdfText(spec.value || '-')}) Tj`);
    ops.push('ET');

    y -= 8;
    ops.push('0.910 0.925 0.961 rg');
    ops.push(`48 ${y} 516 0.7 re f`);
    y -= 16;
  }

  // Overview narrative
  y -= 10;
  ops.push('BT');
  ops.push('0.000 0.012 0.573 rg');
  ops.push('/F2 10 Tf');
  ops.push(`48 ${y} Td`);
  ops.push('(PROJECT OVERVIEW & APPROACH) Tj');
  ops.push('ET');

  y -= 16;
  const fullNarrative = `${
    desc ||
    'Bespoke architectural and spatial commission crafted for enduring performance and daylight comfort.'
  } Delivered through JP build_tech integrated studio workflow - uniting architectural massing, bespoke interior detailing, and disciplined site execution under one accountable team from concept to handover.`;
  const descLines = wrapLines(fullNarrative, 78).slice(0, 7);

  ops.push('BT');
  ops.push('0.200 0.235 0.340 rg');
  ops.push('/F1 10 Tf');
  ops.push(`48 ${y} Td`);
  descLines.forEach((line, idx) => {
    if (idx > 0) ops.push('0 -15 Td');
    ops.push(`(${escapePdfText(line)}) Tj`);
  });
  ops.push('ET');
  y -= descLines.length * 15 + 14;

  // Key Deliverables section
  if (y > 160) {
    ops.push('BT');
    ops.push('0.000 0.012 0.573 rg');
    ops.push('/F2 10 Tf');
    ops.push(`48 ${y} Td`);
    ops.push('(STUDIO DELIVERABLES & STANDARDS) Tj');
    ops.push('ET');
    y -= 16;

    for (const item of DELIVERABLES) {
      if (y < 96) break;
      ops.push('BT');
      ops.push('0.200 0.235 0.340 rg');
      ops.push('/F1 9.5 Tf');
      ops.push(`48 ${y} Td`);
      ops.push(`(${escapePdfText(`- ${item}`)}) Tj`);
      ops.push('ET');
      y -= 15;
    }
  }

  // Footer band
  ops.push('0.957 0.965 0.988 rg');
  ops.push('0 0 612 76 re f');
  ops.push('0.867 0.890 0.949 rg');
  ops.push('0 76 612 1 re f');

  ops.push('BT');
  ops.push('0.012 0.024 0.220 rg');
  ops.push('/F2 9.5 Tf');
  ops.push('48 50 Td');
  ops.push(`(${escapePdfText('JP build_tech Studio')}) Tj`);
  ops.push('0.294 0.337 0.471 rg');
  ops.push('/F1 8.5 Tf');
  ops.push('0 -14 Td');
  ops.push(
    `(${escapePdfText(
      studioAddress || '208, Devshikhar Commercial Complex, Ganesh Chowkdi, Anand, Gujarat'
    )}) Tj`
  );
  ops.push('0 -13 Td');
  ops.push(
    `(${escapePdfText(
      `${studioTel || '+91 91067 71667'}  |  ${studioEmail || 'Jpbuildtechanand@gmail.com'}  |  ${
        studioWebsite || 'www.jpbuildtech.in'
      }`
    )}) Tj`
  );
  ops.push('ET');

  const streamContent = `${ops.join('\n')}\n`;
  const encoder = new TextEncoder();
  const streamByteLen = encoder.encode(streamContent).length;

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamByteLen} >>\nstream\n${streamContent}endstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefStart = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  const bytes = encoder.encode(pdf);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return `data:application/pdf;base64,${btoa(binary)}`;
}

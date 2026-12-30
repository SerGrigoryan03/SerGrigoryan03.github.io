// Renders a one-page A4 CV (English) from src/data/portfolio.js with pdfkit's built-in fonts.
import PDFDocument from 'pdfkit';

const MARGIN = 38;
const COLOR = { text: '#1c1f2b', muted: '#5a6072', accent: '#5b3df5', rule: '#d9dcea' };
const FONT = { regular: 'Helvetica', bold: 'Helvetica-Bold' };
const SITE_URL = 'https://sergrigoryan03.github.io/';

const host = url => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '');

export function renderCv({ portfolio, skillGroups, experience, projects, certificationGroups }) {
  const doc = new PDFDocument({
    size: 'A4',
    margin: MARGIN,
    info: { Title: `${portfolio.name} — CV`, Author: portfolio.name, Subject: portfolio.role },
  });
  const width = doc.page.width - MARGIN * 2;

  const write = (text, { font = FONT.regular, size = 9.2, color = COLOR.text, ...options } = {}) =>
    doc.font(font).fontSize(size).fillColor(color).text(text, { lineGap: 1.5, ...options });

  // Text on the left with a muted label pinned to the right edge of the same line.
  const row = (left, right, { size = 10.5 } = {}) => {
    if (doc.y + 40 > doc.page.height - MARGIN) doc.addPage(); // keep a row with the line below it
    const y = doc.y;
    doc.font(FONT.regular).fontSize(9).fillColor(COLOR.muted);
    const rightWidth = right ? doc.widthOfString(right) : 0;
    if (right) doc.text(right, MARGIN, y + 1, { width, align: 'right' });
    doc.font(FONT.bold).fontSize(size).fillColor(COLOR.text).text(left, MARGIN, y, { width: width - rightWidth - 12 });
    doc.x = MARGIN;
  };

  const bullets = items => items.forEach(item => {
    const y = doc.y;
    doc.font(FONT.regular).fontSize(9.2).fillColor(COLOR.accent).text('•', MARGIN + 2, y);
    doc.fillColor(COLOR.text).text(item, MARGIN + 12, y, { width: width - 12, lineGap: 1.5 });
    doc.x = MARGIN;
  });

  const section = title => {
    doc.moveDown(0.85);
    write(title.toUpperCase(), { font: FONT.bold, size: 9.5, color: COLOR.accent, characterSpacing: 0.8 });
    const y = doc.y + 2;
    doc.moveTo(MARGIN, y).lineTo(MARGIN + width, y).lineWidth(0.6).strokeColor(COLOR.rule).stroke();
    doc.y = y + 6;
  };

  // Header
  write(portfolio.name, { font: FONT.bold, size: 24 });
  write(`${portfolio.role}  ·  ${portfolio.location}`, { size: 12, color: COLOR.accent });
  doc.moveDown(0.3);
  const { contact } = portfolio;
  const contactLines = [
    [
      contact.email && [contact.email, `mailto:${contact.email}`],
      contact.phone && [contact.phone, `tel:${contact.phone}`],
      [host(SITE_URL), SITE_URL],
    ],
    [
      contact.linkedin && [host(contact.linkedin), contact.linkedin],
      contact.github && [host(contact.github), contact.github],
    ],
  ].map(line => line.filter(Boolean)).filter(line => line.length);
  doc.font(FONT.regular).fontSize(9).fillColor(COLOR.muted);
  contactLines.forEach(line => line.forEach(([text, link], index) => {
    if (index) doc.text('   ·   ', { link: null, continued: true });
    doc.text(text, { link, continued: index < line.length - 1, lineGap: 2 });
  }));
  doc.moveDown(0.2);

  section('Profile');
  write(portfolio.about);

  section('Experience');
  experience.forEach(job => {
    row(`${job.role} — ${job.company}`, job.period);
    if (job.project) write(job.project, { size: 9, color: COLOR.muted });
    doc.moveDown(0.2);
    write(job.description);
    doc.moveDown(0.2);
  });

  if (projects.length) {
    section('Projects');
    projects.forEach((project, index) => {
      row(project.title, project.url ? host(project.url) : '');
      write(`${project.category}${project.technologies.length ? ` · ${project.technologies.join(', ')}` : ''}`, { size: 9, color: COLOR.muted });
      doc.moveDown(0.2);
      write(project.description);
      if (project.highlights?.length) bullets(project.highlights);
      if (index < projects.length - 1) doc.moveDown(0.35);
    });
  }

  section('Skills');
  skillGroups.forEach(group => {
    doc.font(FONT.bold).fontSize(9.2).fillColor(COLOR.text).text(`${group.title}: `, { continued: true, lineGap: 1.5 });
    doc.font(FONT.regular).text(group.items.join(', '));
  });

  if (certificationGroups.length) {
    section('Certifications');
    bullets(certificationGroups.flatMap(group => group.items.map(item => `${item.title} — ${item.issuer}`)));
  }

  section('Education');
  portfolio.education.forEach(item => {
    row(item.institution, item.period || '', { size: 10 });
    const details = [item.qualification, item.status, item.location].filter(Boolean).join(' · ');
    if (details) write(details, { size: 9, color: COLOR.muted });
    doc.moveDown(0.15);
  });

  section('Languages');
  write(portfolio.languages.join('   ·   '));

  doc.end();
  return doc;
}

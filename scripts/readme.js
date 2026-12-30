// Renders README.md from src/data/portfolio.js so the site is the single source of content.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const formatDate = value => {
  if (!value) return 'Not specified';
  const [year, month, day] = value.split('-');
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
};

const link = (text, url) => (url ? `[${text}](${url})` : text);

const anchor = title => `#${title.toLowerCase().replace(/[^a-z0-9 -]/g, '').trim().replace(/\s+/g, '-')}`;

function contactLines(contact) {
  const handle = url => url.replace(/\/+$/, '').split('/').pop();
  return [
    contact.email && `- **Email:** [${contact.email}](mailto:${contact.email})`,
    contact.phone && `- **Phone:** [${contact.phone}](tel:${contact.phone})`,
    contact.telegram && `- **Telegram:** [${handle(contact.telegram)}](${contact.telegram})`,
    contact.linkedin && `- **LinkedIn:** [${handle(contact.linkedin)}](${contact.linkedin})`,
    contact.whatsapp && `- **WhatsApp:** [Open chat](${contact.whatsapp})`,
    contact.github && `- **GitHub:** [${handle(contact.github)}](${contact.github})`,
  ].filter(Boolean);
}

export function renderReadme({ portfolio, skillGroups, experience, projects, certificationGroups }) {
  const sections = ['Technical skills', 'Projects', 'Experience', 'Education', 'Certifications', 'Languages', 'Contact']
    .filter(title => (title !== 'Projects' || projects.length) && (title !== 'Certifications' || certificationGroups.length));
  const lines = [
    '<!-- Generated from src/data/portfolio.js by `npm run readme`. Edit the data file, not this one. -->',
    '',
    '<div align="center">',
    '',
    `<h1>👋 Hi, I’m ${portfolio.name}</h1>`,
    `<h3>${portfolio.role}</h3>`,
    '',
    `<p><strong>${portfolio.primaryTechnologies.join(' &nbsp; · &nbsp; ')}</strong></p>`,
    '',
    '</div>',
    '',
    '---',
    '',
    '## About me',
    '',
    portfolio.about,
    '',
    '<div align="center">',
    '',
    sections.map(title => `[${title}](${anchor(title)})`).join(' &nbsp; · &nbsp; '),
    '',
    '</div>',
    '',
    '---',
    '',
    '## Technical skills',
    '',
    '| Area | Technologies & practices |',
    '| :--- | :--- |',
    ...skillGroups.map(group => `| **${group.title}** | ${group.items.join(', ')} |`),
    '',
  ];

  if (projects.length) {
    lines.push('---', '', '## Projects', '');
    projects.forEach(project => {
      lines.push(`### ${link(project.title, project.url)}`, `**${project.category}** · ${project.technologies.join(', ')}`, '', project.description, '');
    });
  }

  lines.push('---', '', '## Experience', '');
  experience.forEach(job => {
    lines.push(`### ${job.company} — ${job.role}`, `**${job.period} · ${job.project}**`, '', `- ${job.description}`, '');
  });

  lines.push('---', '', '## Education', '');
  portfolio.education.forEach((item, index) => {
    const details = [[item.period, item.location].filter(Boolean).join(' · '), item.qualification, item.status].filter(Boolean);
    lines.push(`${index + 1}. **${item.institution}**`, '', ...details.flatMap(detail => [`   ${detail}`, '']));
  });

  if (certificationGroups.length) {
    lines.push('---', '', '## Certifications', '');
    certificationGroups.forEach(group => {
      lines.push(`### ${group.title}`, '', '| Credential | Issuer | Valid from | Valid until |', '| :--- | :--- | :--- | :--- |');
      group.items.forEach(item => {
        lines.push(`| ${link(item.title, item.url)} | ${item.issuer} | ${formatDate(item.validFrom)} | ${formatDate(item.validUntil)} |`);
      });
      lines.push('');
    });
  }

  lines.push('---', '', '## Languages', '', portfolio.languages.join(' · '), '', '---', '', '## Contact', '', ...contactLines(portfolio.contact));
  return `${lines.join('\n')}\n`;
}

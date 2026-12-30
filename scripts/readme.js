// Renders README.md from src/data/portfolio.js so the site is the single source of content.
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const formatDate = value => {
  if (!value) return 'Not specified';
  const [year, month, day] = value.split('-');
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
};

const SITE_URL = 'https://sergrigoryan03.github.io/';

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
    `- **Website:** [${SITE_URL.replace(/^https:\/\/|\/$/g, '')}](${SITE_URL})`,
    `- **CV:** [Download PDF](${SITE_URL}CV.pdf)`,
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
      if (project.highlights?.length) lines.push(...project.highlights.map(item => `- ${item}`), '');
    });
  }

  lines.push('---', '', '## Experience', '');
  experience.forEach(job => {
    lines.push(`### ${job.company} — ${job.role}`, `**${[job.period, job.project].filter(Boolean).join(' · ')}**`, '', `- ${job.description}`, '');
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

// Short README for the GitHub profile repository (github.com/SerGrigoryan03/SerGrigoryan03).
export function renderProfileReadme({ portfolio, projects }) {
  const stack = [...new Set([...portfolio.primaryTechnologies, ...portfolio.technologies])];
  const lines = [
    '<!-- Generated from SerGrigoryan03.github.io/src/data/portfolio.js by `npm run readme`. -->',
    '',
    `## 👋 Hi, I’m ${portfolio.firstName}`,
    '',
    `**${portfolio.role}** from ${portfolio.location}. ${portfolio.summary}`,
    '',
    `- 💼 ${portfolio.currentWork}`,
    `- 🛠️ ${stack.join(' · ')}`,
    `- 🌐 Portfolio: [${SITE_URL.replace(/^https:\/\/|\/$/g, '')}](${SITE_URL}) · [CV](${SITE_URL}CV.pdf)`,
    '',
  ];
  if (projects.length) {
    lines.push('### Projects', '', ...projects.map(project => `- ${link(`**${project.title}**`, project.url)} — ${project.description}`), '');
  }
  lines.push('### Contact', '', ...contactLines(portfolio.contact).filter(line => !line.includes('**GitHub:**')));
  return `${lines.join('\n')}\n`;
}

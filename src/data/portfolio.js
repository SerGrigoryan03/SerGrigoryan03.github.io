// Public-facing content, mirrored in README.md. Values in this file are
// placeholders until real details are filled in. Empty strings and nulls hide
// the corresponding UI (contact links, portrait, CV, personal details).
export const portfolio = {
  name: 'Sergey Grigoryan',
  firstName: 'Sergey',
  initials: 'SG',
  role: 'Front-end Engineer',
  experienceYears: '—',
  primaryTechnologies: ['Technology'],
  summary: 'A one-line summary of what you build.',
  currentWork: 'Current position',
  portrait: null, // { src: importedImage, alt: 'Sergey Grigoryan' }
  cvUrl: null, // `${process.env.PUBLIC_URL}/CV.pdf`
  // Each entry needs a logo mapping in components/Hero/TechnologyOrbit.js.
  technologies: ['React', 'TypeScript', 'Node.js', 'Git', 'Next.js'],
  about: 'Write a short introduction about yourself here.',
  location: 'City, Country',
  dateOfBirth: '', // YYYY-MM-DD
  drivingLicence: '',
  education: [
    { institution: 'School or university', period: 'Start — End', qualification: 'Degree or qualification' },
  ],
  languages: ['Language — Level'],
  contact: {
    email: '',
    phone: '',
    github: 'https://github.com/SerGrigoryan03/',
    telegram: '',
    linkedin: '',
    whatsapp: '',
  },
};

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  // { label: 'Projects', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const skillGroups = [
  { title: 'Skill group', items: ['Skill', 'Skill', 'Skill'] },
];

// A missing date means it was not specified, not that it never expires.
export const certificationGroups = [
  {
    title: 'Certification group',
    items: [
      { title: 'Certification name', issuer: 'Issuer', validFrom: null, validUntil: null, url: null },
    ],
  },
];

export const experience = [
  { id: 'placeholder', company: 'Company name', role: 'Role', period: 'Start — End', project: 'Project name', description: 'Describe what you built and the impact it had.' },
];

export const projects = [
  {
    id: 'placeholder',
    title: 'Project name',
    category: 'Project type',
    description: 'Describe the project and your contribution.',
    technologies: ['Technology'],
    image: null, // { src: importedScreenshot, alt: 'Descriptive screenshot text' }
    url: null,
  },
];

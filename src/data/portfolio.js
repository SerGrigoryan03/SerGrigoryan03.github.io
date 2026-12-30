// Public-facing content, mirrored in README.md. Values in this file are
// placeholders until real details are filled in. Empty strings and nulls hide
// the corresponding UI (contact links, portrait, CV, personal details).
export const portfolio = {
  name: 'Sergey Grigoryan',
  firstName: 'Sergey',
  initials: 'SG',
  role: 'Back-end Developer',
  experienceYears: '—',
  primaryTechnologies: ['Node.js'],
  summary: 'Building reliable APIs and back-end services with Node.js.',
  currentWork: 'Current position',
  portrait: null, // { src: importedImage, alt: 'Sergey Grigoryan' }
  cvUrl: null, // `${import.meta.env.BASE_URL}CV.pdf` for a file in public/
  // Each entry needs a logo mapping in components/Hero/TechnologyOrbit.jsx.
  technologies: ['Node.js', 'JavaScript', 'Git', 'GitHub'],
  hero: {
    headline: 'I build the systems',
    highlight: 'behind great products.',
    tagline: 'APIs, services and data. Built with care.',
    primaryAction: { label: 'Explore my work', href: '#work' },
    highlights: [
      { icon: '</>', title: 'Node.js', subtitle: 'Back-end development' },
      { icon: '✦', title: 'Company name', subtitle: 'Professional experience' },
      { icon: '↗', title: 'APIs & services', subtitle: 'Server-side systems' },
    ],
  },
  aboutHeadline: 'Back-end developer building reliable services with Node.js.',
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
  { label: 'Projects', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

export const skillGroups = [
  { title: 'Languages & runtimes', items: ['Node.js', 'JavaScript'] },
  { title: 'Frameworks', items: ['Skill'] },
  { title: 'Databases', items: ['Skill'] },
  { title: 'Tools', items: ['Git', 'GitHub'] },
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
    category: 'API / service',
    description: 'Describe the project and your contribution.',
    technologies: ['Node.js'],
    image: null, // { src: importedScreenshot, alt: 'Descriptive screenshot text' }
    url: null,
  },
];

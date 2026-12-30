import { render, screen, within } from '@testing-library/react';
import CertificationsSection from './CertificationsSection';
import { certificationGroups as configuredGroups } from '../../data/portfolio';
import App from '../../App';

// Fixture so the component is tested even while portfolio.js lists no certifications.
const certificationGroups = [
  {
    title: 'Cloud',
    items: [
      { title: 'AWS Knowledge: Serverless', issuer: 'Amazon Web Services', validFrom: '2025-12-16', validUntil: null, url: 'https://example.com/aws' },
      { title: 'Learning Docker', issuer: 'LinkedIn Learning', validFrom: null, validUntil: null, url: 'https://example.com/docker' },
    ],
  },
  {
    title: 'Databases',
    items: [{ title: 'PostgreSQL Fundamentals', issuer: 'Example Academy', validFrom: '2026-03-04', validUntil: null, url: null }],
  },
];

const credentials = certificationGroups.flatMap(group => group.items);

test('renders every supplied credential with their issuers and known dates', () => {
  render(<CertificationsSection groups={certificationGroups} />);
  const section = within(screen.getByRole('region', { name: 'Certifications' }));
  expect(section.getAllByRole('listitem')).toHaveLength(credentials.length);
  expect(section.getAllByRole('heading', { level: 3 })).toHaveLength(certificationGroups.length);
  credentials.forEach(credential => {
    const heading = section.getByRole('heading', { level: 4, name: credential.title });
    const element = heading.closest('li');
    expect(element).toHaveAttribute('data-aos', 'fade-up');
    const entry = within(element);
    expect(entry.getByText(credential.issuer)).toBeInTheDocument();
    const dates = element.querySelectorAll('dd');
    expect(dates).toHaveLength(1);
    expect(entry.getByText('Valid from')).toBeInTheDocument();
    if (credential.validFrom) {
      expect(dates[0].querySelector('time')).toHaveAttribute('datetime', credential.validFrom);
    } else {
      expect(dates[0]).toHaveTextContent('Not specified');
      expect(dates[0].querySelector('time')).toBeNull();
    }
  });
});

test('cards show start dates and a blue shield verification badge', () => {
  render(<CertificationsSection groups={certificationGroups} />);
  expect(screen.queryByText('Valid until')).not.toBeInTheDocument();
  const badges = screen.getAllByText('Verified');
  expect(badges).toHaveLength(credentials.length);
  badges.forEach(badge => {
    expect(badge.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
  });
  expect(new Set(credentials.map(credential => credential.title)).size).toBe(credentials.length);
});

test('renders separate Open links with issuer logos and plain-text titles', () => {
  render(<CertificationsSection groups={certificationGroups} />);
  const section = within(screen.getByRole('region', { name: 'Certifications' }));
  expect(section.queryAllByRole('link')).toHaveLength(credentials.filter(credential => credential.url).length);
  credentials.forEach(credential => {
    if (credential.url) {
      const link = section.getByRole('link', { name: `Open ${credential.title} (opens in a new tab)` });
      expect(link).toHaveTextContent('Open');
      const heading = section.getByRole('heading', { level: 4, name: credential.title });
      expect(heading.querySelector('a')).toBeNull();
      const logo = heading.closest('li').querySelector('img');
      expect(logo).toHaveAttribute('src');
      expect(logo).toHaveAttribute('alt', '');
      expect(link).toHaveAttribute('href', credential.url);
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      expect(new URL(credential.url).protocol).toBe('https:');
    } else {
      expect(section.queryByRole('link', { name: credential.title })).not.toBeInTheDocument();
    }
  });
});

test('the header links to certifications only when some are listed', () => {
  render(<App />);
  const navigation = within(screen.getByRole('navigation', { name: 'Main navigation' }));
  if (configuredGroups.length) {
    expect(navigation.getByRole('link', { name: 'Certifications' })).toHaveAttribute('href', '#certifications');
    expect(screen.getByRole('region', { name: 'Certifications' })).toHaveAttribute('id', 'certifications');
  } else {
    expect(navigation.queryByRole('link', { name: 'Certifications' })).not.toBeInTheDocument();
    expect(screen.queryByRole('region', { name: 'Certifications' })).not.toBeInTheDocument();
  }
});

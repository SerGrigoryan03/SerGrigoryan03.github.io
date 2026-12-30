import { render, screen, within } from '@testing-library/react';
import HomePage from './HomePage';
import AboutSection from '../components/AboutSection/AboutSection';
import { portfolio } from '../data/portfolio';

test('About me displays professional background and personal details', () => {
  render(<HomePage />);
  expect(screen.getByRole('link', { name: 'Explore my work' })).toHaveAttribute('href', portfolio.hero.primaryAction.href);
  expect(screen.getByRole('region', { name: 'Experience' })).toHaveAttribute('id', 'experience');
  const about = within(screen.getByRole('region', { name: 'About me' }));
  expect(about.getByText(portfolio.about)).toBeInTheDocument();
  expect(about.getByText(portfolio.location)).toBeInTheDocument();
  portfolio.languages.forEach(language => {
    expect(about.getByText(language)).toBeInTheDocument();
  });
  expect(about.getByText('Professional Highlights')).toBeInTheDocument();
  expect(about.getByText(portfolio.experienceYears)).toBeInTheDocument();
  const highlights = about.getByText('Professional Highlights').parentElement;
  portfolio.primaryTechnologies.forEach(technology => {
    expect(within(highlights).getByText(technology)).toBeInTheDocument();
  });
  const education = about.getAllByRole('listitem');
  expect(education).toHaveLength(portfolio.education.length);
  portfolio.education.forEach((item, index) => {
    expect(education[index]).toHaveTextContent(item.institution);
    expect(education[index]).toHaveTextContent(item.period);
    expect(education[index]).toHaveTextContent(item.qualification);
  });
  expect(education[0].parentElement.tagName).toBe('OL');
});

test('personal details render only when provided', () => {
  const { unmount } = render(<AboutSection profile={{ ...portfolio, dateOfBirth: '', drivingLicence: '' }} />);
  expect(screen.queryByText('Date of birth')).not.toBeInTheDocument();
  expect(screen.queryByText('Driving licence')).not.toBeInTheDocument();
  unmount();

  render(<AboutSection profile={{ ...portfolio, dateOfBirth: '2000-01-15', drivingLicence: 'Category B' }} />);
  expect(screen.getByText('15 January 2000')).toHaveAttribute('datetime', '2000-01-15');
  expect(screen.getByText('Category B')).toBeInTheDocument();
});

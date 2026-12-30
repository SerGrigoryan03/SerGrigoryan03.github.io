import { render, screen, within } from '@testing-library/react';
import App from './App';
import Hero from './components/Hero/Hero';
import ProjectCard from './components/FeaturedWork/ProjectCard';
import { portfolio, projects, experience } from './data/portfolio';

test('renders personal identity', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /Sergey Grigoryan/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Sergey Grigoryan — home' })).toHaveTextContent('SG');
});

test('all main navigation targets exist', () => {
  render(<App />);
  const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
  within(navigation).getAllByRole('link').forEach(link => {
    const target = document.getElementById(link.getAttribute('href').slice(1));
    expect(target).toBeInTheDocument();
  });
  expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main');
});

test('missing assets produce honest placeholders, not broken downloads or social links', () => {
  render(<App />);
  expect(screen.getByLabelText('Portrait placeholder')).toBeInTheDocument();
  expect(screen.queryByRole('link', { name: /Download CV/i })).not.toBeInTheDocument();
  expect(screen.queryByRole('navigation', { name: 'Social links' })).not.toBeInTheDocument();
});

test('hero supports a real portrait when provided', () => {
  render(<Hero profile={{ ...portfolio, portrait: { src: '/portrait.jpg', alt: 'Sergey portrait' } }} />);
  expect(screen.getByRole('img', { name: 'Sergey portrait' })).toHaveAttribute('src', '/portrait.jpg');
  expect(screen.queryByLabelText('Portrait placeholder')).not.toBeInTheDocument();
});

test('project image and live link are accessible and open safely', () => {
  render(<ProjectCard project={{ ...projects[0], image: { src: '/project.jpg', alt: 'Project home page' }, url: 'https://example.com/' }} />);
  expect(screen.getByRole('img', { name: 'Project home page' })).toHaveAttribute('loading', 'lazy');
  const link = screen.getByRole('link', { name: /Visit website/i });
  expect(link).toHaveAttribute('href', 'https://example.com/');
  expect(link).toHaveAttribute('rel', 'noopener noreferrer');
});

test('technology orbit renders logos evenly spaced around the track', () => {
  render(<App />);
  const orbit = screen.getByRole('list', { name: 'Core technologies' });
  const badges = within(orbit).getAllByRole('listitem');
  expect(badges).toHaveLength(portfolio.technologies.length);
  expect(within(orbit).getByText('TypeScript')).toBeInTheDocument();
  expect(within(orbit).getByText('Node.js')).toBeInTheDocument();
  expect(within(orbit).getByText('Next.js')).toBeInTheDocument();
  badges.forEach((badge, index) => {
    expect(parseFloat(badge.style.getPropertyValue('--position'))).toBeCloseTo(index * 20);
    expect(parseFloat(badge.style.getPropertyValue('--phase'))).toBeCloseTo(-index * 4.8);
    expect(badge.querySelector('[data-label]')).toHaveAttribute('data-label', portfolio.technologies[index]);
  });
  badges.forEach(badge => expect(badge.querySelector('img')).toHaveAttribute('alt', ''));
  expect(orbit).toHaveAttribute('data-paused', 'false');
});

test('reference navigation leads to real skills and experience content', () => {
  render(<App />);
  expect(screen.getByRole('region', { name: 'My toolkit' })).toBeInTheDocument();
  const section = screen.getByRole('region', { name: 'Experience' });
  expect(within(section).getAllByRole('article')).toHaveLength(experience.length);
  expect(screen.getByRole('button', { name: /Download CV/i })).toBeDisabled();
  expect(screen.queryByText(/5\+ years|20\+ projects|100%/i)).not.toBeInTheDocument();
});

test('hero retains its placeholder when no portrait is configured', () => {
  render(<Hero profile={{ ...portfolio, portrait: null }} />);
  expect(screen.getByLabelText('Portrait placeholder')).toBeInTheDocument();
});

test('projects without a public URL do not create fake links', () => {
  render(<ProjectCard project={projects[0]} />);
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});

test('projects without an image show a placeholder', () => {
  render(<ProjectCard project={projects[0]} />);
  expect(screen.getByText('Project image coming soon')).toBeInTheDocument();
});

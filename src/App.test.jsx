import { fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import Hero from './components/Hero/Hero';
import ProjectCard from './components/FeaturedWork/ProjectCard';
import { portfolio, projects, experience } from './data/portfolio';

test('renders personal identity', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /Sergey Grigoryan/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Sergey Grigoryan — home' })).toHaveTextContent('SG');
});

test('featured work lists every project and is linked from the navigation', () => {
  render(<App />);
  const work = screen.getByRole('region', { name: 'Featured work' });
  expect(work).toHaveAttribute('id', 'work');
  expect(within(work).getAllByRole('article')).toHaveLength(projects.length);
  projects.forEach(project => expect(within(work).getByRole('heading', { name: project.title })).toBeInTheDocument());
  const navigation = screen.getByRole('navigation', { name: 'Main navigation' });
  expect(within(navigation).getByRole('link', { name: 'Projects' })).toHaveAttribute('href', '#work');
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

test('the hero shows the portrait, and the generated CV is downloadable', () => {
  render(<App />);
  expect(screen.getByRole('img', { name: portfolio.portrait.alt })).toHaveAttribute('src', portfolio.portrait.src);
  expect(screen.queryByLabelText('Portrait placeholder')).not.toBeInTheDocument();
  screen.getAllByRole('link', { name: /Download CV/i }).forEach(link => {
    expect(link).toHaveAttribute('href', portfolio.cvUrl);
    expect(link).toHaveAttribute('download');
  });
  expect(screen.queryByRole('navigation', { name: 'Social links' })).not.toBeInTheDocument();
});

test('hero supports a real portrait and CV when provided', () => {
  render(<Hero profile={{ ...portfolio, portrait: { src: '/portrait.jpg', alt: 'Sergey portrait' }, cvUrl: '/cv.pdf' }} />);
  expect(screen.getByRole('img', { name: 'Sergey portrait' })).toHaveAttribute('src', '/portrait.jpg');
  expect(screen.getByRole('link', { name: 'Download CV' })).toHaveAttribute('download');
  expect(screen.queryByLabelText('Portrait placeholder')).not.toBeInTheDocument();
});

test('project image and live link are accessible and open safely', () => {
  render(<ProjectCard project={{ ...projects[0], image: { src: '/project.jpg', alt: 'Project home page' }, url: 'https://example.com/' }} />);
  expect(screen.getByRole('img', { name: 'Project home page' })).toHaveAttribute('loading', 'lazy');
  const link = screen.getByRole('link', { name: /Visit website/i });
  expect(link).toHaveAttribute('href', 'https://example.com/');
  expect(link).toHaveAttribute('rel', 'noopener noreferrer');
});

test('technology orbit renders logos evenly spaced and can be paused', () => {
  render(<App />);
  const orbit = screen.getByRole('list', { name: 'Core technologies' });
  const badges = within(orbit).getAllByRole('listitem');
  expect(badges).toHaveLength(portfolio.technologies.length);
  const step = 1 / badges.length;
  badges.forEach((badge, index) => {
    expect(within(badge).getByText(portfolio.technologies[index])).toBeInTheDocument();
    expect(parseFloat(badge.style.getPropertyValue('--position'))).toBeCloseTo(index * step * 100);
    expect(parseFloat(badge.style.getPropertyValue('--phase'))).toBeCloseTo(-index * step * 24);
    expect(badge.querySelector('[data-label]')).toHaveAttribute('data-label', portfolio.technologies[index]);
  });
  badges.forEach(badge => expect(badge.querySelector('img')).toHaveAttribute('alt', ''));
  const pause = screen.getByRole('button', { name: 'Pause technology orbit' });
  expect(pause).toHaveAttribute('aria-pressed', 'false');
  fireEvent.click(pause);
  expect(orbit).toHaveAttribute('data-paused', 'true');
  expect(pause).toHaveTextContent('Resume orbit');
  fireEvent.click(pause);
  expect(orbit).toHaveAttribute('data-paused', 'false');
});

test('reference navigation leads to real skills and experience content', () => {
  render(<App />);
  expect(screen.getByRole('region', { name: 'My toolkit' })).toBeInTheDocument();
  const section = screen.getByRole('region', { name: 'Experience' });
  expect(within(section).getAllByRole('article')).toHaveLength(experience.length);
  expect(screen.queryByText(/5\+ years|20\+ projects|100%/i)).not.toBeInTheDocument();
});

test('hero retains its placeholder when no portrait is configured', () => {
  render(<Hero profile={{ ...portfolio, portrait: null }} />);
  expect(screen.getByLabelText('Portrait placeholder')).toBeInTheDocument();
});

test('project highlights describe the back-end work', () => {
  render(<ProjectCard project={{ ...projects[0], highlights: ['Built the sync service.', 'Designed the REST API.'] }} />);
  expect(screen.getByText('Built the sync service.')).toBeInTheDocument();
  expect(screen.getByText('Designed the REST API.')).toBeInTheDocument();
});

test('projects without a public URL do not create fake links', () => {
  render(<ProjectCard project={{ ...projects[0], url: null }} />);
  expect(screen.queryByRole('link')).not.toBeInTheDocument();
});

test('projects with a logo but no screenshot show the logo', () => {
  render(<ProjectCard project={{ ...projects[0], image: null, logo: { src: '/logo.svg', alt: 'Example logo' } }} />);
  expect(screen.getByRole('img', { name: 'Example logo' })).toHaveAttribute('src', '/logo.svg');
  expect(screen.queryByText('Project image coming soon')).not.toBeInTheDocument();
});

test('projects without an image or logo show a placeholder', () => {
  render(<ProjectCard project={{ ...projects[0], image: null, logo: null }} />);
  expect(screen.getByText('Project image coming soon')).toBeInTheDocument();
});

import { render, screen, within } from '@testing-library/react';
import App from '../App';
import { ui } from './ui';
import { LOCALES, localeFromPath } from './locales';
import { getContent } from '../data/content';
import * as base from '../data/portfolio';
import hy from '../data/translations/hy';
import ru from '../data/translations/ru';

test('every locale defines every interface label', () => {
  const keys = Object.keys(ui.en).sort();
  LOCALES.forEach(locale => expect(Object.keys(ui[locale.code]).sort()).toEqual(keys));
});

test('translations only override projects and experience that exist', () => {
  [hy, ru].forEach(translation => {
    Object.keys(translation.projects || {}).forEach(id => expect(base.projects.map(project => project.id)).toContain(id));
    Object.keys(translation.experience || {}).forEach(id => expect(base.experience.map(job => job.id)).toContain(id));
  });
});

test('translated content keeps the English structure, links and technologies', () => {
  const en = getContent('en');
  ['hy', 'ru'].forEach(code => {
    const content = getContent(code);
    expect(content.projects.map(project => project.url)).toEqual(en.projects.map(project => project.url));
    expect(content.portfolio.contact).toEqual(en.portfolio.contact);
    expect(content.navigation.map(item => item.href)).toEqual(en.navigation.map(item => item.href));
    expect(content.portfolio.about).not.toBe(en.portfolio.about);
  });
});

test('locale is detected from the page path', () => {
  expect(localeFromPath('/').code).toBe('en');
  expect(localeFromPath('/hy/').code).toBe('hy');
  expect(localeFromPath('/ru/').code).toBe('ru');
  expect(localeFromPath('/unknown/').code).toBe('en');
});

test.each([
  ['hy', 'Սերգեյն', 'Իմ մասին', 'Հիմնական նավիգացիա'],
  ['ru', 'Сергей', 'Обо мне', 'Основная навигация'],
])('renders the %s page with translated content and navigation', (code, firstName, aboutTitle, navigationName) => {
  render(<App locale={code} />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(firstName);
  expect(screen.getByRole('region', { name: aboutTitle })).toBeInTheDocument();
  const navigation = screen.getByRole('navigation', { name: navigationName });
  within(navigation).getAllByRole('link').forEach(link => {
    expect(document.getElementById(link.getAttribute('href').slice(1))).toBeInTheDocument();
  });
  expect(document.documentElement).toHaveAttribute('lang', code);
});

test('the language switcher links every locale and marks the current one', () => {
  render(<App locale="ru" />);
  const switcher = screen.getByRole('navigation', { name: 'Язык' });
  const links = within(switcher).getAllByRole('link');
  expect(links.map(link => link.getAttribute('href'))).toEqual(LOCALES.map(locale => locale.path));
  expect(within(switcher).getByRole('link', { name: 'РУ' })).toHaveAttribute('aria-current', 'page');
  expect(within(switcher).getByRole('link', { name: 'EN' })).not.toHaveAttribute('aria-current');
});

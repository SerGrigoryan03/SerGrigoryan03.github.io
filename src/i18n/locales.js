export const SITE_URL = 'https://sergrigoryan03.github.io';

// Each locale is pre-rendered to its own page (see scripts/prerender.js).
export const LOCALES = [
  { code: 'en', label: 'EN', name: 'English', path: '/', intl: 'en-GB', ogLocale: 'en_US' },
  { code: 'hy', label: 'ՀՅ', name: 'Հայերեն', path: '/hy/', intl: 'hy-AM', ogLocale: 'hy_AM' },
  { code: 'ru', label: 'РУ', name: 'Русский', path: '/ru/', intl: 'ru-RU', ogLocale: 'ru_RU' },
];

export const DEFAULT_LOCALE = LOCALES[0];

export function getLocale(code) {
  return LOCALES.find(locale => locale.code === code) || DEFAULT_LOCALE;
}

export function localeFromPath(pathname) {
  return LOCALES.find(locale => locale.path !== '/' && pathname.startsWith(locale.path)) || DEFAULT_LOCALE;
}

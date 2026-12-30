import { createContext, useContext } from 'react';
import { DEFAULT_LOCALE, getLocale } from './locales';
import { ui } from './ui';
import { getContent } from '../data/content';

export function createLocaleValue(code) {
  const locale = getLocale(code);
  const strings = ui[locale.code];
  const t = (key, vars = {}) => {
    const template = strings[key] ?? ui[DEFAULT_LOCALE.code][key] ?? key;
    return template.replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '');
  };
  return { locale, t, content: getContent(locale.code) };
}

// Components rendered outside a provider (e.g. in unit tests) get English.
export const LocaleContext = createContext(createLocaleValue(DEFAULT_LOCALE.code));

export function useLocale() {
  return useContext(LocaleContext);
}

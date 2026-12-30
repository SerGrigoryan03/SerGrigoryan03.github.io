import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { createLocaleValue } from './i18n/LocaleContext';

export { LOCALES, SITE_URL } from './i18n/locales';

export function render(code) {
  const { t } = createLocaleValue(code);
  return {
    html: renderToString(<StrictMode><App locale={code} /></StrictMode>),
    title: t('meta.title'),
    description: t('meta.description'),
  };
}

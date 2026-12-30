import { useEffect, useMemo } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import HomePage from './pages/HomePage';
import { LocaleContext, createLocaleValue } from './i18n/LocaleContext';

export default function App({ locale = 'en' }) {
  const value = useMemo(() => createLocaleValue(locale), [locale]);

  useEffect(() => {
    document.documentElement.lang = value.locale.code;
  }, [value]);

  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      disable: () => typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
    AOS.refresh();
  }, []);

  return (
    <LocaleContext.Provider value={value}>
      <HomePage />
    </LocaleContext.Provider>
  );
}

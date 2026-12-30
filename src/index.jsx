import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import './index.css';
import App from './App';
import { localeFromPath } from './i18n/locales';

const container = document.getElementById('root');
const app = <StrictMode><App locale={localeFromPath(window.location.pathname).code} /></StrictMode>;

// Production HTML is pre-rendered per locale by scripts/prerender.js; the dev server serves an empty root.
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}

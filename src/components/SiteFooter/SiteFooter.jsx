import styles from './SiteFooter.module.css';
import { useLocale } from '../../i18n/LocaleContext';

export default function SiteFooter({ name }) {
  const { t } = useLocale();
  return (
    <footer className={styles.footer}>
      {/* The year is pre-rendered at build time and may differ from the visitor's clock. */}
      <p suppressHydrationWarning>&copy; {new Date().getFullYear()} {name}</p>
      <a href="#home">{t('footer.top')}</a>
    </footer>
  );
}

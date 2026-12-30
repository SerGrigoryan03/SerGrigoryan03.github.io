import styles from './SiteFooter.module.css';

export default function SiteFooter({ name }) {
  return (
    <footer className={styles.footer}>
      {/* The year is pre-rendered at build time and may differ from the visitor's clock. */}
      <p suppressHydrationWarning>&copy; {new Date().getFullYear()} {name}</p>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}

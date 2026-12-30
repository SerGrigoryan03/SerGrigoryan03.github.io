import styles from './SkillsSection.module.css';
import { useLocale } from '../../i18n/LocaleContext';

export default function SkillsSection({ groups }) {
  const { t } = useLocale();
  return (
    <section id="skills" className={styles.section} aria-labelledby="skills-title">
      <h2 id="skills-title">{t('skills.title')}</h2>
      <dl className={styles.groups}>
        {groups.map(group => <div key={group.title}><dt>{group.title}</dt><dd>{group.items.join(' · ')}</dd></div>)}
      </dl>
    </section>
  );
}

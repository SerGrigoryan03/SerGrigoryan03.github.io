import ProjectCard from './ProjectCard';
import styles from './FeaturedWork.module.css';
import { useLocale } from '../../i18n/LocaleContext';

export default function FeaturedWork({ projects }) {
  const { t } = useLocale();
  return (
    <section id="work" className={styles.section} aria-labelledby="work-title">
      <div className={styles.heading}><h2 id="work-title">{t('work.title')}</h2><span aria-hidden="true" /></div>
      <div className={styles.grid}>
        {projects.map(project => <ProjectCard key={project.id} project={project} />)}
      </div>
    </section>
  );
}

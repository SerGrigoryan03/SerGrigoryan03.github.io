import styles from './FeaturedWork.module.css';
import { useLocale } from '../../i18n/LocaleContext';

export default function ProjectCard({ project }) {
  const { t } = useLocale();
  return (
    <article className={styles.card}>
      <div className={styles.imageArea}>
        {project.image ? (
          <img src={project.image.src} alt={project.image.alt} loading="lazy" width="560" height="350" />
        ) : project.logo ? (
          <div className={styles.logoPlate}><img src={project.logo.src} alt={project.logo.alt} loading="lazy" /></div>
        ) : (
          <div className={styles.imagePlaceholder}>
            <span aria-hidden="true">&lt;/&gt;</span>
            <small>{t('work.imageSoon')}</small>
          </div>
        )}
      </div>
      <div className={styles.cardBody}>
        <p className={styles.category}>{project.category}</p>
        <h3>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>
        {project.highlights?.length > 0 && <ul className={styles.highlights}>{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>}
        <ul className={styles.tags} aria-label={t('work.technologies', { title: project.title })}>
          {project.technologies.map(technology => <li key={technology}>{technology}</li>)}
        </ul>
        {project.url && <a className={styles.projectLink} href={project.url} target="_blank" rel="noopener noreferrer">{t('work.visit')} <span aria-hidden="true">↗</span><span className={styles.srOnly}> — {project.title} {t('newTab')}</span></a>}
      </div>
    </article>
  );
}

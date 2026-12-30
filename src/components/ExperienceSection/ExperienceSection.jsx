import styles from './ExperienceSection.module.css';
import { useLocale } from '../../i18n/LocaleContext';

function CompanyMark() {
  return <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m3 11 13-7 13 7-13 7-13-7Z" fill="currentColor" strokeLinejoin="round" /><path d="M8 15v8c5 4 11 4 16 0v-8M29 11v12" /></svg>;
}

export default function ExperienceSection({ experience }) {
  const { t } = useLocale();
  return (
    <section id="experience" className={styles.section} aria-labelledby="experience-title">
      <h2 id="experience-title">{t('experience.title')}</h2>
      <p className={styles.intro}>{t('experience.intro')}</p>
      <ol className={styles.timeline}>
        {experience.map((job, index) => (
          <li key={job.id} className={index === 0 ? styles.latest : undefined}>
            <div className={styles.dateColumn}>
              <p className={styles.period}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M7 3v4M17 3v4M3 11h18M7 15h2M11 15h2M15 15h2M7 18h2M11 18h2" /></svg>
                {job.period}
              </p>
            </div>
            <article className={styles.card} aria-label={t('experience.card', { role: job.role, company: job.company })} data-aos="fade-up" data-aos-delay={Math.min(index * 70, 210)}>
              <div className={styles.companyLogo} aria-hidden="true"><CompanyMark /></div>
              <div className={styles.details}>
                <p className={styles.company}>{job.company}</p>
                <h3>{job.role}</h3>
                {job.project && <p className={styles.project}>{job.project}</p>}
                <p className={styles.description}>{job.description}</p>
              </div>
              {(job.employmentType || job.url) && <div className={styles.actions}>
                {job.employmentType && <span className={styles.employmentType}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V3h8v4M3 12c5 3 13 3 18 0M10 13h4" /></svg>
                  {job.employmentType}
                </span>}
                {job.url && <a className={styles.openLink} href={job.url} target="_blank" rel="noopener noreferrer" aria-label={t('experience.open', { project: job.project })}><span aria-hidden="true">↗</span></a>}
              </div>}
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}

import styles from './AboutSection.module.css';
import { useLocale } from '../../i18n/LocaleContext';

function Icon({ type }) {
  const paths = {
    location: <><path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    work: <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V3h8v4M3 12c5 3 13 3 18 0M10 13h4" /></>,
    code: <path d="m8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16" />,
    education: <><path d="m2 8 10-5 10 5-10 5-10-5ZM6 10v7c4 3 8 3 12 0v-7M22 8v9" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[type]}</svg>;
}

export default function AboutSection({ profile }) {
  const { t, locale } = useLocale();
  return (
    <section id="about" className={styles.section} aria-labelledby="about-title">
      <div className={styles.panel}>
        <header className={styles.header}>
          <div><p className={styles.eyebrow}>{t('about.eyebrow')}</p><h2 id="about-title">{t('about.title')}</h2></div>
        </header>
        <div className={styles.block}>
          <h3>{profile.aboutHeadline}</h3>
          <p className={styles.bio}>{profile.about}</p>
          <div className={styles.meta}>
            <span><Icon type="location" />{profile.location}</span>
            <span><Icon type="work" />{profile.currentWork}</span>
          </div>
        </div>
        <div className={styles.block}>
          <h3>{t('about.highlights')}</h3>
          <dl className={styles.highlights}>
            <div><Icon type="code" /><dd>{profile.experienceYears}</dd><dt>{t('about.years')}</dt></div>
            <div><Icon type="work" /><dd className={styles.stack}>{profile.primaryTechnologies.map(technology => <span key={technology}>{technology}</span>)}</dd><dt>{t('about.ecosystem')}</dt></div>
          </dl>
        </div>
        <div className={styles.block}>
          <h3>{t('about.education')}</h3>
          <ol className={styles.education}>
            {profile.education.map(item => <li key={item.institution}>
              <div className={styles.educationHeading}>
                <span className={styles.educationIcon}><Icon type="education" /></span>
                <div><h4>{item.institution}</h4>{item.qualification && <p>{item.qualification}</p>}</div>
              </div>
              {item.status && <p className={styles.studyStatus}>{item.status}</p>}
              {(item.period || item.location) && <p className={styles.educationPeriod}>{[item.period, item.location].filter(Boolean).join(' · ')}</p>}
            </li>)}
          </ol>
        </div>
        <div className={styles.block}>
          <h3>{t('about.languages')}</h3>
          <div className={styles.languages}>{profile.languages.map(language => <span key={language}>{language}</span>)}</div>
        </div>
        {(profile.dateOfBirth || profile.drivingLicence) && <dl className={styles.personal}>
          {profile.dateOfBirth && <div><dt>{t('about.dateOfBirth')}</dt><dd><time dateTime={profile.dateOfBirth}>{new Intl.DateTimeFormat(locale.intl, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${profile.dateOfBirth}T00:00:00Z`))}</time></dd></div>}
          {profile.drivingLicence && <div><dt>{t('about.drivingLicence')}</dt><dd>{profile.drivingLicence}</dd></div>}
        </dl>}
      </div>
    </section>
  );
}

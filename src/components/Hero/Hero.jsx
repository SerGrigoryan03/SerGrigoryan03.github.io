import TechnologyOrbit from './TechnologyOrbit';
import CosmicScene from './CosmicScene';
import styles from './Hero.module.css';
import { useLocale } from '../../i18n/LocaleContext';

export default function Hero({ profile }) {
  const { hero } = profile;
  const { t } = useLocale();
  const suffix = t('hero.greetingSuffix') ? ` ${t('hero.greetingSuffix')}` : '';
  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <CosmicScene />
      <div className={styles.copy}>
        <h1 id="hero-title" aria-label={`${t('hero.greeting')} ${profile.name}${suffix}. ${hero.headline} ${hero.highlight}`}>
          <span className={styles.greeting}>{t('hero.greeting')} <span className={styles.name}>{profile.firstName || profile.name}</span>{suffix}</span>
          <span className={styles.headline}>{hero.headline}</span>
          <span className={styles.gradientText}>{hero.highlight}</span>
        </h1>
        <p className={styles.tagline}>{hero.tagline}</p>
        <span className={styles.divider} aria-hidden="true" />
        <p className={styles.summary}>{profile.summary}</p>
        <p className={styles.currentWork}>{profile.currentWork}</p>
        <div className={styles.actions}>
          <a className={styles.primaryAction} href={hero.primaryAction.href}>{hero.primaryAction.label} <span aria-hidden="true">→</span></a>
          <a className={styles.secondaryAction} href="#contact">{t('hero.talk')} <span aria-hidden="true">↗</span></a>
          {profile.cvUrl && <a className={styles.cvAction} href={profile.cvUrl} download>{t('cv.download')} <span aria-hidden="true">↓</span></a>}
        </div>
        <ul className={styles.highlights} aria-label={t('hero.focus')}>
          {hero.highlights.map(item => (
            <li key={item.title}><span aria-hidden="true">{item.icon}</span><div><strong>{item.title}</strong><small>{item.subtitle}</small></div></li>
          ))}
        </ul>
      </div>
      <div className={styles.visual}>
        <div className={styles.aura} aria-hidden="true" />
        <div className={styles.orbitTrack} aria-hidden="true" />
        <div className={styles.secondTrack} aria-hidden="true" />
        <div className={styles.portraitFrame}>
          {profile.portrait?.framed ? (
            <div className={styles.photoFrame}>
              <img className={styles.photo} src={profile.portrait.src} alt={profile.portrait.alt} width="720" height="960" fetchPriority="high" />
            </div>
          ) : profile.portrait ? (
            <img className={styles.portrait} src={profile.portrait.src} alt={profile.portrait.alt} width="864" height="1152" fetchPriority="high" />
          ) : (
            <div className={styles.portraitPlaceholder} aria-label={t('hero.portraitPlaceholder')}><span>{profile.initials}</span><small>{t('hero.portraitSoon')}</small></div>
          )}
        </div>
        <TechnologyOrbit technologies={profile.technologies} />
      </div>
    </section>
  );
}

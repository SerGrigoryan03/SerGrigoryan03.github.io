import { useState } from 'react';
import reactLogo from '../../assets/brands/react/react.svg';
import typescriptLogo from '../../assets/brands/typescript/typescript.svg';
import nodejsLogo from '../../assets/brands/nodejs/nodejs.svg';
import nextjsLogo from '../../assets/brands/nextjs/nextjs.svg';
import gitLogo from '../../assets/brands/git/git.svg';
import githubLogo from '../../assets/brands/github/github-white.svg';
import javascriptLogo from '../../assets/brands/javascript/javascript.svg';
import { siDocker, siMongodb, siNestjs, siPostgresql, siRedis } from 'simple-icons';
import styles from './TechnologyOrbit.module.css';
import { useLocale } from '../../i18n/LocaleContext';

// simple-icons ships single-path marks; render them in their brand colour.
const brandIcon = icon => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#${icon.hex}" d="${icon.path}"/></svg>`)}`;

// React Native uses the React atom mark; keep its name visible to distinguish it.
const logos = {
  React: reactLogo,
  TypeScript: typescriptLogo,
  'Node.js': nodejsLogo,
  'Next.js': nextjsLogo,
  'React Native': reactLogo,
  Git: gitLogo,
  GitHub: githubLogo,
  JavaScript: javascriptLogo,
  NestJS: brandIcon(siNestjs),
  PostgreSQL: brandIcon(siPostgresql),
  MongoDB: brandIcon(siMongodb),
  Redis: brandIcon(siRedis),
  Docker: brandIcon(siDocker),
};

const ORBIT_DURATION_SECONDS = 24;
const SPIN_DURATION_SECONDS = 16;
// Rounded cross-sections fill the corners between the front and back faces.
const BODY_LAYERS = Array.from({ length: 11 }, (_, index) => index - 5);

function getOrbitStyles(index, count) {
  // Equal path-length fractions and one shared duration preserve spacing
  // throughout the orbit, including when every animation is paused.
  const progress = index / count;
  const angle = progress * Math.PI * 2;

  return {
    '--phase': `${-ORBIT_DURATION_SECONDS * progress}s`,
    '--spin-phase': `${-SPIN_DURATION_SECONDS * progress}s`,
    '--position': `${progress * 100}%`,
    '--fallback-x': `${50 + 43 * Math.cos(angle)}%`,
    '--fallback-y': `${50 + 36 * Math.sin(angle)}%`,
  };
}

export default function TechnologyOrbit({ technologies }) {
  const [paused, setPaused] = useState(false);
  const { t } = useLocale();

  return (
    <>
      <ul className={styles.orbit} aria-label={t('orbit.label')} data-paused={paused} style={{ '--orbit-duration': `${ORBIT_DURATION_SECONDS}s`, '--spin-duration': `${SPIN_DURATION_SECONDS}s` }}>
        {technologies.map((technology, index) => (
          <li key={technology} className={styles.badge} style={getOrbitStyles(index, technologies.length)}>
            <div className={styles.tile}>
              {BODY_LAYERS.map(depth => (
                <div key={depth} className={styles.bodyLayer} style={{ '--layer-depth': `${depth}px` }} aria-hidden="true" />
              ))}
              <div className={`${styles.edge} ${styles.edgeLeft}`} aria-hidden="true" />
              <div className={`${styles.edge} ${styles.edgeRight}`} aria-hidden="true" />
              <div className={`${styles.edge} ${styles.edgeTop}`} aria-hidden="true" />
              <div className={`${styles.edge} ${styles.edgeBottom}`} aria-hidden="true" />
              <div className={`${styles.face} ${styles.front}`}>
                {logos[technology] && <img src={logos[technology]} alt="" width="40" height="40" draggable="false" />}
                <span>{technology}</span>
              </div>
              <div className={`${styles.face} ${styles.back}`} aria-hidden="true" data-label={technology}>
                {logos[technology] && <img src={logos[technology]} alt="" width="40" height="40" draggable="false" />}
              </div>
            </div>
          </li>
        ))}
      </ul>
      <button className={styles.pauseButton} type="button" onClick={() => setPaused(value => !value)} aria-label={t('orbit.pauseLabel')} aria-pressed={paused}>
        {paused ? t('orbit.resume') : t('orbit.pause')}
      </button>
    </>
  );
}

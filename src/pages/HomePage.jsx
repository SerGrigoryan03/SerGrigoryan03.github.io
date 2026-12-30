import SiteHeader from '../components/SiteHeader/SiteHeader';
import Hero from '../components/Hero/Hero';
import AboutSection from '../components/AboutSection/AboutSection';
import FeaturedWork from '../components/FeaturedWork/FeaturedWork';
import SiteFooter from '../components/SiteFooter/SiteFooter';
import ContactLinks from '../components/ContactLinks/ContactLinks';
import SkillsSection from '../components/SkillsSection/SkillsSection';
import ExperienceSection from '../components/ExperienceSection/ExperienceSection';
import CertificationsSection from '../components/CertificationsSection/CertificationsSection';
import { useLocale } from '../i18n/LocaleContext';
import styles from './HomePage.module.css';

export default function HomePage() {
  const { t, content } = useLocale();
  const { portfolio, navigation, projects, skillGroups, experience, certificationGroups } = content;
  const showProjects = projects.length > 0;
  const showCertifications = certificationGroups.length > 0;
  const hidden = [!showProjects && '#work', !showCertifications && '#certifications'];
  const links = navigation.filter(item => !hidden.includes(item.href));

  return (
    <div className={styles.page}>
      <a className={styles.skipLink} href="#main">{t('skipLink')}</a>
      <SiteHeader initials={portfolio.initials} name={portfolio.name} navigation={links} cvUrl={portfolio.cvUrl} />
      <main id="main">
        <Hero profile={portfolio} />
        <AboutSection profile={portfolio} />
        {showProjects && <FeaturedWork projects={projects} />}
        <SkillsSection groups={skillGroups} />
        <ExperienceSection experience={experience} />
        {showCertifications && <CertificationsSection groups={certificationGroups} />}
        <section id="contact" className={styles.contact} aria-labelledby="contact-title">
          <h2 id="contact-title">{t('contact.title')}</h2>
          <ContactLinks contact={portfolio.contact} />
        </section>
      </main>
      <SiteFooter name={portfolio.name} />
    </div>
  );
}

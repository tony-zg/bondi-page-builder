import styles from './HeroSection.module.css';
import type { HeroSectionType } from '../../types/sections';

const HeroSection: React.FC<HeroSectionType> = ({
  heading,
  subheading,
  image,
  cta
}) => (
  <section className={styles.hero} style={{ backgroundImage: `url(${image})` }}>
    <div className={styles.overlay}></div>
    <div className={styles.content}>
      <h2>{heading}</h2>
      <p>{subheading}</p>
      {cta && (
        <a href={cta.link} className={styles.button}>
          {cta.text}
        </a>
      )}
    </div>
  </section>
);

export default HeroSection;

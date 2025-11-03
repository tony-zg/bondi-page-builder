import styles from './CtaBanner.module.css';
import type { CtaBannerType } from '../../types/sections';

const CtaBanner: React.FC<CtaBannerType> = ({ heading, buttonText, link }) => (
  <section className={styles.banner}>
    <h3>{heading}</h3>
    <a href={link} className={styles.button}>
      {buttonText}
    </a>
  </section>
);

export default CtaBanner;

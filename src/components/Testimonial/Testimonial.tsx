import styles from './Testimonial.module.css';
import type { TestimonialType } from '../../types/sections';

const Testimonial: React.FC<TestimonialType> = ({ heading, testimonials }) => (
  <section className={styles.wrapper}>
    <h3 className={styles.title}>{heading}</h3>
    <div className={styles.grid}>
      {testimonials.map((t, i) => (
        <div key={i} className={styles.card}>
          <p className={styles.quote}>“{t.quote}”</p>
          <p className={styles.name}>{t.name}</p>
          <p className={styles.company}>{t.company}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonial;

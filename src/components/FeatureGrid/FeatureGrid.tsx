import styles from './FeatureGrid.module.css';
import type { FeatureGridType } from '../../types/sections';

const FeatureGrid: React.FC<FeatureGridType> = ({ heading, features }) => (
  <section className={styles.section}>
    <h3>{heading}</h3>
    <div className={styles.grid}>
      {features.map((f, i) => (
        <div key={i} className={styles.card}>
          <div className={styles.icon}>{f.icon || '⭐'}</div>
          <h4>{f.title}</h4>
          <p>{f.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default FeatureGrid;

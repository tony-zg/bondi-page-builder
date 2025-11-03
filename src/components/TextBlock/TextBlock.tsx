import styles from './TextBlock.module.css';
import type { TextBlockType } from '../../types/sections';

const TextBlock: React.FC<TextBlockType> = ({ heading, body }) => (
  <section className={styles.block}>
    <h3>{heading}</h3>
    <p>{body}</p>
  </section>
);

export default TextBlock;

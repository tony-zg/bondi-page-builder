import { useEffect, useState } from 'react';
import HeroSection from '../../components/HeroSection/HeroSection';
import TextBlock from '../../components/TextBlock/TextBlock';
import FeatureGrid from '../../components/FeatureGrid/FeatureGrid';
import Testimonial from '../../components/Testimonial/Testimonial';
import CtaBanner from '../../components/CtaBanner/CtaBanner';
import styles from './Home.module.css';
import type { PageData, Section } from '../../types/sections';

const Home: React.FC = () => {
  const [pageData, setPageData] = useState<PageData | null>(null);
  const apiUrl = import.meta.env.VITE_API_URL || '/data/pageData.json';

  useEffect(() => {
    fetch(apiUrl)
      .then(res => res.json())
      .then(data => setPageData(data))
      .catch(err => console.error('❌ Failed to load JSON', err));
  }, [apiUrl]);

  const renderSection = (section: Section, i: number) => {
    switch (section.type) {
      case 'hero':
        return <HeroSection key={i} {...section} />;
      case 'textBlock':
        return <TextBlock key={i} {...section} />;
      case 'featureGrid':
        return <FeatureGrid key={i} {...section} />;
      case 'testimonial':
        return <Testimonial key={i} {...section} />;
      case 'ctaBanner':
        return <CtaBanner key={i} {...section} />;
      default:
        return null;
    }
  };

  if (!pageData) return <p className={styles.loading}>Loading...</p>;

  return (
    <main className={styles.container}>
      <h1 className={styles.title}>{pageData.title}</h1>
      {pageData.sections.map(renderSection)}
    </main>
  );
};

export default Home;

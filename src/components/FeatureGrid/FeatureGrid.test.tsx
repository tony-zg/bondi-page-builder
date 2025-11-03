import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import FeatureGrid from './FeatureGrid';
import type { FeatureGridType } from '../../types/sections';

describe('FeatureGrid', () => {
  const mockData: FeatureGridType = {
    type: 'featureGrid',
    heading: 'Why Choose Us',
    features: [
      {
        icon: '🚀',
        title: 'Performance Driven',
        description: 'Data-backed strategies that deliver measurable growth.'
      },
      {
        icon: '💡',
        title: 'Innovative Thinking',
        description: 'Creative solutions powered by technology and insight.'
      },
      {
        icon: '🤝',
        title: 'Collaborative Approach',
        description: 'We partner closely with clients for shared success.'
      }
    ]
  };

  it('renders heading correctly', () => {
    render(<FeatureGrid {...mockData} />);
    expect(
      screen.getByRole('heading', { name: /why choose us/i })
    ).toBeInTheDocument();
  });

  it('renders all feature items', () => {
    render(<FeatureGrid {...mockData} />);
    mockData.features.forEach(feature => {
      expect(screen.getByText(feature.title)).toBeInTheDocument();
      expect(screen.getByText(feature.description)).toBeInTheDocument();
    });
  });

  it('renders the correct number of features', () => {
    render(<FeatureGrid {...mockData} />);
    const featureCards = screen.getAllByRole('heading', { level: 4 });
    expect(featureCards).toHaveLength(mockData.features.length);
  });

  it('matches snapshot', () => {
    const { asFragment } = render(<FeatureGrid {...mockData} />);
    expect(asFragment()).toMatchSnapshot();
  });
});

import { render, screen } from '@testing-library/react';
import HeroSection from './HeroSection';
import { describe, it, expect } from 'vitest';
import type { HeroSectionType } from '../../types/sections';

describe('HeroSection', () => {
  const mockData: HeroSectionType = {
    type: 'hero',
    heading: 'Experience Innovation with Bondi',
    subheading: 'Powering digital transformation.',
    image: '/images/hero-banner.jpg',
    cta: {
      text: 'Get Started',
      link: '/contact'
    }
  };

  it('renders heading and subheading', () => {
    render(<HeroSection {...mockData} />);
    expect(
      screen.getByRole('heading', { name: /experience innovation with bondi/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/powering digital transformation/i)
    ).toBeInTheDocument();
  });

  it('renders CTA link correctly', () => {
    render(<HeroSection {...mockData} />);
    const button = screen.getByRole('link', { name: /get started/i });
    expect(button).toBeInTheDocument();
    expect(button).toHaveAttribute('href', '/contact');
  });
});

import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Testimonial from './Testimonial';
import type { TestimonialType } from '../../types/sections';

describe('Testimonial', () => {
  const mockData: TestimonialType = {
    type: 'testimonial',
    heading: 'What Our Clients Say',
    testimonials: [
      {
        name: 'Sarah Lee',
        company: 'BrightWorks',
        quote:
          'Bondi transformed our customer engagement strategy — results within weeks!'
      },
      {
        name: 'Tom Nguyen',
        company: 'RetailCo',
        quote: 'Smart, responsive, and genuinely invested in our success.'
      }
    ]
  };

  it('renders the heading correctly', () => {
    render(<Testimonial {...mockData} />);
    expect(
      screen.getByRole('heading', { name: /what our clients say/i })
    ).toBeInTheDocument();
  });

  it('renders all testimonial quotes, names, and companies', () => {
    render(<Testimonial {...mockData} />);
    mockData.testimonials.forEach(t => {
      expect(screen.getByText(t.name)).toBeInTheDocument();
      expect(screen.getByText(t.company)).toBeInTheDocument();
      // quotes include curly marks — so use regex for flexible match
      expect(screen.getByText(new RegExp(t.quote, 'i'))).toBeInTheDocument();
    });
  });

  it('renders the correct number of testimonial cards', () => {
    render(<Testimonial {...mockData} />);
    const cards = screen.getAllByRole('paragraph');
    expect(cards.length).toBeGreaterThanOrEqual(
      mockData.testimonials.length * 3
    );
  });

  it('matches snapshot', () => {
    const { asFragment } = render(<Testimonial {...mockData} />);
    expect(asFragment()).toMatchSnapshot();
  });
});

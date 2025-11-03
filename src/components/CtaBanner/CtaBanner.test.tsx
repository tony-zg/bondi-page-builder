import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import CtaBanner from './CtaBanner';
import type { CtaBannerType } from '../../types/sections';

describe('CtaBanner', () => {
  const mockData: CtaBannerType = {
    type: 'ctaBanner',
    heading: 'Ready to Grow?',
    buttonText: 'Get started',
    link: '/contact'
  };

  it('renders the heading correctly', () => {
    render(<CtaBanner {...mockData} />);
    const headingElement = screen.getByText(mockData.heading);
    expect(headingElement).toBeDefined();
    expect(headingElement.tagName).toBe('H3');
  });

  it('renders the button with correct text', () => {
    render(<CtaBanner {...mockData} />);
    const buttonElement = screen.getByText(mockData.buttonText);
    expect(buttonElement).toBeDefined();
    expect(buttonElement.tagName).toBe('A');
  });

  it('button has the correct link', () => {
    render(<CtaBanner {...mockData} />);
    const buttonElement = screen.getByText(
      mockData.buttonText
    ) as HTMLAnchorElement;
    expect(buttonElement.href).toContain(mockData.link);
  });
});

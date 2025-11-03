import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import TextBlock from './TextBlock';

import type { TextBlockType } from '../../types/sections';

describe('TextBlock', () => {
  const mockData: TextBlockType = {
    type: 'textBlock',
    heading: 'About Bondi',
    body: 'Bondi is a leading provider of digital marketing solutions.'
  };

  it('renders heading and body text', () => {
    render(<TextBlock {...mockData} />);

    expect(
      screen.getByRole('heading', { name: /about bondi/i })
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        /bondi is a leading provider of digital marketing solutions/i
      )
    ).toBeInTheDocument();
  });

  it('matches snapshot', () => {
    const { asFragment } = render(<TextBlock {...mockData} />);
    expect(asFragment()).toMatchSnapshot();
  });
});

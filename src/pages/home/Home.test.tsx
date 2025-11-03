// Home.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Home from './Home';

describe('Home component', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('shows loading state initially', () => {
    render(<Home />);
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('fetches and displays page title', async () => {
    const mockData = {
      title: 'Bondi Marketing Homepage',
      slug: 'home',
      sections: []
    };

    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockData)
      } as Response)
    );

    render(<Home />);

    await waitFor(() =>
      expect(screen.getByText('Bondi Marketing Homepage')).toBeInTheDocument()
    );
  });

  it('renders a hero section when present', async () => {
    const mockData = {
      title: 'Bondi Site',
      sections: [
        {
          type: 'hero',
          heading: 'Experience Innovation with Bondi',
          subheading:
            'Powering digital transformation through creativity and technology',
          image: '/images/hero-banner.jpg',
          cta: { text: 'Get Started', link: '/contact' }
        }
      ]
    };

    globalThis.fetch = vi.fn(() =>
      Promise.resolve({
        json: () => Promise.resolve(mockData)
      } as Response)
    );

    render(<Home />);

    await waitFor(() =>
      expect(
        screen.getByText('Experience Innovation with Bondi')
      ).toBeInTheDocument()
    );
  });

  it('logs an error when fetch fails', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    globalThis.fetch = vi.fn(() => Promise.reject('Network error'));

    render(<Home />);

    await waitFor(() => expect(consoleSpy).toHaveBeenCalled());
  });
});

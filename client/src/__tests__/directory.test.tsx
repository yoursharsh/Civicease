import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import '../i18n';
import { switchLanguage } from '../i18n';
import { Home } from '../pages/Home';
import { ServicesDirectory } from '../pages/ServicesDirectory';

describe('Home Top-6 Landing & Dedicated /services 50-Guide Directory', () => {
  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  beforeEach(async () => {
    localStorage.clear();
    await switchLanguage('en');
    // jsdom does not implement scrollIntoView by default
    Element.prototype.scrollIntoView = vi.fn();
  });

  it('renders exactly 6 curated service cards on Home, all 8 category jump links, and Explore all 50 CTA', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services" element={<ServicesDirectory />} />
        </Routes>
      </MemoryRouter>,
    );

    const grid = screen.getByTestId('home-featured-grid');
    const featuredLinks = within(grid).getAllByRole('link');
    expect(featuredLinks).toHaveLength(6);

    // Explore all 50 guides (+44 more) links cleanly to /services
    const exploreCta = screen.getByRole('link', { name: /Explore all 50 guides \(\+44 more\)/i });
    expect(exploreCta).toHaveAttribute('href', '/services');

    // Quick category jump links exist for all 8 categories (including Utilities & MSME)
    expect(screen.getByRole('link', { name: /Utilities & MSME/i })).toHaveAttribute(
      'href',
      '/services?category=utilities-msme',
    );
    expect(screen.getByRole('link', { name: /TS Welfare/i })).toHaveAttribute(
      'href',
      '/services?category=ts-welfare',
    );

    // Offline pack button shows ~165 KB size cue
    expect(
      screen.getByRole('button', { name: /Save all 50 guides offline \(~165 KB\)/i }),
    ).toBeInTheDocument();

    // Hero search submits directly to /services?q=...
    const heroInput = screen.getByRole('combobox', {
      name: /Search all 50 government service guides/i,
    });
    fireEvent.change(heroInput, { target: { value: 'Bhu Bharati' } });
    fireEvent.submit(heroInput.closest('form')!);

    expect(
      screen.getByRole('heading', { name: /All 50 government service guides/i }),
    ).toBeInTheDocument();
    const dirGrid = screen.getByTestId('directory-cards-grid');
    expect(within(dirGrid).getByText(/Bhu Bharati Land Records/i)).toBeInTheDocument();
  });

  it('paginates All 50 services at 12 per page on /services, supports Show all 50, and filters by search, category, and audience', () => {
    render(
      <MemoryRouter initialEntries={['/services']}>
        <Routes>
          <Route path="/services" element={<ServicesDirectory />} />
        </Routes>
      </MemoryRouter>,
    );

    // Page 1 shows 12 of 50 cards
    expect(screen.getByTestId('directory-results-summary')).toHaveTextContent(
      'Showing 12 of 50 guides',
    );
    expect(within(screen.getByTestId('directory-cards-grid')).getAllByRole('link')).toHaveLength(
      12,
    );

    // Navigate to Page 5 (remaining 2 of 50 cards)
    fireEvent.click(screen.getByRole('button', { name: '5' }));
    expect(screen.getByTestId('directory-results-summary')).toHaveTextContent(
      'Showing 2 of 50 guides',
    );
    expect(within(screen.getByTestId('directory-cards-grid')).getAllByRole('link')).toHaveLength(2);

    // Expand Show all 50 -> displays all 50 cards
    const showAllButtons = screen.getAllByRole('button', { name: /Show all 50/i });
    fireEvent.click(showAllButtons[0]);
    expect(within(screen.getByTestId('directory-cards-grid')).getAllByRole('link')).toHaveLength(
      50,
    );

    // Category filter: Utilities & MSME -> 6 guides
    fireEvent.click(screen.getByRole('tab', { name: /Utilities & MSME/i }));
    expect(screen.getByTestId('directory-results-summary')).toHaveTextContent(
      'Showing 6 of 6 guides',
    );
    expect(within(screen.getByTestId('directory-cards-grid')).getAllByRole('link')).toHaveLength(6);

    // Audience filter + Reset -> search Telugu across all 50
    fireEvent.click(screen.getByRole('button', { name: /Reset filters/i }));
    fireEvent.click(screen.getByRole('button', { name: /^Farmer$/i }));
    expect(
      within(screen.getByTestId('directory-cards-grid')).getByText(/Rythu Bharosa/i),
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Reset filters/i }));
    const searchInput = screen.getByLabelText(/Search 50 services/i);
    fireEvent.change(searchInput, { target: { value: 'ఉద్యమ్' } });
    expect(
      within(screen.getByTestId('directory-cards-grid')).getByText(/Udyam MSME Registration/i),
    ).toBeInTheDocument();
  });
});

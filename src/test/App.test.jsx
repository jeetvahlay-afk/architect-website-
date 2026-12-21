import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AppRoutes } from '../App';

beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
});

describe('RK Architect Application', () => {
  it('renders homepage with RK Architect branding and construction-first hero', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>
    );

    expect(screen.getAllByText(/RK Architect/i).length).toBeGreaterThan(0);
    expect(
      screen.getByRole('heading', { name: /Structure, Space & Execution Built to Endure/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Explore Construction/i })).toHaveAttribute(
      'href',
      '/construction'
    );
  });

  it('navigates to Construction page and switches construction stages', async () => {
    render(
      <MemoryRouter initialEntries={['/construction']}>
        <AppRoutes />
      </MemoryRouter>
    );

    const heading = await screen.findByRole('heading', {
      name: /Precision Civil & Turnkey Construction/i,
    });
    expect(heading).toBeInTheDocument();

    const stage2Tab = screen.getByRole('tab', { name: /Structural Framework/i });
    fireEvent.click(stage2Tab);
    expect(stage2Tab).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText(/40% COMPLETE/i)).toBeInTheDocument();
  });

  it('supports floor selection on Architecture page', async () => {
    render(
      <MemoryRouter initialEntries={['/architecture']}>
        <AppRoutes />
      </MemoryRouter>
    );

    await screen.findByRole('heading', { name: /Architecture & Spatial Planning/i });
    const level1Btn = screen.getByRole('button', { name: /L01 Level 01/i });
    fireEvent.click(level1Btn);

    expect(
      screen.getByText(/Studio Workspaces & Cantilevered Viewing Deck/i)
    ).toBeInTheDocument();
  });

  it('supports material and lighting selection on Interior Design page', async () => {
    render(
      <MemoryRouter initialEntries={['/interior-design']}>
        <AppRoutes />
      </MemoryRouter>
    );

    await screen.findByRole('heading', { name: /Interior Design & Material Craft/i });
    const travertineBtn = screen.getByRole('button', { name: /Travertine/i });
    fireEvent.click(travertineBtn);
    expect(travertineBtn).toHaveClass('scene-ctrl-btn--active');
  });

  it('filters projects by category on Projects page', async () => {
    render(
      <MemoryRouter initialEntries={['/projects']}>
        <AppRoutes />
      </MemoryRouter>
    );

    await screen.findByRole('heading', { name: /Selected Works & Studies/i });
    const archFilter = screen.getByRole('button', { name: 'Architecture' });
    fireEvent.click(archFilter);

    expect(screen.getByText(/Courtyard Pavilion/i)).toBeInTheDocument();
    expect(screen.queryByText(/Atrium Logistics & Industrial Hub/i)).not.toBeInTheDocument();
  });

  it('validates Contact form and shows unconfigured endpoint notice rather than fake success', async () => {
    render(
      <MemoryRouter initialEntries={['/contact']}>
        <AppRoutes />
      </MemoryRouter>
    );

    const submitBtn = await screen.findByRole('button', { name: /Submit Enquiry/i });
    fireEvent.click(submitBtn);

    expect(screen.getByText(/Full name is required/i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Aarav Patel' } });
    fireEvent.change(screen.getByLabelText(/Email Address/i), {
      target: { value: 'aarav@example.com' },
    });
    fireEvent.change(screen.getByLabelText(/Phone Number/i), {
      target: { value: '+91 9800000000' },
    });
    fireEvent.change(screen.getByLabelText(/Project Requirements/i), {
      target: { value: 'Commercial RCC construction enquiry' },
    });

    fireEvent.click(submitBtn);

    await waitFor(() => {
      expect(
        screen.getByText(/No submission backend is configured yet/i)
      ).toBeInTheDocument();
    });
  });
});

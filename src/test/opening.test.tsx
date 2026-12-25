import { act, cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CinematicOpening } from '@/components/franchise/opening';

afterEach(() => { cleanup(); vi.useRealTimers(); vi.restoreAllMocks(); });
describe('cinematic opening', () => {
  it('reveals the page after 2.5 seconds, not before 2 seconds', () => {
    vi.useFakeTimers();
    render(<CinematicOpening><button>Homepage</button></CinematicOpening>);
    act(() => { vi.advanceTimersByTime(2000); });
    expect(screen.getByRole('region', { name: 'Terai Tigers opening' })).toBeInTheDocument();
    expect(screen.getByText('Homepage').parentElement).toHaveAttribute('inert');
    act(() => { vi.advanceTimersByTime(500); });
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
    expect(screen.getByText('Homepage').parentElement).not.toHaveAttribute('inert');
  });
  it('lets visitors skip immediately', () => {
    render(<CinematicOpening>Homepage</CinematicOpening>);
    fireEvent.click(screen.getByRole('button', { name: 'Skip opening →' }));
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
  });
  it('skips the opening for reduced motion', () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList);
    render(<CinematicOpening>Homepage</CinematicOpening>);
    expect(screen.queryByRole('region')).not.toBeInTheDocument();
  });
});
// @vitest-environment jsdom
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { ErrorBoundary } from './error-boundary';

const Broken = (): never => {
  throw new Error('Cannot read properties of undefined');
};

describe('ErrorBoundary', () => {
  it('shows what failed instead of a blank screen, and lets you close it', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const onClose = vi.fn();
    render(
      <ErrorBoundary label="Votacions" onClose={onClose}>
        <Broken />
      </ErrorBoundary>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Votacions: alguna cosa ha fallat');
    expect(screen.getByRole('alert')).toHaveTextContent('Cannot read properties of undefined');
    await userEvent.click(screen.getByRole('button', { name: 'Tanca' }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('renders its children when nothing fails', () => {
    render(
      <ErrorBoundary label="Pis Stop" actionLabel="Torna a carregar" onClose={vi.fn()}>
        <p>Tot bé</p>
      </ErrorBoundary>,
    );
    expect(screen.getByText('Tot bé')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});

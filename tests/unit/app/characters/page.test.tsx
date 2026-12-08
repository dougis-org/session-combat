import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import CharactersPage from '@/app/characters/page';

jest.mock('@/lib/components/ProtectedRoute', () => ({
  ProtectedRoute: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe('CharactersPage', () => {
  beforeEach(() => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([
          {
            id: 'char-1',
            name: 'Hero',
            classes: [{ class: 'Fighter', level: 1 }],
            hp: 10,
            maxHp: 10,
            ac: 10,
            characterType: 'character',
            abilityScores: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 }
          }
        ])
      })
    ) as jest.Mock;
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('renders loading state initially', () => {
    render(<CharactersPage />);
    expect(screen.getByText('Loading characters...')).toBeInTheDocument();
  });

  it('loads and displays characters', async () => {
    render(<CharactersPage />);
    
    await waitFor(() => {
      expect(screen.getByText('Hero')).toBeInTheDocument();
    });
    
    expect(global.fetch).toHaveBeenCalledWith('/api/characters');
  });

  const deleteCalls = () =>
    (global.fetch as jest.Mock).mock.calls.filter(([, init]) => init?.method === 'DELETE');

  async function openDeleteDialog() {
    render(<CharactersPage />);
    await waitFor(() => expect(screen.getByText('Hero')).toBeInTheDocument());
    fireEvent.click(screen.getByRole('button', { name: /^delete$/i }));
  }

  it('T1: confirming the dialog deletes the clicked character once', async () => {
    await openDeleteDialog();

    expect(screen.getByText('Delete character?')).toBeInTheDocument();
    expect(screen.getByTestId('confirm-dialog-confirm')).toHaveTextContent('Delete');
    expect(screen.getByTestId('confirm-dialog-cancel')).toHaveTextContent('Keep');
    expect(deleteCalls()).toHaveLength(0);

    fireEvent.click(screen.getByTestId('confirm-dialog-confirm'));

    await waitFor(() => expect(deleteCalls()).toHaveLength(1));
    expect(deleteCalls()[0][0]).toBe('/api/characters/char-1');
  });

  it('T2: cancelling the dialog sends no DELETE', async () => {
    await openDeleteDialog();

    fireEvent.click(screen.getByTestId('confirm-dialog-cancel'));

    expect(screen.queryByTestId('confirm-dialog-confirm')).not.toBeInTheDocument();
    expect(deleteCalls()).toHaveLength(0);
  });
});

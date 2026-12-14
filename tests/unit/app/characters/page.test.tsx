import React from 'react';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CharactersPage from '@/app/characters/page';

const mockOpenHelp = jest.fn();
jest.mock('@/lib/components/help/helpContext', () => ({
  useHelp: () => ({ openHelp: (...args: unknown[]) => mockOpenHelp(...args) }),
  useOptionalHelp: () => ({ openHelp: (...args: unknown[]) => mockOpenHelp(...args) }),
}));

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

describe('CharactersPage help', () => {
  beforeEach(() => {
    window.localStorage.clear();
    mockOpenHelp.mockClear();
  });

  function mockCharacters(list: unknown[]) {
    global.fetch = jest.fn(() =>
      Promise.resolve({ ok: true, json: () => Promise.resolve(list) }),
    ) as jest.Mock;
  }

  it('TC-11: empty state guides manual vs D&D Beyond and opens the topic', async () => {
    mockCharacters([]);
    render(<CharactersPage />);
    expect(await screen.findByText('No characters yet')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Create your first character' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Import your first character' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'How this works' }));
    expect(mockOpenHelp).toHaveBeenCalledWith('player/characters-and-dndbeyond', undefined);
  });

  it('TC-11: the empty-state import CTA opens the import panel', async () => {
    mockCharacters([]);
    render(<CharactersPage />);
    await userEvent.click(await screen.findByRole('button', { name: 'Import your first character' }));
    expect(screen.getByLabelText('Publicly Available Character URL')).toBeInTheDocument();
  });

  it('TC-17: D&D Beyond import renders a HelpTip that deep-links to the topic', async () => {
    mockCharacters([]);
    render(<CharactersPage />);
    await screen.findByText('No characters yet');
    await userEvent.click(screen.getByRole('button', { name: 'Help: Import from D&D Beyond' }));
    expect(await screen.findByText(/Set the D&D Beyond sheet to Public/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Read more' }));
    expect(mockOpenHelp).toHaveBeenCalledWith('player/characters-and-dndbeyond', 'dndbeyond-import');
  });
});

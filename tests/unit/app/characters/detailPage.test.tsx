import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import CharacterDetailPage from '@/app/characters/[id]/page';
import userEvent from '@testing-library/user-event';
import { useParams, useRouter } from 'next/navigation';

const mockOpenHelp = jest.fn();
jest.mock('@/lib/components/help/helpContext', () => ({
  useHelp: () => ({ openHelp: (...args: unknown[]) => mockOpenHelp(...args) }),
  useOptionalHelp: () => ({ openHelp: (...args: unknown[]) => mockOpenHelp(...args) }),
}));

jest.mock('next/navigation', () => ({
  useParams: jest.fn(),
  useRouter: jest.fn(),
}));

jest.mock('@/lib/components/ProtectedRoute', () => ({
  ProtectedRoute: ({ children }: { children: React.ReactNode }) => <>{children}</>,
}));

describe('CharacterDetailPage', () => {
  beforeEach(() => {
    (useParams as jest.Mock).mockReturnValue({ id: 'char-1' });
    (useRouter as jest.Mock).mockReturnValue({ push: jest.fn() });
    
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({
          id: 'char-1',
          name: 'Hero',
          classes: [{ class: 'Fighter', level: 1 }],
          hp: 10,
          maxHp: 10,
          ac: 10,
          abilityScores: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 }
        })
      })
    ) as jest.Mock;
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('renders loading state initially', () => {
    render(<CharacterDetailPage />);
    expect(screen.getByText('Loading character...')).toBeInTheDocument();
  });

  it('loads and displays character', async () => {
    render(<CharacterDetailPage />);
    
    await waitFor(() => {
      expect(screen.getByText('Hero')).toBeInTheDocument();
    });
    
    expect(global.fetch).toHaveBeenCalledWith('/api/characters/char-1');
  });

  it('handles error state', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: false,
        status: 404,
      })
    ) as jest.Mock;

    render(<CharacterDetailPage />);
    
    await waitFor(() => {
      expect(screen.getByText('Character not found')).toBeInTheDocument();
    });
  });

  it('TC-17: a synced D&D Beyond character shows a re-sync HelpTip', async () => {
    window.localStorage.clear();
    mockOpenHelp.mockClear();
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve({
          id: 'char-1',
          name: 'Hero',
          classes: [{ class: 'Fighter', level: 1 }],
          hp: 10,
          maxHp: 10,
          ac: 10,
          abilityScores: { str: 10, dex: 10, con: 10, int: 10, wis: 10, cha: 10 },
          externalSync: { provider: 'dndbeyond', url: 'https://www.dndbeyond.com/characters/1' },
        })
      })
    ) as jest.Mock;

    render(<CharacterDetailPage />);
    await screen.findByRole('button', { name: 'Sync from D&D Beyond' });
    await userEvent.click(screen.getByRole('button', { name: 'Help: Re-sync overwrites the character' }));
    expect(await screen.findByText(/fully replaces the character/)).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Read more' }));
    expect(mockOpenHelp).toHaveBeenCalledWith('player/characters-and-dndbeyond', 'resync-overwrite');
  });

  it('does not show the re-sync HelpTip for a manual character', async () => {
    render(<CharacterDetailPage />);
    await screen.findByText('Hero');
    expect(screen.queryByRole('button', { name: /^Help:/ })).not.toBeInTheDocument();
  });
});

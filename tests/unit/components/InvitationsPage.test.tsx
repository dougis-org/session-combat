import React from 'react';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MockFetchResponse } from '@/tests/unit/helpers/mockFetchResponse';

jest.mock('@/lib/components/ProtectedRoute', () => ({
  ProtectedRoute: ({ children }: { children: React.ReactNode }) =>
    React.createElement(React.Fragment, null, children),
}));

jest.mock('@/lib/components/ui', () => ({
  ErrorBanner: ({ message }: { message: string | null }) =>
    message ? React.createElement('div', { role: 'alert' }, message) : null,
  LoadingState: ({ label }: { label: string }) =>
    React.createElement('div', { 'data-testid': 'loading' }, label),
}));

const openHelp = jest.fn();
jest.mock('@/lib/components/help/helpContext', () => ({
  useHelp: () => ({ openHelp }),
  useOptionalHelp: () => ({ openHelp }),
}));

import InvitationsPage from '@/app/invitations/page';
import { CampaignsContent } from '@/app/campaigns/page';

function jsonResponse(body: unknown, status = 200): Response {
  return new MockFetchResponse(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  }) as unknown as Response;
}

const MOCK_INVITATIONS = [
  {
    id: 'inv-1',
    campaignId: 'camp-1',
    campaignName: 'Dragon Heist',
    invitedBy: 'dungeonmaster',
    invitedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'inv-2',
    campaignId: 'camp-2',
    campaignName: 'Curse of Strahd',
    invitedBy: 'otherDM',
    invitedAt: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
  },
];

let originalFetch: typeof global.fetch;

beforeEach(() => {
  window.localStorage.clear();
  openHelp.mockReset();
  originalFetch = global.fetch;
  jest.useFakeTimers({ advanceTimers: true });
});

afterEach(() => {
  global.fetch = originalFetch;
  jest.runOnlyPendingTimers();
  jest.useRealTimers();
});

describe('InvitationsPage', () => {
  it('renders loading state while fetch is pending', () => {
    global.fetch = jest.fn(() => new Promise(() => {})) as unknown as jest.MockedFunction<typeof fetch>;
    render(<InvitationsPage />);
    expect(screen.getByTestId('loading')).toBeInTheDocument();
  });

  it('renders error banner when fetch fails', async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error('Network error'))) as unknown as jest.MockedFunction<typeof fetch>;
    render(<InvitationsPage />);
    await waitFor(() => {
      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
  });

  it('renders empty state when invitations list is empty', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve(jsonResponse({ invitations: [] }))
    ) as unknown as jest.MockedFunction<typeof fetch>;
    render(<InvitationsPage />);
    await waitFor(() => {
      expect(screen.getByText('No pending invitations')).toBeInTheDocument();
    });
  });

  it('renders invite rows with campaign name, invitedBy, relative time', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve(jsonResponse({ invitations: MOCK_INVITATIONS }))
    ) as unknown as jest.MockedFunction<typeof fetch>;
    render(<InvitationsPage />);
    await waitFor(() => {
      expect(screen.getByText('Dragon Heist')).toBeInTheDocument();
    });
    expect(screen.getByText('Invited by: dungeonmaster')).toBeInTheDocument();
    expect(screen.getByText(/2 days ago/)).toBeInTheDocument();
    expect(screen.getByText('Curse of Strahd')).toBeInTheDocument();
  });

  it('Accept click calls PATCH with { action: "accept" }, removes invite from list, shows success toast', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime.bind(jest) });
    let fetchCalls = 0;
    global.fetch = jest.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
      if (init?.method === 'PATCH') return jsonResponse({ status: 'accepted' });
      fetchCalls++;
      return jsonResponse({ invitations: fetchCalls === 1 ? MOCK_INVITATIONS : [] });
    }) as jest.MockedFunction<typeof fetch>;

    render(<InvitationsPage />);
    await waitFor(() => expect(screen.getByText('Dragon Heist')).toBeInTheDocument());

    const acceptButtons = screen.getAllByRole('button', { name: /accept/i });
    await user.click(acceptButtons[0]);

    await waitFor(() => {
      const patchCall = (global.fetch as jest.MockedFunction<typeof fetch>).mock.calls.find(
        ([, init]) => (init as RequestInit)?.method === 'PATCH'
      );
      expect(patchCall).toBeDefined();
      expect(JSON.parse((patchCall![1] as RequestInit).body as string)).toEqual({ action: 'accept' });
    });

    await waitFor(() => expect(screen.queryByText('Dragon Heist')).not.toBeInTheDocument());
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Joined "Dragon Heist"!'));
  });

  it('Decline click calls PATCH with { action: "decline" }, removes invite from list, shows success toast', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime.bind(jest) });
    let fetchCalls = 0;
    global.fetch = jest.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
      if (init?.method === 'PATCH') return jsonResponse({ status: 'declined' });
      fetchCalls++;
      return jsonResponse({ invitations: fetchCalls === 1 ? MOCK_INVITATIONS : [] });
    }) as jest.MockedFunction<typeof fetch>;

    render(<InvitationsPage />);
    await waitFor(() => expect(screen.getByText('Dragon Heist')).toBeInTheDocument());

    const declineButtons = screen.getAllByRole('button', { name: /decline/i });
    await user.click(declineButtons[0]);

    await waitFor(() => {
      const patchCall = (global.fetch as jest.MockedFunction<typeof fetch>).mock.calls.find(
        ([, init]) => (init as RequestInit)?.method === 'PATCH'
      );
      expect(patchCall).toBeDefined();
      expect(JSON.parse((patchCall![1] as RequestInit).body as string)).toEqual({ action: 'decline' });
    });

    await waitFor(() => expect(screen.queryByText('Dragon Heist')).not.toBeInTheDocument());
    await waitFor(() => expect(screen.getByRole('status')).toHaveTextContent('Declined "Dragon Heist"'));
  });

  it('T6: Accept success shows an Open Campaign link to /campaigns/[id]; Decline does not', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime.bind(jest) });
    let fetchCalls = 0;
    global.fetch = jest.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
      if (init?.method === 'PATCH') return jsonResponse({ status: 'ok' });
      fetchCalls++;
      return jsonResponse({ invitations: fetchCalls === 1 ? MOCK_INVITATIONS : [] });
    }) as jest.MockedFunction<typeof fetch>;

    render(<InvitationsPage />);
    await waitFor(() => expect(screen.getByText('Dragon Heist')).toBeInTheDocument());
    expect(screen.queryByRole('link', { name: /Open Campaign/ })).not.toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: /accept/i })[0]);

    const link = await screen.findByRole('link', { name: /Open Campaign/ });
    expect(link).toHaveAttribute('href', '/campaigns/camp-1');
  });

  it('Accept failure renders error banner and keeps invite in list', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime.bind(jest) });
    global.fetch = jest.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
      if (init?.method === 'PATCH') return jsonResponse({ error: 'Failed' }, 500);
      return jsonResponse({ invitations: MOCK_INVITATIONS });
    }) as jest.MockedFunction<typeof fetch>;

    render(<InvitationsPage />);
    await waitFor(() => expect(screen.getByText('Dragon Heist')).toBeInTheDocument());

    const acceptButtons = screen.getAllByRole('button', { name: /accept/i });
    await user.click(acceptButtons[0]);

    await waitFor(() => expect(screen.getByRole('alert')).toBeInTheDocument());
    expect(screen.getByText('Dragon Heist')).toBeInTheDocument();
  });

  it('Decline failure renders error banner and keeps invite in list', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime.bind(jest) });
    global.fetch = jest.fn(async (_input: RequestInfo | URL, init?: RequestInit) => {
      if (init?.method === 'PATCH') return jsonResponse({ error: 'Failed' }, 500);
      return jsonResponse({ invitations: MOCK_INVITATIONS });
    }) as jest.MockedFunction<typeof fetch>;

    render(<InvitationsPage />);
    await waitFor(() => expect(screen.getByText('Dragon Heist')).toBeInTheDocument());

    const declineButtons = screen.getAllByRole('button', { name: /decline/i });
    await user.click(declineButtons[0]);

    await waitFor(() => expect(screen.getByRole('alert')).toBeInTheDocument());
    expect(screen.getByText('Dragon Heist')).toBeInTheDocument();
  });
});

describe('InvitationsPage onboarding', () => {
  const PLAYER_TITLE = 'Player Join & Play Checklist';

  it('TC-09: renders the player checklist unchecked with no extra fetches', async () => {
    global.fetch = jest.fn(() =>
      Promise.resolve(jsonResponse({ invitations: MOCK_INVITATIONS }))
    ) as unknown as jest.MockedFunction<typeof fetch>;
    render(<InvitationsPage />);
    const region = await screen.findByRole('region', { name: PLAYER_TITLE });
    expect(within(region).queryAllByRole('listitem')).toHaveLength(0);
    await userEvent.click(within(region).getByRole('button', { expanded: false }));
    const items = within(region).getAllByRole('listitem');
    expect(items).toHaveLength(4);
    items.forEach((li) => expect(within(li).getByText('To do')).toBeInTheDocument());
    expect(within(region).getByRole('link', { name: 'Create or Import Character' })).toHaveAttribute(
      'href',
      '/characters',
    );
    expect(within(region).getByRole('link', { name: 'Assign Character to Party' })).toHaveAttribute(
      'href',
      '/campaigns',
    );
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect((global.fetch as jest.Mock).mock.calls[0][0]).toBe('/api/me/invitations');
  });

  it('TC-10: dismissing persists and suppresses the checklist on /campaigns too', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime.bind(jest) });
    global.fetch = jest.fn(() =>
      Promise.resolve(jsonResponse({ invitations: [] }))
    ) as unknown as jest.MockedFunction<typeof fetch>;
    const first = render(<InvitationsPage />);
    await screen.findByRole('region', { name: PLAYER_TITLE });
    await user.click(screen.getByRole('button', { name: 'Dismiss checklist' }));
    expect(screen.queryByRole('region', { name: PLAYER_TITLE })).not.toBeInTheDocument();
    first.unmount();

    // A fresh mount (as after navigation) still hides it.
    global.fetch = jest.fn(() =>
      Promise.resolve(jsonResponse({ invitations: [] }))
    ) as unknown as jest.MockedFunction<typeof fetch>;
    const second = render(<InvitationsPage />);
    await screen.findByText('No pending invitations');
    expect(screen.queryByRole('region', { name: PLAYER_TITLE })).not.toBeInTheDocument();
    second.unmount();

    const playerCampaign = {
      id: 'pl-1',
      name: 'Player Campaign',
      chapters: [],
      status: 'active',
      memberRole: 'player',
      memberStatus: 'active',
    };
    global.fetch = jest.fn(async (input: RequestInfo | URL) => {
      const url = input.toString();
      if (url === '/api/campaigns') return jsonResponse([playerCampaign]);
      if (url === '/api/campaigns/global') return jsonResponse([]);
      return jsonResponse([]);
    }) as unknown as jest.MockedFunction<typeof fetch>;
    render(<CampaignsContent />);
    await screen.findByText('Your Campaigns (Player)');
    expect(screen.queryByRole('region', { name: PLAYER_TITLE })).not.toBeInTheDocument();
  });

  it('TC-13: empty state explains invites and links to /campaigns', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime.bind(jest) });
    global.fetch = jest.fn(() =>
      Promise.resolve(jsonResponse({ invitations: [] }))
    ) as unknown as jest.MockedFunction<typeof fetch>;
    render(<InvitationsPage />);
    expect(await screen.findByText('No pending invitations')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Go to Campaigns' })).toHaveAttribute('href', '/campaigns');
    await user.click(screen.getByRole('button', { name: 'How this works' }));
    expect(openHelp).toHaveBeenCalledWith('player/joining-campaigns-and-parties', undefined);
  });
});

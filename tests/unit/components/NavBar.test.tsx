import { MockFetchResponse } from '@/tests/unit/helpers/mockFetchResponse';

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string; [k: string]: unknown }) =>
    React.createElement('a', { href, ...rest }, children),
}));

jest.mock('@/lib/hooks/useAuth', () => ({
  useAuth: jest.fn(),
}));

jest.mock('@/lib/components/help/helpContext', () => ({
  useHelp: jest.fn(),
}));

import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NavBar } from '@/lib/components/NavBar';
import { useAuth } from '@/lib/hooks/useAuth';
import { useHelp } from '@/lib/components/help/helpContext';

const mockedUseAuth = jest.mocked(useAuth);
const mockedUseHelp = jest.mocked(useHelp);
const openHelp = jest.fn();
const openFeedback = jest.fn();

beforeEach(() => {
  openHelp.mockReset();
  openFeedback.mockReset();
  mockedUseHelp.mockReturnValue({
    isOpen: false, slug: null, anchor: null, feedbackOpen: false,
    openHelp, closeHelp: jest.fn(), openFeedback, restoreFocus: jest.fn(),
  } as ReturnType<typeof useHelp>);
});

function mockAuth(overrides: Partial<ReturnType<typeof useAuth>>) {
  mockedUseAuth.mockReturnValue({
    isAuthenticated: false, loading: false, logout: jest.fn() as any,
    user: null, login: jest.fn() as any, register: jest.fn() as any, error: null,
    ...overrides,
  });
}

describe('NavBar', () => {
  let originalFetch: typeof global.fetch;

  beforeEach(() => {
    originalFetch = global.fetch;
    global.fetch = jest.fn(() =>
      Promise.resolve(new MockFetchResponse(JSON.stringify({ invitations: [] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      }) as unknown as Response)
    ) as unknown as jest.MockedFunction<typeof fetch>;
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it('renders all navigation links with correct hrefs', () => {
    mockAuth({});
    render(<NavBar />);
    expect(screen.getByRole('link', { name: 'Campaigns' })).toHaveAttribute('href', '/campaigns');
    expect(screen.getByRole('link', { name: 'Encounters' })).toHaveAttribute('href', '/encounters');
    expect(screen.getByRole('link', { name: 'Parties' })).toHaveAttribute('href', '/parties');
    expect(screen.getByRole('link', { name: 'Characters' })).toHaveAttribute('href', '/characters');
    expect(screen.getByRole('link', { name: 'Monsters' })).toHaveAttribute('href', '/monsters');
    expect(screen.getByRole('link', { name: 'Combat' })).toHaveAttribute('href', '/combat');
    expect(screen.getByRole('link', { name: 'Spells' })).toHaveAttribute('href', '/spells');
  });

  it('allows navigation links and controls to wrap on narrow viewports', () => {
    mockAuth({});
    const { container } = render(<NavBar />);
    const row = container.querySelector('nav > div');
    expect(row?.className).toContain('flex-wrap');
  });

  it('does not show the account menu when not authenticated', () => {
    mockAuth({});
    render(<NavBar />);
    expect(screen.queryByTestId('user-menu-trigger')).not.toBeInTheDocument();
    expect(screen.queryByTestId('logout-button')).not.toBeInTheDocument();
  });

  it('does not show the account menu while loading', () => {
    mockAuth({ isAuthenticated: true, loading: true });
    render(<NavBar />);
    expect(screen.queryByTestId('user-menu-trigger')).not.toBeInTheDocument();
    expect(screen.queryByTestId('logout-button')).not.toBeInTheDocument();
  });

  it('shows the account menu trigger when authenticated and not loading', () => {
    mockAuth({ isAuthenticated: true, user: { userId: 'u1', email: 'u@test.com' } });
    render(<NavBar />);
    expect(screen.getByTestId('user-menu-trigger')).toBeInTheDocument();
  });

  it('has no standalone Logout button as a direct child of the nav row', () => {
    mockAuth({ isAuthenticated: true, user: { userId: 'u1', email: 'u@test.com' } });
    render(<NavBar />);
    // logout is only reachable after opening the account menu
    expect(screen.queryByTestId('logout-button')).not.toBeInTheDocument();
    // ...but the account menu trigger and the help button both remain
    expect(screen.getByTestId('user-menu-trigger')).toBeInTheDocument();
    expect(screen.getByTestId('help-button')).toBeInTheDocument();
  });

  it('calls logout when logout is activated from the account menu', async () => {
    const user = userEvent.setup();
    const logout = jest.fn().mockResolvedValue(undefined) as any;
    mockAuth({ isAuthenticated: true, user: { userId: 'u1', email: 'u@test.com' }, logout });
    render(<NavBar />);
    await user.click(screen.getByTestId('user-menu-trigger'));
    await user.click(await screen.findByTestId('logout-button'));
    expect(logout).toHaveBeenCalledTimes(1);
  });

  it('shows help button when authenticated and not loading', () => {
    mockAuth({ isAuthenticated: true, user: { userId: 'u1', email: 'u@test.com' } });
    render(<NavBar />);
    expect(screen.getByTestId('help-button')).toBeInTheDocument();
  });

  it('does not show help button when not authenticated', () => {
    mockAuth({ isAuthenticated: false, loading: false });
    render(<NavBar />);
    expect(screen.queryByTestId('help-button')).not.toBeInTheDocument();
  });

  it('does not show help button while loading', () => {
    mockAuth({ isAuthenticated: true, loading: true });
    render(<NavBar />);
    expect(screen.queryByTestId('help-button')).not.toBeInTheDocument();
  });

  it('help button exposes dialog popup semantics and "Open help" name', () => {
    mockAuth({ isAuthenticated: true, user: { userId: 'u1', email: 'u@test.com' } });
    render(<NavBar />);
    const btn = screen.getByTestId('help-button');
    expect(btn).toHaveAttribute('aria-haspopup', 'dialog');
    expect(btn).toHaveAttribute('aria-label', 'Open help');
    expect(screen.getByRole('button', { name: 'Open help' })).toBe(btn);
  });

  it('clicking help button calls openHelp once with no args and not openFeedback', async () => {
    const user = userEvent.setup();
    mockAuth({ isAuthenticated: true, user: { userId: 'u1', email: 'u@test.com' } });
    render(<NavBar />);
    await user.click(screen.getByTestId('help-button'));
    expect(openHelp).toHaveBeenCalledTimes(1);
    expect(openHelp).toHaveBeenCalledWith();
    expect(openFeedback).not.toHaveBeenCalled();
  });

  it('does not render a feedback dialog itself and keeps feedback-button off the nav row', async () => {
    mockAuth({ isAuthenticated: true, user: { userId: 'u1', email: 'u@test.com' } });
    render(<NavBar />);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.queryByTestId('feedback-button')).not.toBeInTheDocument();
  });
});

function jsonResponse(body: unknown, status = 200): Response {
  return new MockFetchResponse(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  }) as unknown as Response;
}

describe('NavBar — invitations badge', () => {
  let originalFetch: typeof global.fetch;

  beforeEach(() => {
    originalFetch = global.fetch;
  });

  afterEach(() => {
    global.fetch = originalFetch;
  });

  it('renders "Invitations (2)" link when fetch returns 2 invitations', async () => {
    mockAuth({ isAuthenticated: true, loading: false, user: { userId: 'u1', email: 'u@test.com' } });
    global.fetch = jest.fn(() =>
      Promise.resolve(jsonResponse({ invitations: [{ id: '1' }, { id: '2' }] }))
    ) as unknown as jest.MockedFunction<typeof fetch>;
    render(<NavBar />);
    await waitFor(() => {
      expect(screen.getByRole('link', { name: 'Invitations (2)' })).toHaveAttribute('href', '/invitations');
    });
  });

  it('does not render invitations link when fetch returns empty list', async () => {
    mockAuth({ isAuthenticated: true, loading: false, user: { userId: 'u1', email: 'u@test.com' } });
    global.fetch = jest.fn(() =>
      Promise.resolve(jsonResponse({ invitations: [] }))
    ) as unknown as jest.MockedFunction<typeof fetch>;
    render(<NavBar />);
    await waitFor(() => expect(global.fetch).toHaveBeenCalled());
    expect(screen.queryByRole('link', { name: /invitations/i })).not.toBeInTheDocument();
  });

  it('does not render invitations link when unauthenticated', () => {
    mockAuth({ isAuthenticated: false, loading: false });
    global.fetch = jest.fn() as jest.MockedFunction<typeof fetch>;
    render(<NavBar />);
    expect(screen.queryByRole('link', { name: /invitations/i })).not.toBeInTheDocument();
    expect(global.fetch).not.toHaveBeenCalled();
  });

  it('does not render invitations link when fetch throws error', async () => {
    mockAuth({ isAuthenticated: true, loading: false, user: { userId: 'u1', email: 'u@test.com' } });
    global.fetch = jest.fn(() => Promise.reject(new Error('Network error'))) as unknown as jest.MockedFunction<typeof fetch>;
    render(<NavBar />);
    await waitFor(() => expect(global.fetch).toHaveBeenCalled());
    expect(screen.queryByRole('link', { name: /invitations/i })).not.toBeInTheDocument();
  });
});

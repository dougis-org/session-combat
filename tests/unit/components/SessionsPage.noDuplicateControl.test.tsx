import React from 'react';
import { render, screen } from '@testing-library/react';

jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href }: { children: React.ReactNode; href: string }) =>
    React.createElement('a', { href }, children),
}));
jest.mock('next/navigation', () => ({ useParams: () => ({ id: 'camp-1' }) }));
jest.mock('@/lib/components/ProtectedRoute', () => ({
  ProtectedRoute: ({ children }: { children: React.ReactNode }) =>
    React.createElement(React.Fragment, null, children),
}));
jest.mock('@/lib/components/SessionControl', () => ({
  SessionControl: () => React.createElement('div', { 'data-testid': 'session-control' }),
}));
jest.mock('@/lib/hooks/useCampaignContext', () => ({
  useCampaignContext: jest.fn(() => ({
    context: { campaign: { id: 'camp-1', activeSessionId: null }, parties: [], allMembers: [] },
    loading: false,
    error: null,
    refresh: jest.fn(),
  })),
}));
jest.mock('@/lib/hooks/useIsDM', () => ({
  useIsDM: jest.fn(() => ({ isDM: true, loading: false })),
}));

describe('SessionsPage — no duplicate SessionControl (#909)', () => {
  it('does not render SessionControl (campaign layout owns it)', async () => {
    global.fetch = jest.fn(async () => ({ ok: true, json: async () => [] }) as unknown as Response) as typeof fetch;
    const { default: SessionsPage } = await import('@/app/campaigns/[id]/sessions/page');
    render(React.createElement(SessionsPage));
    await screen.findByText('No sessions logged yet.');
    expect(screen.queryByTestId('session-control')).not.toBeInTheDocument();
  });
});

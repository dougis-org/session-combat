import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ActiveCampaignBanner } from '@/lib/components/ActiveCampaignBanner';

// Mock Next.js Link
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, onClick }: any) =>
    React.createElement('a', { href, onClick }, children),
}));

// Mock Modal since we need it for multiple campaigns
jest.mock('@/lib/components/Modal', () => ({
  Modal: ({ isOpen, onClose, title, children }: any) =>
    isOpen ? (
      <div data-testid="modal">
        <h2>{title}</h2>
        <button onClick={onClose}>Close modal</button>
        {children}
      </div>
    ) : null,
}));

describe('ActiveCampaignBanner', () => {
  let mockFetch: jest.Mock;

  beforeEach(() => {
    sessionStorage.clear();
    mockFetch = jest.fn();
    global.fetch = mockFetch;
  });

  afterEach(() => {
    jest.resetAllMocks();
  });

  it('renders nothing if no campaigns are returned', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [],
    });

    render(<ActiveCampaignBanner />);

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledWith('/api/campaigns');
    });

    expect(screen.queryByText(/in-progress/i)).not.toBeInTheDocument();
  });

  it('renders a banner linking to the combat page if exactly one active campaign is returned', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [
          { id: 'camp1', name: 'Campaign 1', status: 'active', memberRole: 'dm', memberStatus: 'active' },
          { id: 'camp2', name: 'Campaign 2', status: 'archived', memberRole: 'dm', memberStatus: 'active' }
        ],
    });

    render(<ActiveCampaignBanner />);

    await waitFor(() => {
      expect(screen.getByText('Campaign 1')).toBeInTheDocument();
      expect(screen.getByText(/is in-progress/i)).toBeInTheDocument();
    });

    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', '/campaigns/camp1/combat');
  });

  it('opens a modal with links if multiple active campaigns are returned', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [
          { id: 'camp1', name: 'Campaign 1', status: 'active', memberRole: 'dm', memberStatus: 'active' },
          { id: 'camp2', name: 'Campaign 2', status: 'active', memberRole: 'dm', memberStatus: 'active' }
        ],
    });

    render(<ActiveCampaignBanner />);

    await waitFor(() => {
      expect(screen.getByText(/You have 2 in-progress campaigns/i)).toBeInTheDocument();
    });

    // Click the banner to open the modal
    const button = screen.getByRole('button', { name: /View campaigns/i });
    await userEvent.click(button);

    const link1 = screen.getByRole('link', { name: /Campaign 1/i });
    expect(link1).toHaveAttribute('href', '/campaigns/camp1/combat');
    const link2 = screen.getByRole('link', { name: /Campaign 2/i });
    expect(link2).toHaveAttribute('href', '/campaigns/camp2/combat');
  });

  it('hides the banner and sets sessionStorage when dismiss is clicked', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [{ id: 'camp1', name: 'Campaign 1', status: 'active', memberRole: 'dm', memberStatus: 'active' }],
    });

    render(<ActiveCampaignBanner />);

    await waitFor(() => {
      expect(screen.getByText('Campaign 1')).toBeInTheDocument();
      expect(screen.getByText(/is in-progress/i)).toBeInTheDocument();
    });

    const dismissButton = screen.getByRole('button', { name: /Dismiss/i });
    await userEvent.click(dismissButton);

    expect(screen.queryByText('Campaign 1')).not.toBeInTheDocument();
    expect(sessionStorage.getItem('dismissed-campaign-banner')).toBe('true');
  });

  it('does not fetch and renders nothing if already dismissed in sessionStorage', async () => {
    sessionStorage.setItem('dismissed-campaign-banner', 'true');

    render(<ActiveCampaignBanner />);

    expect(mockFetch).not.toHaveBeenCalled();
    expect(screen.queryByText(/in-progress/i)).not.toBeInTheDocument();
  });

  it('handles fetch failures gracefully without crashing', async () => {
    mockFetch.mockRejectedValueOnce(new Error('Network error'));

    render(<ActiveCampaignBanner />);

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalled();
    });

    expect(screen.queryByText(/in-progress/i)).not.toBeInTheDocument();
  });

  it('excludes archived campaigns and campaigns where membership is not active', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { id: 'a', name: 'Archived', status: 'archived', memberRole: 'dm', memberStatus: 'active' },
        { id: 'b', name: 'Invited', status: 'active', memberRole: 'player', memberStatus: 'invited' },
      ],
    });

    render(<ActiveCampaignBanner />);
    await waitFor(() => expect(mockFetch).toHaveBeenCalled());
    await new Promise((r) => setTimeout(r, 0));

    expect(screen.queryByText(/in-progress/i)).not.toBeInTheDocument();
  });

  it('lists DM campaigns before player campaigns', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [
        { id: 'p', name: 'Player Camp', status: 'active', memberRole: 'player', memberStatus: 'active' },
        { id: 'd', name: 'DM Camp', status: 'active', memberRole: 'dm', memberStatus: 'active' },
      ],
    });

    render(<ActiveCampaignBanner />);
    await userEvent.click(await screen.findByRole('button', { name: /View campaigns/i }));

    const links = screen.getAllByRole('link');
    expect(links[0]).toHaveAttribute('href', '/campaigns/d/combat');
    expect(links[1]).toHaveAttribute('href', '/campaigns/p/combat');
  });

  it('ignores malformed array elements without breaking valid active campaigns', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => [
        null,
        'invalid',
        { status: 'active', memberStatus: 'active', name: 'Missing Id' },
        { id: '', name: 'Empty Id', status: 'active', memberStatus: 'active' },
        { id: 'bad-name', name: 123, status: 'active', memberStatus: 'active' },
        { id: 'valid', name: 'Valid Camp', status: 'active', memberRole: 'dm', memberStatus: 'active' },
      ],
    });

    render(<ActiveCampaignBanner />);

    await waitFor(() => {
      expect(screen.getByText('Valid Camp')).toBeInTheDocument();
    });
    expect(screen.getByRole('link')).toHaveAttribute('href', '/campaigns/valid/combat');
  });
});

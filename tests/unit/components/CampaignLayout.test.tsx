// tests/unit/components/CampaignLayout.test.tsx
import { render, screen, waitFor, act } from '@testing-library/react';
import '@testing-library/jest-dom';
import CampaignLayout from '@/app/campaigns/[id]/layout';
import { useIsDM } from '@/lib/hooks/useIsDM';

// Dynamic mock for next/navigation
let mockPathname = '/campaigns/test-id';
jest.mock('next/navigation', () => ({
  useParams: () => ({ id: 'test-id' }),
  usePathname: () => mockPathname,
}));

jest.mock('@/lib/hooks/useIsDM', () => ({
  CampaignRoleProvider: ({ children }: { children?: React.ReactNode }) => <>{children}</>,
  useIsDM: jest.fn(),
}));

const mockUseIsDM = jest.mocked(useIsDM);

// Mock CampaignChat to capture every prop CampaignLayout wires it with, so
// we can assert no session-related prop is passed (the coupling this change
// removes) while still capturing onSizeChange, which legitimately remains.
let capturedCampaignChatProps: Record<string, unknown> = {}
let capturedOnSizeChange: ((isLarge: boolean) => void) | undefined
jest.mock('@/lib/components/CampaignChat', () => ({
  CampaignChat: (props: { onSizeChange?: (isLarge: boolean) => void }) => {
    capturedCampaignChatProps = props
    capturedOnSizeChange = props.onSizeChange
    return <div data-testid="campaign-chat" />
  },
}));

// Mock SessionControl to capture every prop CampaignLayout wires it with
let capturedSessionControlProps: Record<string, unknown> = {}
jest.mock('@/lib/components/SessionControl', () => ({
  SessionControl: (props: { campaignId?: string }) => {
    capturedSessionControlProps = props
    return <div data-testid="session-control" />
  },
}));

// Mock next/link to be a plain <a> tag
jest.mock('next/link', () => {
  const MockLink = ({ children, href, ...rest }: any) => <a href={href} {...rest}>{children}</a>;
  MockLink.displayName = 'MockLink';
  return {
    __esModule: true,
    default: MockLink,
  };
});

describe('CampaignLayout', () => {
  beforeEach(() => {
    capturedOnSizeChange = undefined;
    capturedCampaignChatProps = {};
    capturedSessionControlProps = {};
    mockPathname = '/campaigns/test-id';
    mockUseIsDM.mockReturnValue({ isDM: false, loading: false, error: null });
    global.fetch = jest.fn(() =>
      Promise.resolve({
        ok: true,
        json: async () => ({ name: 'Test Campaign', activeSessionId: 'session-123' }),
      } as Response)
    ) as jest.Mock;
  });

  test('TC-3.1: All four tabs render for a DM', async () => {
    mockUseIsDM.mockReturnValue({ isDM: true, loading: false, error: null });
    render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    expect(screen.getByRole('link', { name: 'Members' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Sessions' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Prompts' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Library' })).toBeInTheDocument();
  });

  test('TC-1.1 (was TC-3.2): Members tab active on exact Members path', async () => {
    mockPathname = '/campaigns/test-id';
    render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    const tab = screen.getByRole('link', { name: 'Members' });
    expect(tab).toHaveClass('bg-blue-600');
    expect(tab).not.toHaveClass('border-b-2');
    expect(screen.getByRole('link', { name: 'Sessions' })).not.toHaveClass('bg-blue-600');
    expect(screen.getByRole('link', { name: 'Sessions' })).not.toHaveClass('border-b-2');
  });

  test('TC-1.2 (was TC-3.3): Sessions tab active on Sessions path', async () => {
    mockPathname = '/campaigns/test-id/sessions';
    render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    const tab = screen.getByRole('link', { name: 'Sessions' });
    expect(tab).toHaveClass('bg-blue-600');
    expect(screen.getByRole('link', { name: 'Members' })).not.toHaveClass('bg-blue-600');
  });

  test('T3: Prompts tab is hidden for a player; other tabs remain', async () => {
    render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    expect(screen.queryByRole('link', { name: 'Prompts' })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Library' })).toBeInTheDocument();
  });

  test('TC-1.3 (was TC-3.4): Prompts tab active on Prompts path', async () => {
    mockUseIsDM.mockReturnValue({ isDM: true, loading: false, error: null });
    mockPathname = '/campaigns/test-id/prompts';
    render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    const tab = screen.getByRole('link', { name: 'Prompts' });
    expect(tab).toHaveClass('bg-blue-600');
    expect(screen.getByRole('link', { name: 'Members' })).not.toHaveClass('bg-blue-600');
  });

  test('TC-1.4 (was TC-3.5): Library tab active on Library path', async () => {
    mockPathname = '/campaigns/test-id/library';
    render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    const tab = screen.getByRole('link', { name: 'Library' });
    expect(tab).toHaveClass('bg-blue-600');
    expect(screen.getByRole('link', { name: 'Members' })).not.toHaveClass('bg-blue-600');
  });

  test('TC-1.5 (was TC-3.6): Sessions tab active on nested sessions sub-route', async () => {
    mockPathname = '/campaigns/test-id/sessions/some-session-id';
    render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    const tab = screen.getByRole('link', { name: 'Sessions' });
    expect(tab).toHaveClass('bg-blue-600');
  });

  test('TC-1.6: Default (non-isChatLarge) branch renders a bg-gray-900 min-h-screen wrapper around header/nav/children', async () => {
    mockPathname = '/campaigns/test-id';
    render(
      <CampaignLayout>
        <div data-testid="child-content">Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    const child = screen.getByTestId('child-content');
    const wrapper = child.closest('.bg-gray-900');
    expect(wrapper).not.toBeNull();
    expect(wrapper).toHaveClass('min-h-screen');
    expect(wrapper).toContainElement(screen.getByTestId('campaign-chat'));
  });

  test('TC-1.7: isChatLarge branch renders a bg-gray-900 outer container wrapping both <main> and the chat panel', async () => {
    mockPathname = '/campaigns/test-id';
    render(
      <CampaignLayout>
        <div data-testid="child-content">Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    act(() => {
      capturedOnSizeChange?.(true);
    });

    await waitFor(() => {
      const main = screen.getByTestId('child-content').closest('main');
      expect(main).not.toBeNull();
      const outer = main?.parentElement;
      expect(outer).toHaveClass('bg-gray-900');
      expect(outer).toContainElement(screen.getByTestId('campaign-chat'));
    });
  });

  test('TC-3.7: Campaign name visible in header when fetch succeeds', async () => {
    render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Test Campaign'));
  });

  test('TC-3.8: Tab bar renders when fetch fails (graceful degradation)', async () => {
    global.fetch = jest.fn(() => Promise.reject(new Error('API failed'))) as jest.Mock;

    render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );

    // Wait for the async fetch to finish executing
    await waitFor(() => expect(global.fetch).toHaveBeenCalled());
    expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Members' })).toBeInTheDocument();
    expect(screen.getByText('Children content')).toBeInTheDocument();
  });

  test('TC-3.9: Children render below tab bar', async () => {
    render(
      <CampaignLayout>
        <div data-testid="child-content">Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    expect(screen.getByTestId('child-content')).toBeInTheDocument();
    expect(screen.getByTestId('campaign-chat')).toBeInTheDocument();
  });

  test('TC-3.10: Fetches only the campaign and its parties', async () => {
    render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    expect(global.fetch).toHaveBeenCalledTimes(2);
    expect(global.fetch).toHaveBeenCalledWith('/api/campaigns/test-id');
    expect(global.fetch).toHaveBeenCalledWith('/api/campaigns/test-id/parties');
  });



  test('T3-1: SessionControl renders in the header for the compact (non-isLarge) branch', async () => {
    render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    const header = screen.getByRole('heading', { level: 1 }).closest('header');
    expect(header).toContainElement(screen.getByTestId('session-control'));
    expect(capturedSessionControlProps.campaignId).toBe('test-id');
  });

  test('T9: CampaignLayout passes no session-related props to SessionControl or CampaignChat', async () => {
    render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    expect(Object.keys(capturedSessionControlProps).sort()).toEqual(['campaignId']);
    expect(capturedCampaignChatProps).not.toHaveProperty('activeSessionId');
    expect(capturedCampaignChatProps).not.toHaveProperty('onSessionChange');
    expect(capturedSessionControlProps).not.toHaveProperty('initialSessionId');
  });

  test('T3-2: SessionControl renders in the header for the isLarge branch', async () => {
    render(
      <CampaignLayout>
        <div data-testid="child-content">Children content</div>
      </CampaignLayout>
    );

    await waitFor(() => screen.getByRole('heading'));
    act(() => {
      capturedOnSizeChange?.(true);
    });

    await waitFor(() => {
      const header = screen.getByRole('heading', { level: 1 }).closest('header');
      expect(header).toContainElement(screen.getByTestId('session-control'));
    });
  });

  test('T5.2: Guide tab renders with active pill when isDM is true and is hidden when isDM is false', async () => {
    mockUseIsDM.mockReturnValue({ isDM: false, loading: false, error: null });
    const { rerender } = render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );
    await screen.findByRole('heading');
    expect(screen.queryByRole('link', { name: 'Guide' })).not.toBeInTheDocument();

    mockUseIsDM.mockReturnValue({ isDM: true, loading: false, error: null });
    mockPathname = '/campaigns/test-id/guide';
    rerender(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );
    const guideTab = screen.getByRole('link', { name: 'Guide' });
    expect(guideTab).toHaveAttribute('href', '/campaigns/test-id/guide');
    expect(guideTab).toHaveClass('bg-blue-600');
  });

  const mockCampaignFetch = (parties: unknown) => {
    global.fetch = jest.fn((url: string) =>
      Promise.resolve({
        ok: parties !== null || !url.endsWith('/parties'),
        json: async () => (url.endsWith('/parties') ? parties : { name: 'Test Campaign' }),
      } as Response)
    ) as jest.Mock;
  };
  const renderLayout = () =>
    render(
      <CampaignLayout>
        <div>Children content</div>
      </CampaignLayout>
    );

  test('T11: header names the linked party', async () => {
    mockCampaignFetch([{ id: 'p1', name: 'Main Party' }]);
    renderLayout();
    expect(await screen.findByText('Party: Main Party')).toBeInTheDocument();
  });

  test('T12: header names several linked parties', async () => {
    mockCampaignFetch([{ id: 'p1', name: 'A' }, { id: 'p2', name: 'B' }]);
    renderLayout();
    expect(await screen.findByText('Parties: A, B')).toBeInTheDocument();
  });

  test('T13: DM sees a no-party message linking to Parties', async () => {
    mockUseIsDM.mockReturnValue({ isDM: true, loading: false, error: null });
    mockCampaignFetch([]);
    renderLayout();
    expect(await screen.findByText(/No party linked/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'add one in Parties' })).toHaveAttribute('href', '/parties');
  });

  test.each([
    ['T14: player with no linked party', [], false],
    ['T15: failed party fetch, as DM', null, true],
  ])('%s shows no party text', async (_label, parties, isDM) => {
    jest.spyOn(console, 'error').mockImplementation(() => {});
    mockUseIsDM.mockReturnValue({ isDM, loading: false, error: null });
    mockCampaignFetch(parties);
    renderLayout();
    await screen.findByRole('heading', { level: 1 });
    await act(async () => {});
    expect(screen.queryByText(/Part(y|ies)/)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Members' })).toBeInTheDocument();
    expect(console.error).toHaveBeenCalledTimes(parties === null ? 1 : 0);
    jest.mocked(console.error).mockRestore();
  });
});

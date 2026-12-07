import React from 'react';
import { act } from 'react';
import { createReactRoot, unmountReactRoot } from '../helpers/reactRoot';
import { useIsDM, CampaignRoleProvider } from '@/lib/hooks/useIsDM';

const useAuthMock = jest.fn();
jest.mock('@/lib/hooks/useAuth', () => ({
  useAuth: (options?: { enabled?: boolean }) => useAuthMock(options),
}));

type HookResult = ReturnType<typeof useIsDM>;

function renderHook(campaignId: string): { result: { current: HookResult }; unmount: () => void } {
  const { container, root } = createReactRoot();
  const resultRef: { current: HookResult } = { current: { isDM: false, loading: true, error: null } };

  function Probe() {
    const hookResult = useIsDM(campaignId);
    React.useEffect(() => { resultRef.current = hookResult; }, [hookResult]);
    return null;
  }

  act(() => { root.render(React.createElement(Probe)); });

  return {
    result: resultRef,
    unmount: () => unmountReactRoot(container, root),
  };
}

describe('useIsDM', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.fetch = jest.fn();
    useAuthMock.mockReturnValue({ user: { userId: 'user-1' }, loading: false });
  });

  test('T1-1: current user is active dm -> isDM true', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ role: 'dm', status: 'active' }),
    });

    const { result, unmount } = renderHook('camp-1');
    await act(async () => {});

    expect(global.fetch).toHaveBeenCalledWith('/api/campaigns/camp-1/members/me');
    expect(result.current).toEqual({ isDM: true, loading: false, error: null });
    unmount();
  });

  test('T1-2: current user is active player -> isDM false', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ role: 'player', status: 'active' }),
    });

    const { result, unmount } = renderHook('camp-1');
    await act(async () => {});

    expect(result.current).toEqual({ isDM: false, loading: false, error: null });
    unmount();
  });

  test('T1-3: current user is dm but invited (not active) -> isDM false', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ role: 'dm', status: 'invited' }),
    });

    const { result, unmount } = renderHook('camp-1');
    await act(async () => {});

    expect(result.current).toEqual({ isDM: false, loading: false, error: null });
    unmount();
  });

  test('T1-4: current user not a member (404) -> isDM false', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({ ok: false, status: 404 });

    const { result, unmount } = renderHook('camp-1');
    await act(async () => {});

    expect(result.current).toEqual({ isDM: false, loading: false, error: null });
    unmount();
  });

  test('T1-5: before fetch resolves -> loading true, isDM false', async () => {
    let resolve!: (v: unknown) => void;
    (global.fetch as jest.Mock).mockReturnValue(new Promise(r => { resolve = r; }));

    const { result, unmount } = renderHook('camp-1');

    expect(result.current).toEqual({ isDM: false, loading: true, error: null });

    await act(async () => {
      resolve({ ok: true, json: async () => ({ role: 'player', status: 'active' }) });
    });

    unmount();
  });

  test('while auth is still loading -> loading true, isDM false, no members fetch', async () => {
    useAuthMock.mockReturnValue({ user: null, loading: true });

    const { result, unmount } = renderHook('camp-1');
    await act(async () => {});

    expect(result.current).toEqual({ isDM: false, loading: true, error: null });
    expect(global.fetch).not.toHaveBeenCalled();
    unmount();
  });

  test('auth resolved with no user -> isDM false, loading false, no members fetch', async () => {
    useAuthMock.mockReturnValue({ user: null, loading: false });

    const { result, unmount } = renderHook('camp-1');
    await act(async () => {});

    expect(result.current).toEqual({ isDM: false, loading: false, error: null });
    expect(global.fetch).not.toHaveBeenCalled();
    unmount();
  });

  test('useAuth toggling loading (e.g. route-change recheck) without a userId change does not refetch', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ role: 'dm', status: 'active' }),
    });

    const { container, root } = createReactRoot();
    function Probe({ campaignId }: { campaignId: string }) {
      useIsDM(campaignId);
      return null;
    }
    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-1' })); });
    await act(async () => {});
    expect(global.fetch).toHaveBeenCalledTimes(1);

    useAuthMock.mockReturnValue({ user: { userId: 'user-1' }, loading: true });
    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-1' })); });
    useAuthMock.mockReturnValue({ user: { userId: 'user-1' }, loading: false });
    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-1' })); });
    await act(async () => {});

    expect(global.fetch).toHaveBeenCalledTimes(1);
    unmountReactRoot(container, root);
  });

  test('transient non-404 error status is retried on the next auth re-check', async () => {
    (global.fetch as jest.Mock).mockResolvedValueOnce({ ok: false, status: 500 });

    const { container, root } = createReactRoot();
    function Probe({ campaignId }: { campaignId: string }) {
      useIsDM(campaignId);
      return null;
    }
    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-1' })); });
    await act(async () => {});
    expect(global.fetch).toHaveBeenCalledTimes(1);

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ role: 'dm', status: 'active' }),
    });
    useAuthMock.mockReturnValue({ user: { userId: 'user-1' }, loading: true });
    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-1' })); });
    useAuthMock.mockReturnValue({ user: { userId: 'user-1' }, loading: false });
    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-1' })); });
    await act(async () => {});

    expect(global.fetch).toHaveBeenCalledTimes(2);
    unmountReactRoot(container, root);
  });

  test('effect cleanup before an in-flight fetch settles clears the cache key so a later run retries', async () => {
    (global.fetch as jest.Mock).mockReturnValueOnce(new Promise(() => {})); // never settles

    const { container, root } = createReactRoot();
    const resultRef: { current: HookResult } = { current: { isDM: false, loading: true, error: null } };
    function Probe({ campaignId }: { campaignId: string }) {
      const hookResult = useIsDM(campaignId);
      React.useEffect(() => { resultRef.current = hookResult; }, [hookResult]);
      return null;
    }

    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-1' })); });
    await act(async () => {});
    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(resultRef.current.loading).toBe(true);

    // authLoading toggles again before the in-flight fetch above ever settles —
    // the effect is cleaned up and re-run without the fetch having resolved.
    useAuthMock.mockReturnValue({ user: { userId: 'user-1' }, loading: true });
    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-1' })); });

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ role: 'dm', status: 'active' }),
    });
    useAuthMock.mockReturnValue({ user: { userId: 'user-1' }, loading: false });
    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-1' })); });
    await act(async () => {});

    expect(global.fetch).toHaveBeenCalledTimes(2);
    expect(resultRef.current).toEqual({ isDM: true, loading: false, error: null });
    unmountReactRoot(container, root);
  });

  test('thrown fetch error is retried on the next auth re-check', async () => {
    (global.fetch as jest.Mock).mockRejectedValueOnce(new Error('network error'));

    const { container, root } = createReactRoot();
    function Probe({ campaignId }: { campaignId: string }) {
      useIsDM(campaignId);
      return null;
    }
    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-1' })); });
    await act(async () => {});
    expect(global.fetch).toHaveBeenCalledTimes(1);

    (global.fetch as jest.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ role: 'dm', status: 'active' }),
    });
    useAuthMock.mockReturnValue({ user: { userId: 'user-1' }, loading: true });
    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-1' })); });
    useAuthMock.mockReturnValue({ user: { userId: 'user-1' }, loading: false });
    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-1' })); });
    await act(async () => {});

    expect(global.fetch).toHaveBeenCalledTimes(2);
    unmountReactRoot(container, root);
  });

  test('T5.1: CampaignRoleProvider deduplicates /members/me fetch across multiple useIsDM children', async () => {
    (global.fetch as jest.Mock).mockResolvedValue({
      ok: true,
      json: async () => ({ role: 'dm', status: 'active' }),
    });

    const { container, root } = createReactRoot();
    const results: Record<string, HookResult> = {};

    function Child({ id, campaignId }: { id: string; campaignId: string }) {
      const res = useIsDM(campaignId);
      React.useEffect(() => { results[id] = res; }, [id, res]);
      return null;
    }

    act(() => {
      root.render(
        React.createElement(
          CampaignRoleProvider,
          { campaignId: 'camp-1' },
          React.createElement(Child, { id: 'a', campaignId: 'camp-1' }),
          React.createElement(Child, { id: 'b', campaignId: 'camp-1' }),
        ),
      );
    });
    await act(async () => {});

    expect(global.fetch).toHaveBeenCalledTimes(1);
    expect(global.fetch).toHaveBeenCalledWith('/api/campaigns/camp-1/members/me');
    expect(useAuthMock).toHaveBeenCalledWith({ enabled: true });
    expect(useAuthMock).toHaveBeenCalledWith({ enabled: false });
    expect(results.a).toEqual({ isDM: true, loading: false, error: null });
    expect(results.b).toEqual({ isDM: true, loading: false, error: null });
    unmountReactRoot(container, root);
  });

  test('useIsDM falls back to standalone fetch when campaignId does not match provider', async () => {
    const responses: Record<string, { role: string; status: string }> = {
      '/api/campaigns/camp-1/members/me': { role: 'dm', status: 'active' },
      '/api/campaigns/camp-2/members/me': { role: 'player', status: 'active' },
    };
    (global.fetch as jest.Mock).mockImplementation(async (url: string) => ({
      ok: true,
      json: async () => responses[url],
    }));

    const { container, root } = createReactRoot();
    const otherRef: { current: HookResult | null } = { current: null };

    function OtherChild() {
      const res = useIsDM('camp-2');
      React.useEffect(() => { otherRef.current = res; }, [res]);
      return null;
    }

    act(() => {
      root.render(
        React.createElement(
          CampaignRoleProvider,
          { campaignId: 'camp-1' },
          React.createElement(OtherChild),
        ),
      );
    });
    await act(async () => {});

    expect(global.fetch).toHaveBeenCalledTimes(2);
    expect(otherRef.current).toEqual({ isDM: false, loading: false, error: null });
    unmountReactRoot(container, root);
  });

  test('switching campaignId reports loading: true and isDM: false before new campaign resolves', async () => {
    let resolveSecond!: (v: unknown) => void;
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({ ok: true, json: async () => ({ role: 'dm', status: 'active' }) })
      .mockReturnValueOnce(new Promise((r) => { resolveSecond = r; }));

    const { container, root } = createReactRoot();
    const observed: HookResult[] = [];

    function Probe({ campaignId }: { campaignId: string }) {
      observed.push(useIsDM(campaignId));
      return null;
    }

    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-1' })); });
    await act(async () => {});
    expect(observed[observed.length - 1]).toEqual({ isDM: true, loading: false, error: null });

    observed.length = 0;
    act(() => { root.render(React.createElement(Probe, { campaignId: 'camp-2' })); });
    expect(observed[0]).toEqual({ isDM: false, loading: true, error: null });

    await act(async () => {
      resolveSecond({ ok: true, json: async () => ({ role: 'player', status: 'active' }) });
    });
    expect(observed[observed.length - 1]).toEqual({ isDM: false, loading: false, error: null });
    unmountReactRoot(container, root);
  });

  test('transient error retry keeps loading: true when authLoading flips back to false', async () => {
    let resolveRetry!: (v: unknown) => void;
    (global.fetch as jest.Mock)
      .mockResolvedValueOnce({ ok: false, status: 500 })
      .mockReturnValueOnce(new Promise((r) => { resolveRetry = r; }));

    const { container, root } = createReactRoot();
    const observed: HookResult[] = [];

    function Probe() {
      observed.push(useIsDM('camp-1'));
      return null;
    }

    act(() => { root.render(React.createElement(Probe)); });
    await act(async () => {});

    useAuthMock.mockReturnValue({ user: { userId: 'user-1' }, loading: true });
    act(() => { root.render(React.createElement(Probe)); });

    observed.length = 0;
    useAuthMock.mockReturnValue({ user: { userId: 'user-1' }, loading: false });
    act(() => { root.render(React.createElement(Probe)); });

    expect(observed[0]).toEqual({ isDM: false, loading: true, error: null });

    await act(async () => {
      resolveRetry({ ok: true, json: async () => ({ role: 'dm', status: 'active' }) });
    });
    expect(observed[observed.length - 1]).toEqual({ isDM: true, loading: false, error: null });
    unmountReactRoot(container, root);
  });
});

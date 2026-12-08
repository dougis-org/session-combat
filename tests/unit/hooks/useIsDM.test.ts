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

  test('T5.1: CampaignRoleProvider deduplicates /members/me fetch, skips redundant useAuth, falls back on mismatch, and prevents stale state on transitions', async () => {
    const dmRes = { ok: true, json: jest.fn().mockResolvedValue({ role: 'dm', status: 'active' }) };
    const playerRes = { ok: true, json: jest.fn().mockResolvedValue({ role: 'player', status: 'active' }) };
    const responses = new Map([
      ['/api/campaigns/camp-1/members/me', dmRes],
      ['/api/campaigns/camp-2/members/me', playerRes],
    ]);
    (global.fetch as jest.Mock).mockImplementation((url: string) => Promise.resolve(responses.get(url)));

    const { container, root } = createReactRoot();
    const renderAsync = (el: React.ReactElement) => act(async () => { root.render(el); });
    const seen = new Map<string, HookResult>();
    const Capture = ({ slot, cid }: { slot: string; cid: string }) => {
      seen.set(slot, useIsDM(cid));
      return null;
    };

    await renderAsync(
      React.createElement(
        CampaignRoleProvider,
        { campaignId: 'camp-1' },
        React.createElement(Capture, { slot: 'a', cid: 'camp-1' }),
        React.createElement(Capture, { slot: 'b', cid: 'camp-1' }),
        React.createElement(Capture, { slot: 'other', cid: 'camp-2' }),
      ),
    );

    expect(global.fetch).toHaveBeenCalledTimes(2);
    expect(useAuthMock).toHaveBeenCalledWith({ enabled: true });
    expect(useAuthMock).toHaveBeenCalledWith({ enabled: false });
    expect(seen.get('a')).toEqual({ isDM: true, loading: false, error: null });
    expect(seen.get('b')).toEqual({ isDM: true, loading: false, error: null });
    expect(seen.get('other')).toEqual({ isDM: false, loading: false, error: null });

    let release!: (v: unknown) => void;
    const deferred = () => new Promise((r) => { release = r; });
    (global.fetch as jest.Mock)
      .mockReset()
      .mockResolvedValueOnce(dmRes)
      .mockImplementationOnce(deferred)
      .mockResolvedValueOnce({ ok: false, status: 500 })
      .mockImplementationOnce(deferred);

    const observed: HookResult[] = [];
    const Probe = ({ cid }: { cid: string }) => {
      observed.push(useIsDM(cid));
      return null;
    };
    const releaseAsync = (res: unknown) => act(async () => { release(res); });

    await renderAsync(React.createElement(Probe, { cid: 'camp-1' }));
    expect(observed.at(-1)).toEqual({ isDM: true, loading: false, error: null });

    observed.length = 0;
    await renderAsync(React.createElement(Probe, { cid: 'camp-2' }));
    expect(observed[0]).toEqual({ isDM: false, loading: true, error: null });

    await releaseAsync(playerRes);
    expect(observed.at(-1)).toEqual({ isDM: false, loading: false, error: null });

    await renderAsync(React.createElement(Probe, { cid: 'camp-3' }));
    useAuthMock.mockReturnValue({ user: { userId: 'user-1' }, loading: true });
    await renderAsync(React.createElement(Probe, { cid: 'camp-3' }));

    observed.length = 0;
    useAuthMock.mockReturnValue({ user: { userId: 'user-1' }, loading: false });
    await renderAsync(React.createElement(Probe, { cid: 'camp-3' }));
    expect(observed[0]).toEqual({ isDM: false, loading: true, error: null });

    await releaseAsync(dmRes);
    expect(observed.at(-1)).toEqual({ isDM: true, loading: false, error: null });
    unmountReactRoot(container, root);
  });
});

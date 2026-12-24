import { renderHook, act } from '@testing-library/react';
import { useCombat } from '@/lib/hooks/useCombat';

const party = (id: string) => ({ id, name: id, members: [{ characterId: 'char-1' }] });

describe('useCombat stale loads', () => {
  it('ignores a load for a campaign that is no longer shown', async () => {
    let release!: () => void;
    const slow = new Promise<void>(resolve => { release = resolve; });
    global.fetch = jest.fn(async (url: string) => {
      if (url === '/api/campaigns/c1/parties') await slow;
      const body: Record<string, unknown> = {
        '/api/characters': [{ id: 'char-1' }],
        '/api/combat': null,
        '/api/parties': [party('p1'), party('p2')],
        '/api/campaigns/c1/parties': [party('p1')],
        '/api/campaigns/c2/parties': [party('p2')],
      };
      return { ok: true, json: async () => (url in body ? body[url] : []) } as Response;
    }) as jest.Mock;

    const { result, rerender } = renderHook(({ campaignId }) => useCombat({ campaignId }), {
      initialProps: { campaignId: 'c1' },
    });
    await act(async () => {});
    await act(async () => { rerender({ campaignId: 'c2' }); });
    await act(async () => { release(); });

    expect(result.current.selectedPartyId).toBe('p2');
  });
});

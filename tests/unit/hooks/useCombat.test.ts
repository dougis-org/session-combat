import React from 'react';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { useCombat } from '@/lib/hooks/useCombat';
import type { CombatState, CombatantState } from '@/lib/types';

const clearCombatHistoryMock = jest.fn();
type ExpiringCondition = { combatantName: string; conditionName: string };
const processRoundEndMock = jest.fn((combatants: unknown[]) => ({
  updatedCombatants: combatants,
  expiring: [] as ExpiringCondition[],
}));

const resolveCharactersMock = jest.fn(
  (_selectedPartyId: string | null, _parties: unknown[], characters: unknown[]) => characters,
);

jest.mock('@/lib/utils/partySelection', () => ({
  ...jest.requireActual('@/lib/utils/partySelection'),
  resolveCharactersForCombat: (selectedPartyId: string | null, parties: unknown[], characters: unknown[]) =>
    resolveCharactersMock(selectedPartyId, parties, characters),
}));

jest.mock('@/lib/combat/conditionExpiry', () => ({
  processRoundEnd: (combatants: unknown[]) => processRoundEndMock(combatants),
}));

jest.mock('@/lib/utils/hpHistory', () => ({
  pushHpHistory: jest.fn(),
  popHpHistory: jest.fn(),
  getHpHistoryStack: jest.fn(() => []),
  clearCombatHistory: (...args: unknown[]) => clearCombatHistoryMock(...args),
}));

jest.mock('@/lib/utils/combat', () => ({
  applyDamage: (hp: number, tempHp: number, damage: number) => {
    const remaining = Math.max(0, tempHp - damage);
    const spill = Math.max(0, damage - tempHp);
    return { hp: Math.max(0, hp - spill), tempHp: remaining };
  },
  applyHealing: (hp: number, maxHp: number, heal: number) => ({ hp: Math.min(maxHp, hp + heal) }),
  setTempHp: (_tempHp: number, value: number) => ({ tempHp: value }),
  resetIncomingLegendaryPool: (combatants: Array<{ legendaryActionCount?: number; legendaryActionsRemaining?: number }>, nextIndex: number) =>
    combatants.map((c, i) => (i === nextIndex && (c.legendaryActionCount ?? 0) > 0
      ? { ...c, legendaryActionsRemaining: c.legendaryActionCount }
      : c)),
  sortCombatants: (combatants: Array<{ initiative: number; name: string }>) =>
    [...combatants].sort((a, b) => (b.initiative - a.initiative) || a.name.localeCompare(b.name)),
  buildLairCombatant: (name: string) => ({
    id: `lair-${name.toLowerCase().replace(/\s+/g, '-')}`,
    name,
    type: 'lair',
    initiative: 20,
    conditions: [],
    hp: 1,
    maxHp: 1,
    ac: 10,
    lairActions: [{ name: 'Lair Action', description: 'Action' }],
  }),
  buildCombatantFromSource: (item: { name: string; hp?: number; maxHp?: number; ac?: number }, type: 'monster' | 'player', idPrefix: string) => ({
    id: `${idPrefix}-${item.name.toLowerCase().replace(/\s+/g, '-')}`,
    name: item.name,
    type,
    initiative: 0,
    conditions: [],
    hp: item.hp ?? 10,
    maxHp: item.maxHp ?? 10,
    ac: item.ac ?? 10,
  }),
  applyDamageWithType: (hp: number, tempHp: number, damage: number) => {
    const remaining = Math.max(0, tempHp - damage);
    const spill = Math.max(0, damage - tempHp);
    return { hp: Math.max(0, hp - spill), tempHp: remaining };
  },
  mergeActiveDamageEffects: (base: unknown[], add: unknown[]) => [...(base ?? []), ...(add ?? [])],
  removeActiveDamageEffects: (base: Array<{ type: string; kind: string }>, type: string, kind: string) =>
    (base ?? []).filter(e => !(e.type === type && e.kind === kind)),
  getDexInitiativeBonus: () => 2,
  buildInitiativeRoll: () => ({ roll: 10, bonus: 2, total: 12, method: 'rolled' }),
}));

type HookResult = ReturnType<typeof useCombat>;

function makeCombatant(id: string, name: string, type: 'player' | 'monster' | 'lair' = 'monster'): CombatantState {
  return {
    id,
    name,
    type,
    initiative: type === 'lair' ? 20 : 0,
    conditions: [],
    hp: 10,
    maxHp: 10,
    ac: 12,
    abilityScores: {
      strength: 10,
      dexterity: 10,
      constitution: 10,
      intelligence: 10,
      wisdom: 10,
      charisma: 10,
    },
  };
}

function makeCombatState(combatants: CombatantState[]): CombatState {
  return {
    id: 'combat-1',
    userId: 'u1',
    campaignId: 'campaign-1',
    encounterId: undefined,
    encounterDescription: undefined,
    combatants,
    currentRound: 1,
    currentTurnIndex: 0,
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

function response(data: unknown, ok = true) {
  return {
    ok,
    json: async () => data,
  };
}

function deferred<T>() {
  let resolve!: (value: T) => void;
  const promise = new Promise<T>(res => {
    resolve = res;
  });
  return { promise, resolve };
}

function createFetchMock({
  encounters = [],
  characters = [],
  combat = null,
  monsters = [],
  parties = [],
  campaignParties = parties,
}: {
  encounters?: unknown[];
  characters?: unknown[];
  combat?: unknown;
  monsters?: unknown[];
  parties?: unknown[];
  campaignParties?: unknown[] | null;
} = {}) {
  const mock = jest.fn(async (url: string, options?: RequestInit) => {
    if (url === '/api/combat' && options?.method === 'POST') {
      const body = JSON.parse(options?.body as string);
      return response(body);
    }

    if (url.match(/^\/api\/combat\/[^/]+$/) && options?.method === 'PUT') {
      const body = JSON.parse(options?.body as string);
      return response(body);
    }

    if (url === '/api/encounters' || url.match(/^\/api\/campaigns\/[^/]+\/encounters$/)) return response(encounters);
    if (url === '/api/characters') return response(characters);
    if (url === '/api/combat') return response(combat);
    if (url === '/api/monsters') return response(monsters);
    if (url === '/api/parties') return response(parties);
    if (url.match(/^\/api\/campaigns\/[^/]+\/parties$/)) {
      return campaignParties ? response(campaignParties) : Promise.reject(new Error('offline'));
    }

    return response(null, false);
  });

  global.fetch = mock as unknown as typeof fetch;
  return mock;
}

function renderHook(options?: Parameters<typeof useCombat>[0]) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);
  const resultRef: { current: HookResult } = { current: undefined as unknown as HookResult };

  function Probe() {
    const value = useCombat(options);
    React.useEffect(() => {
      resultRef.current = value;
    }, [value]);
    return null;
  }

  act(() => {
    root.render(React.createElement(Probe));
  });

  return {
    result: resultRef,
    unmount: () => {
      act(() => {
        root.unmount();
      });
      container.remove();
    },
  };
}

function getLastPostBody(fetchMock: jest.Mock) {
  const postCalls = fetchMock.mock.calls.filter(([, opts]: [string, RequestInit?]) => opts?.method === 'POST');
  return JSON.parse(String(postCalls[postCalls.length - 1][1]?.body));
}

function getPostCallCount(fetchMock: jest.Mock) {
  return fetchMock.mock.calls.filter(([, opts]: [string, RequestInit?]) => opts?.method === 'POST').length;
}

function getLastPutBody(fetchMock: jest.Mock) {
  const putCalls = fetchMock.mock.calls.filter(([, opts]: [string, RequestInit?]) => opts?.method === 'PUT');
  return JSON.parse(String(putCalls[putCalls.length - 1][1]?.body));
}

function getPutCallCount(fetchMock: jest.Mock) {
  return fetchMock.mock.calls.filter(([, opts]: [string, RequestInit?]) => opts?.method === 'PUT').length;
}

// Shared helper to drastically reduce duplication and complexity
async function testHook(
  callback: (result: { current: HookResult }, fetchMock: jest.Mock) => void | Promise<void>,
  initialFetchData?: Parameters<typeof createFetchMock>[0],
  hookOptions?: Parameters<typeof useCombat>[0]
) {
  const fetchMock = createFetchMock(initialFetchData);
  const { result, unmount } = renderHook(hookOptions);

  await act(async () => {
    await Promise.resolve();
  });

  await callback(result, fetchMock);

  unmount();
}

describe('useCombat', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    global.alert = jest.fn();
    global.crypto = { randomUUID: () => 'uuid-1' } as Crypto;
  });

  test('initial state is loading with empty collections before data resolves', async () => {
    const encounters = deferred<ReturnType<typeof response>>();
    const characters = deferred<ReturnType<typeof response>>();
    const combat = deferred<ReturnType<typeof response>>();
    const monsters = deferred<ReturnType<typeof response>>();
    const parties = deferred<ReturnType<typeof response>>();

    global.fetch = jest.fn((url: string) => {
      if (url === '/api/encounters') return encounters.promise as unknown as Promise<Response>;
      if (url === '/api/characters') return characters.promise as unknown as Promise<Response>;
      if (url === '/api/combat') return combat.promise as unknown as Promise<Response>;
      if (url === '/api/monsters') return monsters.promise as unknown as Promise<Response>;
      if (url === '/api/parties') return parties.promise as unknown as Promise<Response>;
      return Promise.resolve(response(null, false) as unknown as Response);
    }) as unknown as typeof fetch;

    const { result, unmount } = renderHook();
    expect(result.current.loading).toBe(true);
    expect(result.current.combatState).toBeNull();
    expect(result.current.encounters).toEqual([]);
    expect(result.current.characters).toEqual([]);

    encounters.resolve(response([]));
    characters.resolve(response([]));
    combat.resolve(response(null));
    monsters.resolve(response([]));
    parties.resolve(response([]));

    await act(async () => {
      await Promise.resolve();
    });

    unmount();
  });

  test('loads initial data and clears loading flag', async () => {
    await testHook((result) => {
      expect(result.current.loading).toBe(false);
      expect(result.current.encounters).toHaveLength(1);
      expect(result.current.characters).toHaveLength(1);
      expect(result.current.parties).toHaveLength(1);
    }, {
      encounters: [{ id: 'e1', name: 'Ambush', monsters: [] }],
      characters: [{ id: 'ch1', name: 'Aria', hp: 12, maxHp: 12, ac: 14 }],
      combat: null,
      monsters: [{ id: 'm1', name: 'Goblin', hp: 7, maxHp: 7, ac: 13 }],
      parties: [{ id: 'p1', name: 'Heroes', characterIds: ['ch1'] }],
    });
  });

  test('addCombatantToSetup keeps ref sync for immediate duplicate rename path', async () => {
    await testHook((result) => {
      act(() => {
        result.current.addCombatantToSetup(makeCombatant('s1', 'Goblin', 'monster'));
        result.current.addCombatantFromLibrary({ name: 'Goblin', hp: 7, maxHp: 7, ac: 13 } as never, 'monster', 'monster');
      });

      const names = result.current.setupCombatants.map(c => c.name).sort();
      expect(names).toEqual(['Goblin 1', 'Goblin 2']);
    });
  });

  test('confirmAddLair in setup phase appends lair and resets form state', async () => {
    await testHook((result) => {
      act(() => {
        result.current.setShowLairForm(true);
        result.current.setLairFormName('Volcano Lair');
        result.current.setLairFormSeedMonster('Dragon');
      });

      act(() => {
        result.current.confirmAddLair();
      });

      expect(result.current.setupCombatants.some(c => c.type === 'lair' && c.name === 'Volcano Lair')).toBe(true);
      expect(result.current.showLairForm).toBe(false);
      expect(result.current.lairFormName).toBe('');
      expect(result.current.lairFormSeedMonster).toBe('');
    });
  });

  test('confirmAddLair in active phase puts updated combat state', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([makeCombatant('c1', 'Fighter', 'player')]));
      });

      act(() => {
        result.current.setShowLairForm(true);
        result.current.setLairFormName('Crypt Lair');
      });

      await act(async () => {
        result.current.confirmAddLair();
        await Promise.resolve();
      });

      const lastBody = getLastPutBody(fetchMock);
      expect(lastBody.combatants.some((c: CombatantState) => c.type === 'lair' && c.name === 'Crypt Lair')).toBe(true);
    });
  });

  test('addCombatantFromLibrary routes to setup when combat is not active', async () => {
    await testHook((result, fetchMock) => {
      act(() => {
        result.current.addCombatantFromLibrary({ name: 'Wolf', hp: 11, maxHp: 11, ac: 13 } as never, 'monster', 'monster');
      });

      expect(result.current.setupCombatants).toHaveLength(1);
      expect(getPostCallCount(fetchMock)).toBe(0);
    });
  });

  test('addCombatantFromLibrary routes to active combat and updates via PUT', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([makeCombatant('c1', 'Cleric', 'player')]));
      });

      await act(async () => {
        result.current.addCombatantFromLibrary({ name: 'Bandit', hp: 11, maxHp: 11, ac: 12 } as never, 'monster', 'monster');
        await Promise.resolve();
      });

      expect(getPostCallCount(fetchMock)).toBe(1);
      expect(getPutCallCount(fetchMock)).toBeGreaterThanOrEqual(1);
    });
  });

  test('startCombat creates active state and persists it', async () => {
    await testHook((result, fetchMock) => {
      act(() => {
        result.current.startCombat();
      });

      expect(result.current.combatState?.isActive).toBe(true);
      expect(result.current.combatState?.combatants.length).toBeGreaterThanOrEqual(1);

      expect(getPostCallCount(fetchMock)).toBeGreaterThanOrEqual(1);
    }, {
      characters: [{ id: 'ch1', name: 'Aria', hp: 12, maxHp: 12, ac: 14 }],
    }, { campaignId: 'campaign-1' });
  });

  test('endCombat clears active combat and resets setup state without a native confirm', async () => {
    await testHook(async (result) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([makeCombatant('c1', 'Paladin', 'player')]));
      });

      act(() => {
        result.current.addCombatantToSetup(makeCombatant('s1', 'Scout', 'monster'));
      });

      await act(async () => {
        await result.current.endCombat();
      });

      expect(result.current.combatState).toBeNull();
      expect(result.current.setupCombatants).toEqual([]);
      expect(clearCombatHistoryMock).toHaveBeenCalledWith('combat-1');
    });
  });

  test('nextTurn advances currentTurnIndex within a round', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          makeCombatant('c1', 'Fighter', 'player'),
          makeCombatant('c2', 'Orc', 'monster'),
        ]));
      });

      const putCallsBefore = getPutCallCount(fetchMock);

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      const lastBody = getLastPutBody(fetchMock);
      expect(getPutCallCount(fetchMock)).toBeGreaterThan(putCallsBefore);
      expect(lastBody.currentTurnIndex).toBe(1);
      expect(lastBody.currentRound).toBe(1);
    });
  });

  test('nextTurn does not skip stable or dead combatants (they keep their turn slot)', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          makeCombatant('c1', 'Fighter', 'player'),
          { ...makeCombatant('c2', 'Cleric', 'player'), hp: 0, lifeState: 'stable' },
          { ...makeCombatant('c3', 'Rogue', 'player'), hp: 0, lifeState: 'dead' },
        ]));
      });

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });
      expect(getLastPutBody(fetchMock).currentTurnIndex).toBe(1); // stops on the stable combatant

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });
      expect(getLastPutBody(fetchMock).currentTurnIndex).toBe(2); // stops on the dead combatant
    });
  });

  test('nextTurn wraps to index 0 and increments round at end of round', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([makeCombatant('c1', 'Fighter', 'player')]));
      });

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      const lastBody = getLastPutBody(fetchMock);
      expect(lastBody.currentTurnIndex).toBe(0);
      expect(lastBody.currentRound).toBe(2);
    });
  });

  test('nextTurn skips a downed monster (TC1)', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          makeCombatant('a', 'Fighter', 'player'),
          { ...makeCombatant('b', 'Orc', 'monster'), hp: 0 },
          makeCombatant('c', 'Cleric', 'player'),
        ]));
      });

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      expect(getLastPutBody(fetchMock).currentTurnIndex).toBe(2);
    });
  });

  test('nextTurn skips consecutive downed monsters (TC2)', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          makeCombatant('a', 'Fighter', 'player'),
          { ...makeCombatant('b', 'Orc', 'monster'), hp: 0 },
          { ...makeCombatant('c', 'Goblin', 'monster'), hp: 0 },
          makeCombatant('d', 'Cleric', 'player'),
        ]));
      });

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      expect(getLastPutBody(fetchMock).currentTurnIndex).toBe(3);
    });
  });

  test('nextTurn keeps a dying player\'s turn at 0 HP (TC3)', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          makeCombatant('a', 'Fighter', 'player'),
          { ...makeCombatant('b', 'Cleric', 'player'), hp: 0, lifeState: 'dying' },
        ]));
      });

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      expect(getLastPutBody(fetchMock).currentTurnIndex).toBe(1);
    });
  });

  test('nextTurn never skips a lair combatant (TC4)', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          makeCombatant('a', 'Fighter', 'player'),
          { ...makeCombatant('lair-1', 'Cave', 'lair'), hp: 0 },
          makeCombatant('b', 'Cleric', 'player'),
        ]));
      });

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      expect(getLastPutBody(fetchMock).currentTurnIndex).toBe(1);
    });
  });

  test('nextTurn skip crossing the round wrap runs round-end processing exactly once (TC5)', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          makeCombatant('a', 'Fighter', 'player'),
          { ...makeCombatant('b', 'Orc', 'monster'), hp: 0 },
        ]));
      });

      processRoundEndMock.mockClear();

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      const lastBody = getLastPutBody(fetchMock);
      expect(lastBody.currentTurnIndex).toBe(0);
      expect(lastBody.currentRound).toBe(2);
      expect(processRoundEndMock).toHaveBeenCalledTimes(1);
    });
  });

  test('nextTurn is a no-op with a DM alert when every combatant is a downed monster (TC6)', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          { ...makeCombatant('a', 'Orc', 'monster'), hp: 0 },
          { ...makeCombatant('b', 'Goblin', 'monster'), hp: 0 },
        ]));
      });

      const putCallsBefore = getPutCallCount(fetchMock);

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      expect(getPutCallCount(fetchMock)).toBe(putCallsBefore);
      expect(global.alert).toHaveBeenCalledWith(expect.stringMatching(/no combatant/i));
    });
  });

  test('nextTurn resets the legendary pool only for the landing combatant (TC7)', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          makeCombatant('a', 'Fighter', 'player'),
          {
            ...makeCombatant('b', 'Downed Dragon', 'monster'),
            hp: 0,
            legendaryActionCount: 2,
            legendaryActionsRemaining: 0,
          },
          {
            ...makeCombatant('c', 'Live Dragon', 'monster'),
            legendaryActionCount: 3,
            legendaryActionsRemaining: 1,
          },
        ]));
      });

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      const lastBody = getLastPutBody(fetchMock);
      expect(lastBody.currentTurnIndex).toBe(2);
      const landing = lastBody.combatants.find((c: CombatantState) => c.id === 'c');
      const skipped = lastBody.combatants.find((c: CombatantState) => c.id === 'b');
      expect(landing.legendaryActionsRemaining).toBe(3);
      expect(skipped.legendaryActionsRemaining).toBe(0);
    });
  });

  describe('removed-from-play (Banished) skipping', () => {
    const banishedCondition = { id: 'ban', name: 'Banished', description: 'gone', removedFromPlay: true };
    const withBanished = (c: CombatantState): CombatantState => ({ ...c, conditions: [banishedCondition] });

    test('skips a banished combatant', async () => {
      await testHook(async (result, fetchMock) => {
        await act(async () => {
          await result.current.saveCombatState(makeCombatState([
            makeCombatant('a', 'Fighter', 'player'),
            withBanished(makeCombatant('b', 'Orc', 'monster')),
            makeCombatant('c', 'Cleric', 'player'),
          ]));
        });

        await act(async () => {
          result.current.nextTurn();
          await Promise.resolve();
        });

        expect(getLastPutBody(fetchMock).currentTurnIndex).toBe(2);
      });
    });

    test('skips a banished player the same as a monster', async () => {
      await testHook(async (result, fetchMock) => {
        await act(async () => {
          await result.current.saveCombatState(makeCombatState([
            makeCombatant('a', 'Orc', 'monster'),
            withBanished(makeCombatant('b', 'Fighter', 'player')),
            makeCombatant('c', 'Cleric', 'player'),
          ]));
        });

        await act(async () => {
          result.current.nextTurn();
          await Promise.resolve();
        });

        expect(getLastPutBody(fetchMock).currentTurnIndex).toBe(2);
      });
    });

    test('wraps the round past a banished first combatant', async () => {
      await testHook(async (result, fetchMock) => {
        await act(async () => {
          await result.current.saveCombatState({
            ...makeCombatState([
              withBanished(makeCombatant('a', 'Fighter', 'player')),
              makeCombatant('b', 'Cleric', 'player'),
              makeCombatant('c', 'Rogue', 'player'),
            ]),
            currentTurnIndex: 2,
          });
        });

        await act(async () => {
          result.current.nextTurn();
          await Promise.resolve();
        });

        const lastBody = getLastPutBody(fetchMock);
        expect(lastBody.currentTurnIndex).toBe(1);
        expect(lastBody.currentRound).toBe(2);
      });
    });

    test('is a no-op with an alert when everyone is banished or a downed monster', async () => {
      await testHook(async (result, fetchMock) => {
        await act(async () => {
          await result.current.saveCombatState(makeCombatState([
            withBanished(makeCombatant('a', 'Fighter', 'player')),
            { ...makeCombatant('b', 'Orc', 'monster'), hp: 0 },
            withBanished(makeCombatant('c', 'Goblin', 'monster')),
          ]));
        });

        const putCallsBefore = getPutCallCount(fetchMock);

        await act(async () => {
          result.current.nextTurn();
          await Promise.resolve();
        });

        expect(getPutCallCount(fetchMock)).toBe(putCallsBefore);
        expect(global.alert).toHaveBeenCalledWith(expect.stringMatching(/no combatant/i));
      });
    });

    test('does not reset the legendary pool of a skipped banished combatant', async () => {
      await testHook(async (result, fetchMock) => {
        await act(async () => {
          await result.current.saveCombatState(makeCombatState([
            makeCombatant('a', 'Fighter', 'player'),
            withBanished({
              ...makeCombatant('b', 'Banished Dragon', 'monster'),
              legendaryActionCount: 2,
              legendaryActionsRemaining: 0,
            }),
            makeCombatant('c', 'Cleric', 'player'),
          ]));
        });

        await act(async () => {
          result.current.nextTurn();
          await Promise.resolve();
        });

        const lastBody = getLastPutBody(fetchMock);
        expect(lastBody.currentTurnIndex).toBe(2);
        expect(lastBody.combatants.find((c: CombatantState) => c.id === 'b').legendaryActionsRemaining).toBe(0);
      });
    });

    test('rollUnrolledMonsters leaves a banished unrolled monster unrolled', async () => {
      await testHook(async (result, fetchMock) => {
        await act(async () => {
          await result.current.saveCombatState(makeCombatState([
            makeCombatant('a', 'Orc', 'monster'),
            withBanished(makeCombatant('b', 'Goblin', 'monster')),
          ]));
        });

        await act(async () => {
          result.current.rollUnrolledMonsters();
          await Promise.resolve();
        });

        const combatants = getLastPutBody(fetchMock).combatants as CombatantState[];
        expect(combatants.find((c) => c.id === 'a')?.initiativeRoll).toBeDefined();
        expect(combatants.find((c) => c.id === 'b')?.initiativeRoll).toBeUndefined();
      });
    });
  });

  test('nextTurn lands on a monster that was healed above 0 HP (TC8)', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          makeCombatant('a', 'Fighter', 'player'),
          { ...makeCombatant('b', 'Orc', 'monster'), hp: 0 },
        ]));
      });

      await act(async () => {
        result.current.updateCombatant('b', { hp: 5 });
      });

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      expect(getLastPutBody(fetchMock).currentTurnIndex).toBe(1);
    });
  });

  test('nextTurn does not hang on an all-downed-monster list of one (TC9)', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          { ...makeCombatant('a', 'Orc', 'monster'), hp: 0 },
        ]));
      });

      const putCallsBefore = getPutCallCount(fetchMock);

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      expect(getPutCallCount(fetchMock)).toBe(putCallsBefore);
      expect(global.alert).toHaveBeenCalledWith(expect.stringMatching(/no combatant/i));
    });
  });

  test('nextTurn baseline: normal advance among all-live combatants is unchanged (TC10)', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          makeCombatant('a', 'Fighter', 'player'),
          makeCombatant('b', 'Cleric', 'player'),
          makeCombatant('c', 'Orc', 'monster'),
        ]));
      });

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      expect(getLastPutBody(fetchMock).currentTurnIndex).toBe(1);
    });
  });

  test('nextTurn alerts expired conditions and persists them when landing on a live combatant', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          makeCombatant('a', 'Fighter', 'player'),
          { ...makeCombatant('b', 'Orc', 'monster'), hp: 0 },
        ]));
      });

      processRoundEndMock.mockImplementationOnce((combatants: unknown[]) => ({
        updatedCombatants: combatants,
        expiring: [{ combatantName: 'Fighter', conditionName: 'Poisoned' }],
      }));

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      const lastBody = getLastPutBody(fetchMock);
      expect(lastBody.currentTurnIndex).toBe(0);
      expect(lastBody.currentRound).toBe(2);
      expect(global.alert).toHaveBeenCalledWith(expect.stringMatching(/Conditions expired[\s\S]*Fighter[\s\S]*Poisoned/));
    });
  });

  test('nextTurn does not alert expired conditions when no combatant can take the turn', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([
          { ...makeCombatant('a', 'Orc', 'monster'), hp: 0 },
        ]));
      });

      processRoundEndMock.mockImplementationOnce((combatants: unknown[]) => ({
        updatedCombatants: combatants,
        expiring: [{ combatantName: 'Orc', conditionName: 'Poisoned' }],
      }));

      const putCallsBefore = getPutCallCount(fetchMock);

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      expect(getPutCallCount(fetchMock)).toBe(putCallsBefore);
      expect(global.alert).toHaveBeenCalledTimes(1);
      expect(global.alert).toHaveBeenCalledWith(expect.stringMatching(/no combatant/i));
      expect(global.alert).not.toHaveBeenCalledWith(expect.stringMatching(/Conditions expired/));
    });
  });

  test('nextTurn does not hang on an empty combatants array', async () => {
    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([]));
      });

      const putCallsBefore = getPutCallCount(fetchMock);

      await act(async () => {
        result.current.nextTurn();
        await Promise.resolve();
      });

      expect(getPutCallCount(fetchMock)).toBe(putCallsBefore);
      expect(global.alert).toHaveBeenCalledWith(expect.stringMatching(/no combatant/i));
    });
  });

  test('rollUnrolledMonsters sets initiativeRoll on unrolled monsters only and sorts the list', async () => {
    const player = makeCombatant('c1', 'Fighter', 'player');
    const monster1 = makeCombatant('m1', 'Goblin', 'monster');
    const monster2 = { ...makeCombatant('m2', 'Orc', 'monster'), initiativeRoll: { roll: 10, bonus: 0, total: 10, method: 'rolled' as const }, initiative: 10 };
    const lair = { ...makeCombatant('lair-1', 'Cave', 'lair'), initiative: 20 };

    await testHook(async (result, fetchMock) => {
      await act(async () => {
        await result.current.saveCombatState(makeCombatState([player, monster1, monster2, lair]));
      });

      await act(async () => {
        result.current.rollUnrolledMonsters(true, 5);
        await Promise.resolve();
      });

      const lastBody = getLastPutBody(fetchMock);

      const updatedPlayer = lastBody.combatants.find((c: CombatantState) => c.id === 'c1');
      expect(updatedPlayer.initiativeRoll).toBeUndefined(); // Should not roll for players

      const updatedMonster1 = lastBody.combatants.find((c: CombatantState) => c.id === 'm1');
      expect(updatedMonster1.initiativeRoll).toBeDefined(); // Should roll for unrolled monster
      expect(updatedMonster1.initiativeAdvantage).toBe(true);
      expect(updatedMonster1.initiativeFlatBonus).toBe(5);

      const updatedMonster2 = lastBody.combatants.find((c: CombatantState) => c.id === 'm2');
      expect(updatedMonster2.initiative).toBe(10); // Should not re-roll for already rolled monster

      const updatedLair = lastBody.combatants.find((c: CombatantState) => c.id === 'lair-1');
      expect(updatedLair.initiativeRoll).toBeUndefined();
    });
  });

  test('saveCombatState surfaces server error message from response body', async () => {
    const fetchMock = jest.fn(async (url: string, options?: RequestInit) => {
      if (options?.method === 'POST') {
        return { ok: false, json: async () => ({ error: 'Server says no' }) };
      }
      return { ok: true, json: async () => null };
    });
    global.fetch = fetchMock as unknown as typeof fetch;

    const { result, unmount } = renderHook();
    await act(async () => { await Promise.resolve(); });

    await act(async () => {
      await result.current.saveCombatState(makeCombatState([makeCombatant('c1', 'Rogue', 'player')]));
    });

    expect(result.current.error).toBe('Server says no');
    unmount();
  });

  test('saveCombatState ignores concurrent POST when creation already in flight', async () => {
    let resolveFirst!: (v: unknown) => void;
    const firstPost = new Promise(res => { resolveFirst = res; });
    let postCount = 0;

    global.fetch = jest.fn(async (url: string, options?: RequestInit) => {
      if (options?.method === 'POST') {
        postCount++;
        await firstPost;
        return { ok: true, json: async () => makeCombatState([]) };
      }
      return { ok: true, json: async () => null };
    }) as unknown as typeof fetch;

    const { result, unmount } = renderHook();
    await act(async () => { await Promise.resolve(); });

    const state = makeCombatState([makeCombatant('c1', 'Wizard', 'player')]);

    // Fire two concurrent saves before the first POST resolves
    act(() => {
      result.current.saveCombatState(state);
      result.current.saveCombatState(state);
    });

    resolveFirst(undefined);
    await act(async () => { await Promise.resolve(); });

    expect(postCount).toBe(1);
    unmount();
  });

  test('saveCombatState does not overwrite optimistic local state from PUT response', async () => {
    const serverUpdated = { ...makeCombatState([makeCombatant('c1', 'Bard', 'player')]), currentRound: 99 };
    global.fetch = jest.fn(async (url: string, options?: RequestInit) => {
      if (options?.method === 'POST') return { ok: true, json: async () => makeCombatState([makeCombatant('c1', 'Bard', 'player')]) };
      if (options?.method === 'PUT') return { ok: true, json: async () => serverUpdated };
      return { ok: true, json: async () => null };
    }) as unknown as typeof fetch;

    const { result, unmount } = renderHook();
    await act(async () => { await Promise.resolve(); });

    await act(async () => {
      await result.current.saveCombatState(makeCombatState([makeCombatant('c1', 'Bard', 'player')]));
    });

    await act(async () => {
      await result.current.saveCombatState({ ...makeCombatState([makeCombatant('c1', 'Bard', 'player')]), currentRound: 2 });
    });

    // Local state should remain 2 (optimistic), not overwritten by server response (99)
    expect(result.current.combatState?.currentRound).toBe(2);
    unmount();
  });

  test('Escape clears both selectedDetailCombatantId and detailFocusSection', async () => {
    const { result, unmount } = renderHook();
    await act(async () => { await Promise.resolve(); });

    act(() => {
      result.current.setSelectedDetailCombatantId('c1');
      result.current.setDetailFocusSection('legendary');
    });
    expect(result.current.selectedDetailCombatantId).toBe('c1');
    expect(result.current.detailFocusSection).toBe('legendary');

    act(() => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    });

    expect(result.current.selectedDetailCombatantId).toBeNull();
    expect(result.current.detailFocusSection).toBeUndefined();
    unmount();
  });
});

describe('useCombat campaign party default', () => {
  const data = {
    characters: [{ id: 'char-1', name: 'Aria', hp: 10, maxHp: 10, ac: 12 }],
    parties: [{ id: 'p1', name: 'Main', campaignId: 'c1', members: [{ characterId: 'char-1' }] }],
  };

  beforeEach(() => {
    jest.clearAllMocks();
    global.alert = jest.fn();
    global.crypto = { randomUUID: () => 'uuid-1' } as Crypto;
  });

  test('T16: preselects the campaign party on load', async () => {
    await testHook(result => {
      expect(result.current.selectedPartyId).toBe('p1');
    }, data, { campaignId: 'c1' });
  });

  test('preselects a linked party even when it displays another campaign', async () => {
    const elsewhere = { ...data.parties[0], campaignId: 'other' };
    await testHook(result => {
      expect(result.current.selectedPartyId).toBe('p1');
    }, { ...data, parties: [elsewhere] }, { campaignId: 'c1' });
  });

  test('preselects nothing and still loads when the campaign party request fails', async () => {
    await testHook(result => {
      expect(result.current.selectedPartyId).toBeNull();
      expect(result.current.parties).toHaveLength(1);
      expect(result.current.error).toBeNull();
    }, { ...data, campaignParties: null }, { campaignId: 'c1' });
  });

  test('T19: a user override is what starts combat', async () => {
    await testHook(async result => {
      await act(async () => { result.current.selectParty(null); });
      await act(async () => { result.current.startCombat(); });
      expect(resolveCharactersMock.mock.calls.at(-1)?.[0]).toBeNull();
    }, data, { campaignId: 'c1' });
  });

  test.each([
    ['T20: campaign combat restores the default', { campaignId: 'c1' }, 'p1'],
    ['T21: non-campaign combat resets to none', undefined, null],
  ])('%s', async (_label, options, expected) => {
    await testHook(async result => {
      // Start from the opposite of the expected default so a missing reset fails.
      await act(async () => { result.current.selectParty(expected ? null : 'p1'); });
      await act(async () => { await result.current.endCombat(); });
      expect(result.current.selectedPartyId).toBe(expected);
    }, { ...data, combat: { ...makeCombatState([]), id: 'combat-1' } }, options);
  });
});

'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { CombatState, CombatantState, Encounter, Character, Party, InitiativeRoll, Monster, MonsterTemplate } from '@/lib/types';
import { resetIncomingLegendaryPool, sortCombatants, buildLairCombatant, buildCombatantFromSource, buildInitiativeRoll } from '@/lib/utils/combat';
import { findDefaultPartyId, resolveCharactersForCombat } from '@/lib/utils/partySelection';
import { processRoundEnd } from '@/lib/combat/conditionExpiry';
import { isRemovedFromPlay } from '@/lib/combat/removedFromPlay';
import { pushHpHistory, popHpHistory, getHpHistoryStack, clearCombatHistory } from '@/lib/utils/hpHistory';
import { useToast } from '@/lib/components/Toast';

async function loadLinkedPartyIds(campaignId: string): Promise<string[]> {
  try {
    const res = await fetch(`/api/campaigns/${encodeURIComponent(campaignId)}/parties`);
    if (!res.ok) throw new Error(`Campaign parties request failed: ${res.status}`);
    return ((await res.json()) as Party[]).map(p => p.id);
  } catch (error) {
    console.error('Failed to load campaign parties:', error);
    return [];
  }
}

export interface UseCombatOptions {
  campaignId?: string;
}

export function useCombat(options: UseCombatOptions = {}) {
  const { campaignId } = options;
  const [combatState, setCombatState] = useState<CombatState | null>(null);
  const [encounters, setEncounters] = useState<Encounter[]>([]);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [monsterTemplates, setMonsterTemplates] = useState<MonsterTemplate[]>([]);
  const [selectedEncounterId, setSelectedEncounterId] = useState<string>('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [initiativeMode, setInitiativeMode] = useState(false);
  const [showCombatantModal, setShowCombatantModal] = useState(false);
  const [setupCombatants, setSetupCombatants] = useState<CombatantState[]>([]);
  const [parties, setParties] = useState<Party[]>([]);
  const [selectedPartyId, setSelectedPartyId] = useState<string | null>(null);
  const linkedPartyIdsRef = useRef<string[]>([]);
  const [loadingTemplates, setLoadingTemplates] = useState(false);
  const [selectedDetailCombatantId, setSelectedDetailCombatantId] = useState<string | null>(null);
  const [detailPosition, setDetailPosition] = useState<{top: number, left: number} | null>(null);
  const [detailFocusSection, setDetailFocusSection] = useState<'legendary' | undefined>(undefined);
  const [removeConfirmId, setRemoveConfirmId] = useState<string | null>(null);
  const [removeConfirmPosition, setRemoveConfirmPosition] = useState<{top: number, left: number} | null>(null);
  const [showEncounterDescription, setShowEncounterDescription] = useState(false);
  const [showLairForm, setShowLairForm] = useState(false);
  const [lairFormName, setLairFormName] = useState('');
  const [lairFormSeedMonster, setLairFormSeedMonster] = useState('');
  const setupCombatantsRef = useRef<CombatantState[]>([]);
  const serverCombatIdRef = useRef<string | null>(null);
  const isCreatingRef = useRef(false);
  const pendingUpdateRef = useRef<CombatState | null>(null);
  const { toast, showToast } = useToast();

  useEffect(() => {
    // A slower load for a previous campaign must not overwrite the current one.
    let stale = false;
    const loadData = async () => {
      try {
        setLoading(true);
        setLoadingTemplates(true);
        setError(null);
        const encountersUrl = campaignId ? `/api/campaigns/${encodeURIComponent(campaignId)}/encounters` : '/api/encounters';
        const [encountersRes, charactersRes, combatRes, monstersRes, partiesRes] = await Promise.all([
          fetch(encountersUrl),
          fetch('/api/characters'),
          fetch('/api/combat'),
          fetch('/api/monsters'),
          fetch('/api/parties'),
        ]);

        if (!encountersRes.ok || !charactersRes.ok || !combatRes.ok || !monstersRes.ok || !partiesRes.ok) {
          throw new Error('Failed to load data');
        }

        const [encountersData, charactersData, combatData, monstersData, partiesData] = await Promise.all([
          encountersRes.json(),
          charactersRes.json(),
          combatRes.json(),
          monstersRes.json(),
          partiesRes.json(),
        ]);
        if (stale) return;

        setEncounters(encountersData || []);
        setCharacters(charactersData || []);
        setMonsterTemplates(monstersData || []);
        setCombatState(combatData || null);
        serverCombatIdRef.current = combatData?.id ?? null;
        setParties(partiesData || []);
        // Only the preselect depends on this, so a failure must not block combat.
        const linkedPartyIds = campaignId ? await loadLinkedPartyIds(campaignId) : [];
        if (stale) return;
        linkedPartyIdsRef.current = linkedPartyIds;
        setSelectedPartyId(findDefaultPartyId(linkedPartyIdsRef.current, partiesData || [], charactersData || []));
      } catch (err) {
        if (!stale) setError(err instanceof Error ? err.message : 'Failed to load data');
      } finally {
        if (!stale) {
          setLoading(false);
          setLoadingTemplates(false);
        }
      }
    };

    loadData();
    return () => {
      stale = true;
    };
  }, [campaignId]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDetailCombatantId(null);
        setDetailFocusSection(undefined);
      }
    };
    if (selectedDetailCombatantId) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [selectedDetailCombatantId]);

  // Keep ref in sync with setupCombatants state for duplicate detection
  useEffect(() => {
    setupCombatantsRef.current = setupCombatants;
  }, [setupCombatants]);

  const combatFetch = async (method: 'POST' | 'PUT', url: string, body: unknown): Promise<CombatState> => {
    const response = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!response.ok) {
      const errBody = await response.json().catch(() => null);
      const message = errBody?.error ?? (method === 'POST' ? 'Failed to create combat state' : 'Failed to update combat state');
      throw new Error(message);
    }
    return response.json();
  };

  const saveCombatState = async (state: CombatState | null) => {
    const prev = combatState;
    try {
      setError(null);
      setCombatState(state);
      if (state) {
        if (!serverCombatIdRef.current) {
          if (isCreatingRef.current) {
            pendingUpdateRef.current = state;
            return;
          }
          isCreatingRef.current = true;
          try {
            const saved = await combatFetch('POST', '/api/combat', state);
            serverCombatIdRef.current = saved.id;
            setCombatState(prev => prev ? { ...prev, id: saved.id } : saved);
            if (pendingUpdateRef.current) {
              const pending = pendingUpdateRef.current;
              pendingUpdateRef.current = null;
              const pendingWithId = { ...pending, id: saved.id };
              await combatFetch('PUT', `/api/combat/${saved.id}`, pendingWithId);
            }
          } finally {
            isCreatingRef.current = false;
          }
        } else {
          await combatFetch('PUT', `/api/combat/${serverCombatIdRef.current}`, state);
        }
      }
    } catch (err) {
      setCombatState(prev);
      setError(err instanceof Error ? err.message : 'Failed to save combat state');
    }
  };

  const addCombatantToSetup = (combatant: CombatantState) => {
    setSetupCombatants(prev => [...prev, combatant]);
    setupCombatantsRef.current = [...setupCombatantsRef.current, combatant];
  };

  const removeCombatantFromSetup = (id: string) => {
    const next = setupCombatantsRef.current.filter(c => c.id !== id);
    setSetupCombatants(next);
    setupCombatantsRef.current = next;
  };

  const cancelLairForm = () => { setShowLairForm(false); setLairFormName(''); setLairFormSeedMonster(''); };

  const confirmAddLair = () => {
    const name = lairFormName.trim();
    if (!name) return;
    if (!combatState) {
      // Setup phase
      const lair = buildLairCombatant(name, lairFormSeedMonster, setupCombatants);
      setSetupCombatants(prev => [...prev, lair]);
      setupCombatantsRef.current = [...setupCombatantsRef.current, lair];
    } else {
      // Active combat
      const lair = buildLairCombatant(name, lairFormSeedMonster, combatState.combatants);
      const currentCombatantId = combatState.combatants[combatState.currentTurnIndex]?.id;
      const updatedList = sortCombatants([...combatState.combatants, lair]);
      const newTurnIndex = currentCombatantId
        ? updatedList.findIndex(c => c.id === currentCombatantId)
        : combatState.currentTurnIndex;
      saveCombatState({
        ...combatState,
        combatants: updatedList,
        currentTurnIndex: newTurnIndex !== -1 ? newTurnIndex : 0,
      });
    }
    cancelLairForm();
  };

  const selectParty = (partyId: string | null) => {
    setSelectedPartyId(partyId);
  };

  const renumberCombatants = (list: CombatantState[], newCombatant: CombatantState): CombatantState[] => {
    const cleanName = newCombatant.name.replace(/\s+\d+$/, '');
    const existingWithSameName = list.filter(c => c.name.replace(/\s+\d+$/, '') === cleanName);
    if (existingWithSameName.length === 0) return [...list, newCombatant];
    const renumbered = list.map(c => {
      if (c.name.replace(/\s+\d+$/, '') !== cleanName) return c;
      const idx = existingWithSameName.findIndex(dup => dup.id === c.id);
      return { ...c, name: `${cleanName} ${idx + 1}` };
    });
    return [...renumbered, { ...newCombatant, name: `${cleanName} ${existingWithSameName.length + 1}` }];
  };

  const addCombatantToActiveSession = (combatant: CombatantState) => {
    if (!combatState) return;

    const updatedCombatantsList = renumberCombatants(combatState.combatants, combatant);

    // Track the current combatant's ID to maintain turn pointer
    const currentCombatantId = combatState.combatants[combatState.currentTurnIndex]?.id;
    
    const sortedCombatants = sortCombatants(updatedCombatantsList);

    // Find the index of the current combatant in the new list to preserve turn continuity
    const newTurnIndex = currentCombatantId
      ? sortedCombatants.findIndex(c => c.id === currentCombatantId)
      : combatState.currentTurnIndex;

    saveCombatState({
      ...combatState,
      combatants: sortedCombatants,
      currentTurnIndex: newTurnIndex !== -1 ? newTurnIndex : 0,
    });
    setShowCombatantModal(false);
  };

  const addCombatantFromLibrary = (
    item: Monster | Character,
    type: 'monster' | 'player',
    idPrefix: string
  ) => {
    try {
      const combatant: CombatantState = buildCombatantFromSource(item, type, idPrefix);

      if (!combatState) {
        const finalCombatants = renumberCombatants(setupCombatantsRef.current, combatant);
        setSetupCombatants(finalCombatants);
        setupCombatantsRef.current = finalCombatants;
      } else {
        addCombatantToActiveSession(combatant);
      }

      setShowCombatantModal(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add combatant');
    }
  };

  const startCombatWithSetupCombatants = () => {
    // Combine setup combatants with characters from library
    const combatants: CombatantState[] = [...setupCombatants];

    // Add characters: only party members if a party is selected, otherwise all characters
    const charactersToAdd = resolveCharactersForCombat(selectedPartyId, parties, characters, setupCombatants);

    charactersToAdd.forEach(character => {
      const c = buildCombatantFromSource(character, 'player', 'character');
      combatants.push({ ...c, id: `character-${character.id}` });
    });

    // Add monsters from selected encounter if any
    if (selectedEncounterId) {
      const encounter = encounters.find(e => e.id === selectedEncounterId);
      if (encounter) {
        encounter.monsters.forEach((monster, idx) => {
          const c = buildCombatantFromSource(monster, 'monster', 'monster');
          combatants.push({ ...c, id: `monster-${monster.id}-${idx}`, name: `${monster.name} ${idx + 1}` });
        });
      }
    }

    const encounter = selectedEncounterId ? encounters.find(e => e.id === selectedEncounterId) : undefined;

    const newState: CombatState = {
      id: crypto.randomUUID(),
      userId: '',
      campaignId,
      encounterId: selectedEncounterId || undefined,
      encounterDescription: encounter?.description,
      combatants,
      currentRound: 1,
      currentTurnIndex: 0,
      isActive: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    saveCombatState(newState);
    setSetupCombatants([]);
  };

  const startCombat = () => {
    // Starts combat including both library encounter combatants and any accumulated setup combatants.
    startCombatWithSetupCombatants();
  };

  const endCombat = async () => {
    if (!combatState || !serverCombatIdRef.current) return;
    try {
      setError(null);
      await combatFetch('PUT', `/api/combat/${serverCombatIdRef.current}`, { isActive: false });
      serverCombatIdRef.current = null;
      clearCombatHistory(combatState.id);
      setCombatState(null);
      setSetupCombatants([]);
      setSelectedPartyId(findDefaultPartyId(linkedPartyIdsRef.current, parties, characters));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to end combat');
    }
  };

  const restartRound = () => {
    if (!combatState) return;
    saveCombatState({
      ...combatState,
      currentTurnIndex: 0,
    });
  };

  const rollUnrolledMonsters = (advantage?: boolean, flatBonus?: number) => {
    if (!combatState) return;

    const updatedCombatants = combatState.combatants.map(c => {
      if (c.type === 'monster' && !c.initiativeRoll && !isRemovedFromPlay(c)) {
        const cWithSettings = {
          ...c,
          initiativeAdvantage: advantage ?? c.initiativeAdvantage,
          initiativeFlatBonus: flatBonus ?? c.initiativeFlatBonus,
        };
        const initiativeRoll = buildInitiativeRoll(cWithSettings);
        return {
          ...cWithSettings,
          initiative: initiativeRoll.total,
          initiativeRoll,
        };
      }
      return c;
    });

    saveCombatState({
      ...combatState,
      combatants: sortCombatants(updatedCombatants),
    });
  };

  const nextTurn = () => {
    if (!combatState) return;

    const isSkipped = (c: CombatantState) =>
      (c.type === 'monster' && c.hp <= 0) || isRemovedFromPlay(c);

    let nextIndex = combatState.currentTurnIndex;
    let nextRound = combatState.currentRound;
    let baseCombatants = combatState.combatants;
    let found = false;
    let expiringLines: string | null = null;

    for (let steps = 0; steps < combatState.combatants.length; steps++) {
      nextIndex += 1;

      if (nextIndex >= baseCombatants.length) {
        nextIndex = 0;
        nextRound += 1;

        // Decrement condition durations, collect expiring conditions, and remove expired ones (single pass)
        const { updatedCombatants, expiring } = processRoundEnd(baseCombatants);
        if (expiring.length > 0) {
          expiringLines = expiring.map(e => `• ${e.combatantName}: ${e.conditionName}`).join('\n');
        }
        baseCombatants = updatedCombatants;
      }

      // processRoundEnd preserves array length (it only maps over the input), so
      // this index should always be in bounds; guard defensively against a
      // malformed/unexpected state rather than throwing.
      const candidate = baseCombatants[nextIndex];
      if (!candidate) break;

      if (!isSkipped(candidate)) {
        found = true;
        break;
      }
    }

    if (!found) {
      alert('No combatants remain able to take a turn.');
      return;
    }

    // Alert on expired conditions only now that we know the round-end changes will be persisted
    if (expiringLines) {
      alert(`Conditions expired:\n${expiringLines}`);
    }

    // Reset legendary action pool for the incoming combatant (both mid-round and round-end paths)
    const combatants = resetIncomingLegendaryPool(baseCombatants, nextIndex);

    saveCombatState({
      ...combatState,
      combatants,
      currentTurnIndex: nextIndex,
      currentRound: nextRound,
    });
  };

  const updateCombatant = (id: string, updates: Partial<CombatantState>) => {
    if (!combatState) return;

    const updatedCombatants = combatState.combatants.map(c =>
      c.id === id ? { ...c, ...updates } : c
    );

    saveCombatState({
      ...combatState,
      combatants: updatedCombatants,
    });
  };

  const updateCombatantInitiativeSettings = (id: string, adv: boolean, fb: number) => {
    updateCombatant(id, { initiativeAdvantage: adv, initiativeFlatBonus: fb });
  };

  const removeCombatant = (id: string) => {
    if (!combatState) return;

    const updatedCombatants = combatState.combatants.filter(c => c.id !== id);
    saveCombatState({
      ...combatState,
      combatants: updatedCombatants,
    });
  };

  const setInitiativeRoll = (combatantId: string, initiativeRoll: InitiativeRoll) => {
    if (!combatState) return;

    // Track the current combatant's ID to maintain turn pointer
    const currentCombatantId = combatState.combatants[combatState.currentTurnIndex]?.id;

    const updatedCombatants = combatState.combatants.map(c =>
      c.id === combatantId 
        ? { ...c, initiative: initiativeRoll.total, initiativeRoll }
        : c
    );

    const sortedCombatants = sortCombatants(updatedCombatants);

    // Find the index of the current combatant in the new sorted list to preserve turn continuity
    const newTurnIndex = currentCombatantId
      ? sortedCombatants.findIndex(c => c.id === currentCombatantId)
      : 0;

    saveCombatState({
      ...combatState,
      combatants: sortedCombatants,
      currentTurnIndex: newTurnIndex !== -1 ? newTurnIndex : 0,
    });
  };


  const getDisplayCombatants = () => {
    if (!combatState) return [];
    return sortCombatants(combatState.combatants);
  };

  return {
    loading,
    error,
    campaignId,
    encounters,
    characters,
    monsterTemplates,
    parties,
    combatState,
    setupCombatants,
    selectedEncounterId,
    selectedPartyId,
    initiativeMode,
    showCombatantModal,
    loadingTemplates,
    selectedDetailCombatantId,
    detailPosition,
    detailFocusSection,
    removeConfirmId,
    removeConfirmPosition,
    showEncounterDescription,
    toast,
    showLairForm,
    lairFormName,
    lairFormSeedMonster,

    setSelectedEncounterId,
    selectParty,
    setInitiativeMode,
    setShowCombatantModal,
    setSelectedDetailCombatantId,
    setDetailPosition,
    setDetailFocusSection,
    setRemoveConfirmId,
    setRemoveConfirmPosition,
    setShowEncounterDescription,
    showToast,
    setShowLairForm,
    setLairFormName,
    setLairFormSeedMonster,

    saveCombatState,
    addCombatantToSetup,
    removeCombatantFromSetup,
    cancelLairForm,
    confirmAddLair,
    addCombatantToActiveSession,
    addCombatantFromLibrary,
    startCombatWithSetupCombatants,
    startCombat,
    endCombat,
    restartRound,
    rollUnrolledMonsters,
    nextTurn,
    updateCombatant,
    updateCombatantInitiativeSettings,
    removeCombatant,
    setInitiativeRoll,
    getDisplayCombatants
  };
}


export interface UseCombatReturn {
  loading: boolean;
  error: string | null;
  campaignId?: string;
  encounters: Encounter[];
  characters: Character[];
  monsterTemplates: MonsterTemplate[];
  parties: Party[];
  combatState: CombatState | null;
  setupCombatants: CombatantState[];
  selectedEncounterId: string;
  selectedPartyId: string | null;
  initiativeMode: boolean;
  showCombatantModal: boolean;
  loadingTemplates: boolean;
  selectedDetailCombatantId: string | null;
  detailPosition: {top: number, left: number} | null;
  detailFocusSection: 'legendary' | undefined;
  removeConfirmId: string | null;
  removeConfirmPosition: {top: number, left: number} | null;
  showEncounterDescription: boolean;
  toast: {message: string, type: 'success' | 'error'} | null;
  showLairForm: boolean;
  lairFormName: string;
  lairFormSeedMonster: string;
  
  setSelectedEncounterId: (id: string) => void;
  selectParty: (id: string | null) => void;
  setInitiativeMode: (mode: boolean) => void;
  setShowCombatantModal: (show: boolean) => void;
  setSelectedDetailCombatantId: (id: string | null) => void;
  setDetailPosition: (pos: {top: number, left: number} | null) => void;
  setDetailFocusSection: (section: 'legendary' | undefined) => void;
  setRemoveConfirmId: (id: string | null) => void;
  setRemoveConfirmPosition: (pos: {top: number, left: number} | null) => void;
  setShowEncounterDescription: (show: boolean) => void;
  showToast: (message: string, type: 'success' | 'error') => void;
  setShowLairForm: (show: boolean) => void;
  setLairFormName: (name: string) => void;
  setLairFormSeedMonster: (name: string) => void;

  saveCombatState: (state: CombatState | null) => Promise<void>;
  addCombatantToSetup: (combatant: CombatantState) => void;
  removeCombatantFromSetup: (id: string) => void;
  cancelLairForm: () => void;
  confirmAddLair: () => void;
  addCombatantToActiveSession: (combatant: CombatantState) => void;
  addCombatantFromLibrary: (item: Monster | Character, type: 'player' | 'monster', idPrefix: 'character' | 'monster') => void;
  startCombatWithSetupCombatants: () => void;
  startCombat: () => void;
  endCombat: () => Promise<void>;
  restartRound: () => void;
  rollUnrolledMonsters: (advantage?: boolean, flatBonus?: number) => void;
  nextTurn: () => void;
  updateCombatant: (id: string, updates: Partial<CombatantState>) => void;
  updateCombatantInitiativeSettings: (id: string, adv: boolean, fb: number) => void;
  removeCombatant: (id: string) => void;
  setInitiativeRoll: (combatantId: string, initiativeRoll: InitiativeRoll) => void;
  getDisplayCombatants: () => CombatantState[];
}

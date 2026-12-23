import { expandPartyToCharacters, findDefaultPartyId, findDuplicatePartyCharacters, resolveCharactersForCombat } from '@/lib/utils/partySelection';
import { Party, Character } from '@/lib/types';

const makeCharacter = (id: string, name: string): Character =>
  ({
    id,
    name,
    hp: 10,
    maxHp: 10,
    ac: 12,
    abilityScores: { strength: 10, dexterity: 10, constitution: 10, intelligence: 10, wisdom: 10, charisma: 10 },
  } as Character);

const makeParty = (id: string, characterIds: string[]): Party =>
  ({
    id,
    userId: 'user-1',
    name: `Party ${id}`,
    members: characterIds.map(characterId => ({ characterId, addedAt: new Date() })),
    createdAt: new Date(),
    updatedAt: new Date(),
  } as Party);

describe('expandPartyToCharacters', () => {
  const characters: Character[] = [
    makeCharacter('char-1', 'Aria'),
    makeCharacter('char-2', 'Brom'),
    makeCharacter('char-3', 'Cael'),
  ];

  it('returns only characters belonging to the party', () => {
    const party = makeParty('p-1', ['char-1', 'char-3']);
    const result = expandPartyToCharacters(party, characters);
    expect(result.map(c => c.id)).toEqual(['char-1', 'char-3']);
  });

  it('returns empty array for a party with no characters', () => {
    const party = makeParty('p-2', []);
    const result = expandPartyToCharacters(party, characters);
    expect(result).toEqual([]);
  });

  it('silently skips character IDs not found in the library', () => {
    const party = makeParty('p-3', ['char-1', 'char-999']);
    const result = expandPartyToCharacters(party, characters);
    expect(result.map(c => c.id)).toEqual(['char-1']);
  });

  it('returns empty array when party has no members array', () => {
    const party = { ...makeParty('p-4', []), members: undefined as unknown as Party['members'] };
    const result = expandPartyToCharacters(party, characters);
    expect(result).toEqual([]);
  });
});

describe('findDuplicatePartyCharacters', () => {
  const partyChars: Character[] = [
    makeCharacter('char-1', 'Aria'),
    makeCharacter('char-2', 'Brom'),
    makeCharacter('char-3', 'Cael'),
  ];

  it('detects characters already in setupCombatants via character-${id} prefix', () => {
    const setupCombatants = [
      { id: 'character-char-1' },
      { id: 'monster-goblin-0' },
    ];
    const result = findDuplicatePartyCharacters(partyChars, setupCombatants);
    expect(result.map(c => c.id)).toEqual(['char-1']);
  });

  it('returns empty array when no party characters overlap with setup', () => {
    const setupCombatants = [{ id: 'character-char-99' }];
    const result = findDuplicatePartyCharacters(partyChars, setupCombatants);
    expect(result).toEqual([]);
  });

  it('returns all party characters when all are already in setup', () => {
    const setupCombatants = [
      { id: 'character-char-1' },
      { id: 'character-char-2' },
      { id: 'character-char-3' },
    ];
    const result = findDuplicatePartyCharacters(partyChars, setupCombatants);
    expect(result.map(c => c.id)).toEqual(['char-1', 'char-2', 'char-3']);
  });

  it('returns empty array when setupCombatants is empty', () => {
    const result = findDuplicatePartyCharacters(partyChars, []);
    expect(result).toEqual([]);
  });

  it('detects characters when setupCombatant IDs have a uuid suffix', () => {
    const setupCombatants = [
      { id: 'character-char-1-123e4567-e89b-12d3-a456-426614174000' },
      { id: 'monster-goblin-0' },
    ];
    const result = findDuplicatePartyCharacters(partyChars, setupCombatants);
    expect(result.map(c => c.id)).toEqual(['char-1']);
  });

  it('does not false-positive on unrelated IDs that contain the character id as a substring', () => {
    const setupCombatants = [
      { id: 'monster-char-1-variant' }, // not a character- prefix, should not match
    ];
    const result = findDuplicatePartyCharacters(partyChars, setupCombatants);
    expect(result).toEqual([]);
  });
});

describe('resolveCharactersForCombat', () => {
  const characters: Character[] = [
    makeCharacter('char-1', 'Aria'),
    makeCharacter('char-2', 'Brom'),
    makeCharacter('char-3', 'Cael'),
  ];
  const parties: Party[] = [
    makeParty('p-1', ['char-1', 'char-2']),
    makeParty('p-2', ['char-3']),
  ];

  it('returns all characters when no party is selected', () => {
    const result = resolveCharactersForCombat(null, parties, characters, []);
    expect(result).toEqual(characters);
  });

  it('returns empty array when selectedPartyId does not match any party', () => {
    const result = resolveCharactersForCombat('p-unknown', parties, characters, []);
    expect(result).toEqual([]);
  });

  it('returns only party characters when a party is selected', () => {
    const result = resolveCharactersForCombat('p-1', parties, characters, []);
    expect(result.map(c => c.id)).toEqual(['char-1', 'char-2']);
  });

  it('excludes characters already in setupCombatants from the party result', () => {
    const setupCombatants = [{ id: 'character-char-1' }];
    const result = resolveCharactersForCombat('p-1', parties, characters, setupCombatants);
    expect(result.map(c => c.id)).toEqual(['char-2']);
  });

  it('returns empty array when all party characters are already in setup', () => {
    const setupCombatants = [{ id: 'character-char-1' }, { id: 'character-char-2' }];
    const result = resolveCharactersForCombat('p-1', parties, characters, setupCombatants);
    expect(result).toEqual([]);
  });

  it('returns empty array when selected party has no characters', () => {
    const emptyParties: Party[] = [makeParty('p-empty', [])];
    const result = resolveCharactersForCombat('p-empty', emptyParties, characters, []);
    expect(result).toEqual([]);
  });
});

describe('findDefaultPartyId', () => {
  const characters = [makeCharacter('char-1', 'Aria')];
  const linked = (id: string, characterIds: string[]): Party => ({ ...makeParty(id, characterIds), campaignId: 'c1' });

  it('T16: picks the only linked party with library characters', () => {
    const parties = [linked('p1', ['char-1']), linked('empty', []), makeParty('other', ['char-1'])];
    expect(findDefaultPartyId('c1', parties, characters)).toBe('p1');
  });

  it('T17: picks nothing when the linked party resolves to no characters', () => {
    expect(findDefaultPartyId('c1', [linked('p1', ['shared-only'])], characters)).toBeNull();
  });

  it('T18: picks nothing when several linked parties are eligible', () => {
    expect(findDefaultPartyId('c1', [linked('p1', ['char-1']), linked('p2', ['char-1'])], characters)).toBeNull();
  });

  it('T21: picks nothing outside a campaign', () => {
    expect(findDefaultPartyId(undefined, [linked('p1', ['char-1'])], characters)).toBeNull();
  });
});

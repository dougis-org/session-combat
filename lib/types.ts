// Data types for the combat tracker

export type MessageVisibility =
  | { scope: "group" }
  | { scope: "dm-only" }
  | { scope: "direct"; toUserId: string };

export type MessageKind = "chat" | "scene";

export interface CampaignMessage {
  _id?: string;
  id: string;
  campaignId: string;
  senderId: string;
  senderName: string;
  text: string;
  visibility: MessageVisibility;
  createdAt: Date;
  kind?: MessageKind;
  attachmentId?: string;
}

export type RollVisibility = { scope: "group" } | { scope: "dm-only" };

export interface CampaignRoll {
  _id?: string;
  id: string;
  campaignId: string;
  sessionId: string;
  rollerId: string;
  rollerName: string;
  formula: string;
  rolls: number[];
  total: number;
  label?: string;
  visibility: RollVisibility;
  createdAt: Date;
}

export type CampaignStreamEvent =
  | { type: "heartbeat"; campaignId: string; data: { ts: number } }
  | { type: "change"; campaignId: string; data: Record<string, unknown> }
  | { type: "message"; campaignId: string; data: CampaignMessage }
  | { type: "roll"; campaignId: string; data: CampaignRoll }
  | { type: "session"; campaignId: string; data: { activeSessionId: string | null } };

// D&D 5e Classes - includes official classes and common additions (e.g., Blood Hunter)
export type DnDClass =
  | "Artificer"
  | "Barbarian"
  | "Bard"
  | "Blood Hunter"
  | "Cleric"
  | "Druid"
  | "Fighter"
  | "Monk"
  | "Paladin"
  | "Ranger"
  | "Rogue"
  | "Sorcerer"
  | "Warlock"
  | "Wizard";

export const VALID_CLASSES: DnDClass[] = [
  "Artificer",
  "Barbarian",
  "Bard",
  "Blood Hunter",
  "Cleric",
  "Druid",
  "Fighter",
  "Monk",
  "Paladin",
  "Ranger",
  "Rogue",
  "Sorcerer",
  "Warlock",
  "Wizard",
];

export function isValidClass(className: unknown): className is DnDClass {
  return (
    typeof className === "string" &&
    VALID_CLASSES.includes(className as DnDClass)
  );
}

// D&D 5e Races - includes official core races, common subraces, and non-SRD races
export type DnDRace =
  | "Aasimar"
  | "Dragonborn"
  | "Drow"
  | "Dwarf"
  | "Elf"
  | "Forest Gnome"
  | "Gnome"
  | "Goliath"
  | "Half-Elf"
  | "Half-Orc"
  | "Halfling"
  | "High Elf"
  | "Hill Dwarf"
  | "Human"
  | "Lightfoot Halfling"
  | "Mountain Dwarf"
  | "Orc"
  | "Rock Gnome"
  | "Stout Halfling"
  | "Tiefling"
  | "Wood Elf";

export const VALID_RACES: DnDRace[] = [
  "Aasimar",
  "Dragonborn",
  "Drow",
  "Dwarf",
  "Elf",
  "Forest Gnome",
  "Gnome",
  "Goliath",
  "Half-Elf",
  "Half-Orc",
  "Halfling",
  "High Elf",
  "Hill Dwarf",
  "Human",
  "Lightfoot Halfling",
  "Mountain Dwarf",
  "Orc",
  "Rock Gnome",
  "Stout Halfling",
  "Tiefling",
  "Wood Elf",
];

export function isValidRace(raceName: unknown): raceName is DnDRace {
  return (
    typeof raceName === "string" && VALID_RACES.includes(raceName as DnDRace)
  );
}

// D&D 5e Alignments - the 9-alignment grid plus official stat block values
export const VALID_ALIGNMENTS = [
  "Lawful Good",
  "Neutral Good",
  "Chaotic Good",
  "Lawful Neutral",
  "Neutral",
  "Chaotic Neutral",
  "Lawful Evil",
  "Neutral Evil",
  "Chaotic Evil",
  // Official 5e stat block values for creatures outside the 9-alignment grid
  "Unaligned",
  "Any Alignment",
  "Any Good Alignment",
  "Any Evil Alignment",
  "Any Chaotic Alignment",
  "Any Lawful Alignment",
  "Any Non-Good Alignment",
  "Any Non-Lawful Alignment",
  "Neutral Good (50%) or Neutral Evil (50%)",
] as const;

export type DnDAlignment = (typeof VALID_ALIGNMENTS)[number];

export function isValidAlignment(
  alignment: unknown,
): alignment is DnDAlignment {
  return (
    typeof alignment === "string" &&
    VALID_ALIGNMENTS.includes(alignment as DnDAlignment)
  );
}

export function normalizeAlignment(
  alignment: unknown,
): DnDAlignment | undefined {
  if (typeof alignment !== "string") {
    return undefined;
  }

  const trimmed = alignment.trim();
  if (!trimmed) {
    return undefined;
  }

  const normalized = VALID_ALIGNMENTS.find(
    (candidate) => candidate.toLowerCase() === trimmed.toLowerCase(),
  );

  return normalized;
}

// Character Class Level - for multiclass support
export interface CharacterClass {
  class: DnDClass;
  level: number;
}

// Validation helper for character classes array
export interface ClassValidationError {
  valid: false;
  error: string;
}

export interface ClassValidationSuccess {
  valid: true;
}

export type ClassValidationResult =
  | ClassValidationSuccess
  | ClassValidationError;

export function validateCharacterClasses(
  classes: unknown,
  options: { allowEmpty?: boolean } = {},
): ClassValidationResult {
  const { allowEmpty = false } = options;

  // Check if classes is an array
  if (!Array.isArray(classes)) {
    return {
      valid: false,
      error: "Classes must be an array of {class, level} objects",
    };
  }

  // Check for empty array (usually not allowed, especially on updates)
  if (classes.length === 0 && !allowEmpty) {
    return {
      valid: false,
      error: "At least one class is required",
    };
  }

  // Track classes to detect duplicates
  const seenClasses = new Set<DnDClass>();

  // Validate each class entry
  for (const classEntry of classes) {
    // Validate class property exists and is valid
    if (!classEntry || typeof classEntry !== "object" || !classEntry.class) {
      return {
        valid: false,
        error: 'Each class entry must have a "class" property',
      };
    }

    if (!isValidClass(classEntry.class)) {
      return {
        valid: false,
        error: `Invalid class "${classEntry.class}". Must be one of: ${VALID_CLASSES.join(", ")}`,
      };
    }

    // Check for duplicate classes
    if (seenClasses.has(classEntry.class)) {
      return {
        valid: false,
        error: `Duplicate class: "${classEntry.class}". Each character can have each class only once.`,
      };
    }
    seenClasses.add(classEntry.class);

    // Validate level property
    if (
      typeof classEntry.level !== "number" ||
      classEntry.level < 1 ||
      classEntry.level > 20
    ) {
      return {
        valid: false,
        error: `Class level must be a number between 1 and 20 (got ${classEntry.level})`,
      };
    }
  }

  return { valid: true };
}

// User and authentication
export interface User {
  _id?: string;
  id?: string;
  email: string;
  passwordHash: string;
  tokenVersion: number;
  isAdmin?: boolean; // Admin users can manage global monster templates
  username?: string;
  createdAt: Date;
  updatedAt: Date;
  /** Sparse, server-persisted user preference deltas. Absent until the user changes a preference. */
  preferences?: {
    schemaVersion: number;
    values: import("./preferences/schema").DeepPartial<
      import("./preferences/schema").PreferenceValues
    >;
    updatedAt: Date;
  };
}

export interface PublicUser {
  id: string;
  username: string;
}

export interface AuthPayload {
  userId: string;
  email: string;
  tokenVersion: number;
}

// Ability scores interface
export interface AbilityScores {
  strength: number;
  dexterity: number;
  constitution: number;
  intelligence: number;
  wisdom: number;
  charisma: number;
}

// Creature ability (trait, action, etc.) - shared between monsters and characters
export interface CreatureAbility {
  name: string;
  description: string;
  attackBonus?: number;
  damageDescription?: string; // e.g., "2d6 + 3 piercing"
  saveDC?: number;
  saveType?: string; // e.g., "Dexterity", "Strength"
  recharge?: string; // e.g., "Recharge 5-6"
  cost?: number; // Action point cost (legendary actions only); defaults to 1
  usesRemaining?: number; // Remaining uses for limited-use abilities (lair actions); absent = unlimited
}

// Shared base statistics for any creature (monster, character, NPC)
export interface CreatureStats {
  // Ability Scores
  abilityScores: AbilityScores;
  // Combat Stats
  ac: number;
  acNote?: string; // e.g., "natural armor", "leather armor + DEX"
  hp: number;
  maxHp: number;
  // Saving Throws (bonus to saves, if different from ability modifiers)
  savingThrows?: Partial<Record<keyof AbilityScores, number>>;
  // Skills
  skills?: Record<string, number>; // e.g., { "acrobatics": 2, "arcana": 4 }
  // Resistances and Immunities
  damageResistances?: import('@/lib/constants').DamageType[];
  damageImmunities?: import('@/lib/constants').DamageType[];
  damageVulnerabilities?: import('@/lib/constants').DamageType[];
  conditionImmunities?: string[];
  // Senses
  senses?: Record<string, string>; // e.g., { "darkvision": "60 ft.", "passive Perception": "14" }
  // Languages and Communication
  languages?: string[];
  communication?: string;
  // Special Abilities
  traits?: CreatureAbility[];
  actions?: CreatureAbility[];
  bonusActions?: CreatureAbility[];
  reactions?: CreatureAbility[];
}

// Monster ability (trait, action, etc.) - legacy alias for backward compatibility
export interface MonsterAbility extends CreatureAbility {}

// Monster template in the library (reusable)
export interface MonsterTemplate extends CreatureStats {
  _id?: string;
  id: string;
  userId: string; // userId: 'GLOBAL' for admin-controlled global templates, otherwise user's userId
  // Basic Info
  name: string;
  size: "tiny" | "small" | "medium" | "large" | "huge" | "gargantuan";
  type: string; // e.g., 'humanoid', 'beast', 'dragon', 'undead', etc.
  alignment?: DnDAlignment; // e.g., 'Chaotic Evil', 'Neutral', etc.
  // Speed
  speed: string; // e.g., "30 ft.", "30 ft., fly 60 ft."
  // Challenge Rating
  challengeRating: number;
  experiencePoints?: number; // Calculated based on CR
  // Lair & Legendary Actions (monster-specific)
  lairActions?: CreatureAbility[];
  legendaryActions?: CreatureAbility[];
  legendaryActionCount?: number; // Pool size (e.g. 3 for most bosses)
  // Metadata
  isGlobal?: boolean; // True if this is a global template (userId === 'GLOBAL')
  source?: string; // e.g., "Monster Manual", "Xanathar's Guide"
  description?: string; // Additional notes or lore
  createdAt: Date;
  updatedAt: Date;
}

// Shared editable fields for both Monster and MonsterTemplate — used by MonsterStatEditor.
// Derived from MonsterTemplate so that type changes propagate automatically.
export type MonsterEditableFields = CreatureStats &
  Pick<MonsterTemplate, 'name' | 'size' | 'type' | 'alignment' | 'speed' | 'challengeRating' | 'source' | 'description'>;

// Monster instance in an encounter (unique copy with instance-specific state)
export interface Monster extends CreatureStats {
  _id?: string;
  id: string;
  userId?: string; // Optional for encounter instances
  templateId?: string; // Reference to MonsterTemplate if created from library
  // Basic Info
  name: string;
  size: "tiny" | "small" | "medium" | "large" | "huge" | "gargantuan";
  type: string;
  alignment?: DnDAlignment;
  // Speed
  speed: string;
  // Challenge
  challengeRating: number;
  experiencePoints?: number;
  // Lair & Legendary Actions (monster-specific)
  lairActions?: CreatureAbility[];
  legendaryActions?: CreatureAbility[];
  legendaryActionCount?: number; // Pool size (e.g. 3 for most bosses)
  // Metadata
  source?: string;
  description?: string;
  // Optional initiative override (used when manually creating a combatant with a specific initiative value)
  initiative?: number;
}

export type CharacterType = 'character' | 'npc' | 'companion';

export const VALID_CHARACTER_TYPES: CharacterType[] = ['character', 'npc', 'companion'];

export const CHARACTER_TYPE_ORDER: CharacterType[] = ['character', 'npc', 'companion'];

export const CHARACTER_TYPE_LABELS: Record<CharacterType, string> = {
  character: 'Player Characters',
  npc: 'Travelling NPCs',
  companion: 'Companions',
};

export function isValidCharacterType(value: unknown): value is CharacterType {
  return typeof value === 'string' && VALID_CHARACTER_TYPES.includes(value as CharacterType);
}

export function getCharacterType(characterType: CharacterType | undefined): CharacterType {
  return characterType ?? 'character';
}

// Character - player character with shared creature stats
/**
 * Represents a player character with D&D 5e statistics and metadata.
 *
 * Includes combat stats, abilities, class information, and soft delete tracking.
 * Soft-deleted characters (deletedAt != null) should be filtered from queries using
 * the characters_active MongoDB view.
 */
export interface Character extends CreatureStats {
  _id?: string;
  id: string;
  userId: string;
  name: string;
  characterType?: CharacterType;
  // Character-specific metadata
  classes: CharacterClass[]; // Array of classes for multiclass support
  race?: DnDRace; // Must be one of the valid D&D 5e races
  gender?: string;
  background?: string;
  alignment?: DnDAlignment;
  createdAt?: Date;
  updatedAt?: Date;
  /**
   * Timestamp when the character was soft-deleted.
   * When null/undefined, the character is active.
   * When set to a date, the character is considered deleted but data is preserved for audit trail.
   * Characters with deletedAt != null should be excluded from queries using the characters_active view.
   */
  deletedAt?: Date;
  externalSync?: { provider: 'dndbeyond'; url: string; lastSyncedAt?: Date };
}

// Helper function to calculate total character level from classes array
// Pure calculation - does not handle edge cases or defaults (validation belongs in API layer)
export function calculateTotalLevel(classes: CharacterClass[]): number {
  return classes.reduce((total, classLevel) => total + classLevel.level, 0);
}

export interface EncounterTemplate {
  id?: string;
  name: string;
  description: string;
  monsters: Monster[];
}

export interface Encounter {
  _id?: string;
  id: string;
  userId: string;
  name: string;
  description: string;
  monsters: Monster[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ActiveDamageEffect {
  type: import('@/lib/constants').DamageType;
  kind: 'resistance' | 'immunity' | 'vulnerability';
  label: string;
}

export interface DamageEffectPreset {
  id: string;
  label: string;
  description: string;
  effects: Array<{
    type: import('@/lib/constants').DamageType | null;
    kind: 'resistance' | 'immunity' | 'vulnerability';
    choicesLimited?: import('@/lib/constants').DamageType[];
  }>;
}

export interface StatusCondition {
  id: string;
  name: string;
  description: string;
  duration?: number; // in rounds
  /** Copied from the catalog entry; the combatant is out of play while any condition has it. */
  removedFromPlay?: boolean;
}

export interface StatusConditionCatalogEntry {
  name: string;
  description: string;
  removedFromPlay?: boolean;
}

export interface CombatantStatus {
  combatantId: string;
  conditions: StatusCondition[];
}

export interface InitiativeRoll {
  roll: number;
  bonus: number;
  total: number;
  method: "rolled" | "manual"; // 'rolled' = automatic roll, 'manual' = user entered
  advantage?: boolean;
  altRoll?: number;
  flatBonus?: number;
}

/** Running death-save tally; each count is constrained to 0–3 at runtime by the death-save reducers. */
export interface DeathSaveTally {
  successes: number;
  failures: number;
}

/** Life state for a combatant using death saves; absent means active/conscious. */
export type LifeState = "dying" | "stable" | "dead";

export interface CombatantState extends CreatureStats {
  id: string;
  name: string;
  type: "player" | "monster" | "lair";
  initiative: number;
  initiativeRoll?: InitiativeRoll;
  conditions: StatusCondition[];
  tempHp?: number;
  notes?: string;
  targetIds?: string[]; // IDs of combatants being attacked
  // Additional metadata for combat display
  size?: "tiny" | "small" | "medium" | "large" | "huge" | "gargantuan";
  monsterType?: string;
  challengeRating?: number;
  // Lair & Legendary Actions (monster-specific, optional for compatibility)
  lairActions?: CreatureAbility[];
  legendaryActions?: CreatureAbility[];
  legendaryActionCount?: number; // DM-adjustable pool size (copied from template)
  legendaryActionsRemaining?: number; // Runtime counter; resets on turn start
  activeDamageEffects?: ActiveDamageEffect[];
  concentratingOn?: string;
  pendingConSaveDC?: number;
  initiativeAdvantage?: boolean;
  initiativeFlatBonus?: number;
  // Death saving throws (player-only; absent = active/conscious)
  deathSaves?: DeathSaveTally;
  lifeState?: LifeState;
}

export interface HpHistoryEntry {
  hp: number;
  tempHp: number;
  type: 'damage' | 'healing' | 'tempHp';
  amount: number;
  timestamp: number;
}

export interface CombatState {
  _id?: string;
  id: string;
  userId: string;
  campaignId?: string;
  encounterId?: string;
  encounterDescription?: string;
  combatants: CombatantState[];
  currentRound: number;
  currentTurnIndex: number;
  isActive: boolean;
  completedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface CampaignChapter {
  id: string;
  title: string;
  order: number;
  description?: string;
  levelRange?: string;
  location?: string;
}

export const CHAPTER_SECTION_KINDS = ['read-aloud', 'dm-notes', 'handout'] as const;
export type ChapterSectionKind = (typeof CHAPTER_SECTION_KINDS)[number];

export interface ChapterSection {
  id: string;
  kind: ChapterSectionKind;
  title?: string;
  text: string;
  imageUrl?: string;
}

export interface TemplateChapter extends CampaignChapter {
  sections?: ChapterSection[];
}

export interface CampaignGuideChapter {
  chapterId: string;
  sections: ChapterSection[];
}

export interface CampaignGuide {
  _id?: string;
  id: string;
  campaignId: string;
  chapters: CampaignGuideChapter[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CampaignTemplate {
  _id?: string;
  id: string;
  userId: string;
  isGlobal: boolean;
  name: string;
  moduleName: string;
  description?: string;
  chapters: TemplateChapter[];
  encounters?: EncounterTemplate[];
  createdAt: Date;
  updatedAt: Date;
}

export const CAMPAIGN_STATUSES = ['planning', 'active', 'on-hold', 'completed'] as const;
export type CampaignStatus = (typeof CAMPAIGN_STATUSES)[number];

export interface Campaign {
  _id?: string;
  id: string;
  userId: string;
  name: string;
  moduleName: string;
  chapters: CampaignChapter[];
  currentChapterId?: string;
  templateId?: string;
  encounterIds?: string[];
  partyIds: string[];
  status: CampaignStatus;
  notes: string;
  createdAt: Date;
  updatedAt: Date;
  activeSessionId?: string | null;
}

export interface PartyMember {
  characterId: string;
  addedAt: Date;
  leftAt?: Date;
}

export interface Party {
  _id?: string;
  id: string;
  userId: string;
  name: string;
  description?: string;
  members: PartyMember[];
  /** @deprecated Use Campaign.partyIds instead */
  campaignId?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CampaignContext {
  campaign: Campaign;
  chapter: CampaignChapter | null;
  parties: Party[];
  allMembers: PartyMember[];
  characters: Character[];
  recentSessions?: SessionLog[];
}

export interface BuiltPrompt {
  systemPrompt: string;
  userMessage: string;
  fullText: string;
}

export interface SessionEvent {
  type: 'npc_joined' | 'npc_left' | 'combat_completed' | 'custom';
  description: string;
  characterId?: string;
  characterName?: string;
  timestamp?: Date;
  encounterId?: string;
  encounterDescription?: string;
  rounds?: number;
  completedAt?: Date;
  campaignId?: string;
}

export interface SessionLog {
  _id?: string;
  id: string;
  userId: string;
  campaignId: string;
  sessionNumber: number;
  title?: string;
  datePlayed: Date;
  summary?: string;
  events: SessionEvent[];
  milestone: boolean;
  newLevel?: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface SavedContent {
  _id?: string;
  id: string;
  userId: string;
  campaignId: string;
  type: 'npc' | 'location' | 'shop' | 'magic-item' | 'room';
  title: string;
  systemPrompt: string;
  userMessage: string;
  prompt: string;
  result?: string;
  notes?: string;
  chapter?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type SessionLogInput = {
  campaignId: string;
  datePlayed: Date | string;
  sessionNumber?: number;
  title?: string;
  summary?: string;
  events?: SessionEvent[];
  milestone?: boolean;
  newLevel?: number;
};

export interface SessionData {
  encounters: Encounter[];
  characters: Character[];
  parties: Party[];
  campaigns: Campaign[];
  combatState?: CombatState;
  sessionLogs?: SessionLog[];
}

// D&D 5e Spell Schools
export type DnDSpellSchool =
  | "Abjuration"
  | "Conjuration"
  | "Divination"
  | "Enchantment"
  | "Evocation"
  | "Illusion"
  | "Necromancy"
  | "Transmutation";

export const VALID_SPELL_SCHOOLS: DnDSpellSchool[] = [
  "Abjuration",
  "Conjuration",
  "Divination",
  "Enchantment",
  "Evocation",
  "Illusion",
  "Necromancy",
  "Transmutation",
];

export function isValidSpellSchool(school: unknown): school is DnDSpellSchool {
  return typeof school === "string" && VALID_SPELL_SCHOOLS.includes(school as DnDSpellSchool);
}

export interface SpellComponents {
  verbal: boolean;
  somatic: boolean;
  material: boolean;
}

export interface SpellTemplate {
  _id?: string;
  id: string;
  userId: string;
  isGlobal?: boolean;
  source?: string;
  name: string;
  level: number;
  concentration: boolean;
  school: DnDSpellSchool;
  description: string;
  castingTime: string;
  range: string;
  duration: string;
  components: SpellComponents;
  higherLevel?: string | null;
  damageType?: string | null;
  saveDc?: number | null;
  saveType?: string | null;
  attackRoll?: boolean | null;
  createdAt: Date;
  updatedAt: Date;
}

export const MEMBER_ROLES = ["dm", "player"] as const;
export type MemberRole = (typeof MEMBER_ROLES)[number];
export type MemberStatus = "active" | "invited" | "declined" | "removed";

export interface MemberHistoryEntry {
  action: MemberStatus;
  by: string;
  at: Date;
}

export interface CampaignMember {
  _id?: string;
  id: string;
  campaignId: string;
  userId: string;
  role: MemberRole;
  status: MemberStatus;
  history: MemberHistoryEntry[];
}

export interface CampaignCharacterShare {
  _id?: string;
  id: string;
  campaignId: string;
  characterId: string;
  userId: string;
  sharedAt: Date;
}

export interface SharedCharacterEntry {
  share: CampaignCharacterShare;
  character: Character;
}


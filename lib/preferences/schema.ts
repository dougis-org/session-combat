// Typed, versioned user-preference schema. Shared by the client provider
// (lib/preferences/usePreferences.tsx), the API route (app/api/me/preferences),
// and the server storage helpers (lib/storage/userPreferencesRepo.ts).
//
// Only values that differ from DEFAULT_PREFERENCES are ever persisted (sparse
// deltas). resolvePreferences() always merges a stored delta onto the current
// defaults, so an older or partially-corrupt stored document degrades to
// defaults per-key instead of throwing.

export const PREFERENCES_SCHEMA_VERSION = 1;

/** Minimum dock height in px. Mirrored by lib/components/CampaignChat/useDockState.ts. */
export const DOCK_MIN_HEIGHT = 150;
/** Upper bound on a persisted dock height — guards against document bloat / absurd values. */
export const DOCK_MAX_HEIGHT = 10000;

/** Persisted chat-dock size. Carries the screen dimensions it was captured at so the
 *  consumer can ignore it when the viewport has changed materially. */
export interface DockSize {
  height: number;
  screenWidth: number;
  screenHeight: number;
}

/** Custom dice colorset, matching the engine's `theme_customColorset` shape. */
export interface DiceColor {
  foreground: string;
  background: string;
}

/**
 * Backing tuple for `PreferenceValues.dice.surface` — the engine's `theme_surface` table
 * (`j_` in the vendored bundle, `node_modules/@drdreo/dice-box-threejs/dist/dice-box-threejs.es.js`).
 * The package's shipped `.d.ts` claims `'green-felt' | 'wood-table' | 'wood-tray' | 'metal'`,
 * but those last three are not valid keys (an unguarded `j_[theme_surface]` lookup throws for
 * them) — this tuple is the real key set, verified against the bundle, not the `.d.ts`.
 */
export const DICE_SURFACE_VALUES = [
  'default',
  'blue-felt',
  'red-felt',
  'green-felt',
  'taverntable',
  'mahogany',
  'stainless',
  'cyberpunk',
  'cagetown',
] as const;
export type DiceSurface = (typeof DICE_SURFACE_VALUES)[number];

/** Backing tuple for `PreferenceValues.dice.material` — matches the engine's `theme_material`
 *  (verified against `MATERIAL_PRESET_KEYS` in the vendored bundle). `'none'` is the engine's
 *  own literal value for "no material" (its display label is "Plastic") — distinct from this
 *  preference being `null`, which means "unset, use the engine's default material" instead. */
export const DICE_MATERIAL_VALUES = ['glass', 'none', 'metal', 'wood'] as const;
export type DiceMaterial = (typeof DICE_MATERIAL_VALUES)[number];

export interface PreferenceValues {
  dice: {
    /** Auto-submit a roll to session chat when a session is present. */
    sendToChat: boolean;
    /** Tri-state: `true|false` once chosen, `null` = follow `prefers-reduced-motion`. */
    disableAnimation: boolean | null;
    /** Custom dice colorset (`theme_customColorset`), or `null` for the engine default. */
    color: DiceColor | null;
    /** Tray/table surface (`theme_surface`), or `null` for the engine default. */
    surface: DiceSurface | null;
    /** Die material (`theme_material`), or `null` for the engine default. */
    material: DiceMaterial | null;
  };
  chat: {
    pinned: boolean;
    /** Custom dock height, or `null` for the default. */
    size: DockSize | null;
  };
  combat: {
    /** Scroll the newly-active combatant's card into view after "Current Turn (done)". */
    autoScrollToNextCombatant: boolean;
  };
  help: {
    /** Show inline help hints (HelpTip, "How this works" triggers). */
    showInlineHints: boolean;
    /** Ids of dismissed inline tips, oldest first; bounded by `HELP_DISMISSED_TIPS_MAX`. */
    dismissedTips: string[];
  };
}

/** Maximum number of remembered dismissed tip ids. */
export const HELP_DISMISSED_TIPS_MAX = 50;
/** A dismissed tip id: 1-80 chars, alphanumeric first, then `[A-Za-z0-9:_./#-]`. */
export const HELP_TIP_ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9:_./#-]{0,79}$/;

export const DEFAULT_PREFERENCES: PreferenceValues = Object.freeze({
  dice: Object.freeze({
    sendToChat: false,
    disableAnimation: null,
    color: null,
    surface: null,
    material: null,
  }),
  chat: Object.freeze({ pinned: false, size: null }),
  combat: Object.freeze({ autoScrollToNextCombatant: true }),
  help: Object.freeze({
    showInlineHints: true,
    dismissedTips: Object.freeze([] as string[]),
  }),
}) as PreferenceValues;

/** Short/long hex color, e.g. `#f00` or `#ff0000`. Single source of truth for the pattern —
 *  exported so `/profile`'s per-field UI validation stays in sync with schema validation. */
export const HEX_COLOR = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

const isPlainObject = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);

const isFiniteNumber = (v: unknown): v is number =>
  typeof v === "number" && Number.isFinite(v);

/** Accepts only `null` or a plain object with exactly `foreground`/`background`, both
 *  matching `HEX_COLOR` — no partial repair, and no extra keys. Rejecting extra keys matters
 *  beyond input hygiene: `useDiceAnimation.ts` spreads this object verbatim into the engine's
 *  `theme_customColorset` construction option, so an unvalidated extra key would reach the
 *  rendering engine unfiltered. */
const isValidDiceColor = (v: unknown): v is DiceColor | null => {
  if (v === null) return true;
  if (!isPlainObject(v)) return false;
  const keys = Object.keys(v);
  if (keys.length !== 2 || !keys.includes("foreground") || !keys.includes("background")) {
    return false;
  }
  return (
    typeof v.foreground === "string" &&
    HEX_COLOR.test(v.foreground) &&
    typeof v.background === "string" &&
    HEX_COLOR.test(v.background)
  );
};

/** Builds a `null | <closed-set member>` validator from a backing tuple. The cast to
 *  `readonly string[]` is required only because `Array.prototype.includes` isn't
 *  contravariant-friendly with a generic `T` — it does not weaken the runtime check. */
const isValidEnumOrNull = <T extends string>(values: readonly T[]) =>
  (v: unknown): v is T | null =>
    v === null || (typeof v === "string" && (values as readonly string[]).includes(v));

const isValidDiceSurface = isValidEnumOrNull(DICE_SURFACE_VALUES);

const isValidDiceMaterial = isValidEnumOrNull(DICE_MATERIAL_VALUES);

const isValidDockSize = (v: unknown): v is DockSize => {
  if (!isPlainObject(v)) return false;
  const keys = Object.keys(v);
  if (
    keys.length !== 3 ||
    !keys.includes("height") ||
    !keys.includes("screenWidth") ||
    !keys.includes("screenHeight")
  ) {
    return false;
  }
  return (
    isFiniteNumber(v.height) &&
    v.height >= DOCK_MIN_HEIGHT &&
    v.height <= DOCK_MAX_HEIGHT &&
    isFiniteNumber(v.screenWidth) &&
    v.screenWidth > 0 &&
    isFiniteNumber(v.screenHeight) &&
    v.screenHeight > 0
  );
};

const isValidDockSizeOrNull = (v: unknown): v is DockSize | null =>
  v === null || isValidDockSize(v);

/** At most `HELP_DISMISSED_TIPS_MAX` unique strings, each matching `HELP_TIP_ID_PATTERN`. */
export const isValidDismissedTips = (v: unknown): v is string[] =>
  Array.isArray(v) &&
  v.length <= HELP_DISMISSED_TIPS_MAX &&
  v.every((id) => typeof id === "string" && HELP_TIP_ID_PATTERN.test(id)) &&
  new Set(v).size === v.length;

/** Per-key validators used by both resolve (repair) and patch validation (reject). */
const KEY_VALIDATORS = {
  "dice.sendToChat": (v: unknown): v is boolean => typeof v === "boolean",
  "dice.disableAnimation": (v: unknown): v is boolean | null =>
    v === null || typeof v === "boolean",
  "dice.color": isValidDiceColor,
  "dice.surface": isValidDiceSurface,
  "dice.material": isValidDiceMaterial,
  "chat.pinned": (v: unknown): v is boolean => typeof v === "boolean",
  "chat.size": isValidDockSizeOrNull,
  "combat.autoScrollToNextCombatant": (v: unknown): v is boolean => typeof v === "boolean",
  "help.showInlineHints": (v: unknown): v is boolean => typeof v === "boolean",
  "help.dismissedTips": isValidDismissedTips,
} as const;

type KnownPath = keyof typeof KEY_VALIDATORS;

const KNOWN_PATHS = Object.keys(KEY_VALIDATORS) as KnownPath[];

/**
 * Validate a single preference value against its path's schema. Used by the client
 * provider before writing an individual `setPreference` value to state / the mirror,
 * so an unknown path or a wrongly-typed value is never persisted locally.
 */
export function isValidPreferenceValue(path: string, value: unknown): boolean {
  const validator = (KEY_VALIDATORS as Record<string, (v: unknown) => boolean>)[path];
  return validator ? validator(value) : false;
}

const cloneDefaults = (): PreferenceValues => ({
  dice: { ...DEFAULT_PREFERENCES.dice },
  chat: { ...DEFAULT_PREFERENCES.chat },
  combat: { ...DEFAULT_PREFERENCES.combat },
  help: {
    ...DEFAULT_PREFERENCES.help,
    dismissedTips: [...DEFAULT_PREFERENCES.help.dismissedTips],
  },
});

const getPath = (obj: unknown, path: KnownPath): unknown => {
  if (!isPlainObject(obj)) return undefined;
  const [domain, key] = path.split(".") as [keyof PreferenceValues, string];
  const sub = obj[domain];
  return isPlainObject(sub) ? sub[key] : undefined;
};

const setPath = (target: PreferenceValues, path: KnownPath, value: unknown): void => {
  const [domain, key] = path.split(".") as [keyof PreferenceValues, string];
  (target[domain] as Record<string, unknown>)[key] = value;
};

/**
 * Merge a stored (possibly stale / partially corrupt) `values` delta onto the current
 * defaults. Unknown keys are dropped; wrongly-typed known keys fall back to their
 * default. Never throws.
 */
export function resolvePreferences(
  stored: unknown,
): PreferenceValues {
  const resolved = cloneDefaults();
  for (const path of KNOWN_PATHS) {
    const candidate = getPath(stored, path);
    if (candidate === undefined) continue;
    if (KEY_VALIDATORS[path](candidate)) {
      setPath(resolved, path, candidate);
    }
  }
  return resolved;
}

/**
 * Extract only the known, individually-valid keys from a stored/candidate object as a
 * sparse delta (no defaults filled in). Used to tell "the server has a stored value for
 * this key" apart from "this key is just the default".
 */
export function sparseKnownValues(source: unknown): DeepPartial<PreferenceValues> {
  const out: DeepPartial<PreferenceValues> = {};
  for (const path of KNOWN_PATHS) {
    const candidate = getPath(source, path);
    if (candidate === undefined || !KEY_VALIDATORS[path](candidate)) continue;
    const [domain, key] = path.split(".") as [keyof PreferenceValues, string];
    if (out[domain] === undefined) out[domain] = {} as Record<string, unknown>;
    (out[domain] as Record<string, unknown>)[key] = candidate;
  }
  return out;
}

/** Dotted known paths, e.g. "dice.sendToChat". */
export const PREFERENCE_PATHS = KNOWN_PATHS as readonly string[];

export type PreferencePatchResult =
  | { ok: true; values: DeepPartial<PreferenceValues> }
  | { ok: false; error: string };

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

/**
 * Validate a `PATCH /api/me/preferences` body before any write. Rejects non-object
 * bodies (array / null / primitive) up front, rejects wrongly-typed or out-of-range
 * known values, and strips unknown keys. Returns the sparse, validated delta.
 */
export function validatePreferencePatch(body: unknown): PreferencePatchResult {
  if (!isPlainObject(body)) {
    return { ok: false, error: "Preference patch must be a JSON object" };
  }

  const values: DeepPartial<PreferenceValues> = {};
  let touched = false;

  for (const path of KNOWN_PATHS) {
    const candidate = getPath(body, path);
    if (candidate === undefined) continue;
    if (!KEY_VALIDATORS[path](candidate)) {
      return { ok: false, error: `Invalid value for preference "${path}"` };
    }
    const [domain, key] = path.split(".") as [keyof PreferenceValues, string];
    if (values[domain] === undefined) values[domain] = {} as Record<string, unknown>;
    (values[domain] as Record<string, unknown>)[key] = candidate;
    touched = true;
  }

  if (!touched) {
    return { ok: false, error: "Preference patch contains no known keys" };
  }

  return { ok: true, values };
}

/**
 * Split a (sparse) values delta into Mongo `$set` / `$unset` operand maps, keyed by
 * dotted `preferences.values.<path>`. A value equal to that key's schema default is
 * routed to `$unset` so only genuine non-default deltas are persisted.
 */
export function partitionPreferenceDelta(values: DeepPartial<PreferenceValues>): {
  set: Record<string, unknown>;
  unset: Record<string, "">;
} {
  const set: Record<string, unknown> = {};
  const unset: Record<string, ""> = {};
  for (const path of KNOWN_PATHS) {
    const candidate = getPath(values, path);
    if (candidate === undefined) continue;
    const field = `preferences.values.${path}`;
    if (JSON.stringify(candidate) === JSON.stringify(getPath(DEFAULT_PREFERENCES, path))) {
      unset[field] = "";
    } else {
      set[field] = candidate;
    }
  }
  return { set, unset };
}

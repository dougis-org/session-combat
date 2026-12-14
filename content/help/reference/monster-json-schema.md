---
slug: reference/monster-json-schema
title: Monster JSON Schema
summary: Quick reference for the monster import file format, limits, fields and duplicate handling.
roles: [dm, admin]
kind: quick-ref
order: 2
keywords: [monster, json, import, upload, schema, legendary, lair, damage types, duplicates, 5 mb]
routes: ["/monsters", "/monsters/import"]
related:
  - dm/combat-conditions-deathsaves-lair
  - dm/combat-hp-damage-and-concentration
  - shared/help-system-overview
anchors:
  schema:
    title: Import schema
    tip: Upload a JSON array of monsters, or an object with a monsters array. The file can be up to 5 MB and hold 1 to 1,000 monsters. Name, size, type, ac, maxHp, speed, abilityScores and challengeRating are required.
  legendary-and-lair:
    title: Legendary and lair fields
    tip: Add legendaryActions and lairActions as lists of abilities, each with a name and description. Set legendaryActionCount to a number for the pool size. Use cost on legendary actions and usesRemaining on limited lair actions.
---

## Schema

The importer accepts a JSON file in either of two shapes: a bare array `[...]` of monsters, or an object `{ "monsters": [...] }` that holds the array.

```json
[
  {
    "name": "Goblin",
    "size": "small",
    "type": "humanoid",
    "ac": 15,
    "maxHp": 7,
    "speed": "30 ft.",
    "abilityScores": {
      "strength": 8, "dexterity": 14, "constitution": 10,
      "intelligence": 10, "wisdom": 8, "charisma": 8
    },
    "challengeRating": 0.25
  }
]
```

```json
{
  "monsters": [
    {
      "name": "Goblin",
      "size": "small",
      "type": "humanoid",
      "ac": 15,
      "maxHp": 7,
      "speed": "30 ft.",
      "abilityScores": {
        "strength": 8, "dexterity": 14, "constitution": 10,
        "intelligence": 10, "wisdom": 8, "charisma": 8
      },
      "challengeRating": 0.25
    }
  ]
}
```

Each example is a minimal valid monster with only the required fields. The import window offers a downloadable example with every field filled in.

### Limits

| Limit | Value |
| ----- | ----- |
| File size | 5 MB |
| Monsters per file | 1 to 1,000 |
| Name | 1 to 200 characters |
| Ability scores | Whole numbers 1 to 30 |
| Armor class (`ac`) | Whole number 0 to 30 |
| Entries in any one list or object inside a monster, such as `actions` or `skills` | 500 each |
| `type`, `speed`, `alignment`, `acNote`, `source` | 200 characters each |
| Text in a list, such as a language or condition | 120 characters each |
| Ability `name` | 200 characters |
| Ability `damageDescription`, `saveType`, `recharge` | 100 characters each |

The whole file is checked before anything is saved. If one monster is invalid, nothing is imported and the errors name the failing field, such as `monsters[2].ac`. Unknown keys are ignored.

### Required fields

| Field | Type | Notes |
| ----- | ---- | ----- |
| `name` | string | Monster name |
| `size` | string | One of tiny, small, medium, large, huge, gargantuan |
| `type` | string | For example beast, humanoid or dragon |
| `ac` | integer | 0 to 30 |
| `maxHp` | integer | 1 or more |
| `speed` | string | For example `30 ft., fly 60 ft.` |
| `abilityScores` | object | strength, dexterity, constitution, intelligence, wisdom and charisma, all required |
| `challengeRating` | number | 0 or more |

### Optional fields

| Field | Type | Notes |
| ----- | ---- | ----- |
| `hp` | integer | Defaults to `maxHp`. It cannot be higher than `maxHp` |
| `alignment` | string | An unrecognized value is dropped |
| `acNote` | string | For example `natural armor` |
| `savingThrows` | object | Ability name to bonus, such as `{ "wisdom": 3 }` |
| `skills` | object | Skill name to bonus, such as `{ "stealth": 4 }` |
| `damageResistances` | string list | Damage types |
| `damageImmunities` | string list | Damage types |
| `damageVulnerabilities` | string list | Damage types |
| `conditionImmunities` | string list | Condition names, such as `["frightened", "poisoned"]` |
| `senses` | object | Sense name to text, such as `{ "darkvision": "60 ft." }` |
| `languages` | string list | For example `["Common"]` |
| `description` | string | Notes or lore, up to 5,000 characters |
| `source` | string | Sourcebook name. Used for duplicate checks |
| `traits`, `actions`, `bonusActions`, `reactions` | ability list | See the ability fields below |

### Damage types

The three damage lists keep only these 13 types. Names are trimmed and lowercased, and anything else is dropped without an error:

`acid`, `bludgeoning`, `cold`, `fire`, `force`, `lightning`, `necrotic`, `piercing`, `poison`, `psychic`, `radiant`, `slashing`, `thunder`

### Duplicates

Two monsters are duplicates when their name and source both match (the key is `name|source`). A missing `source` counts as empty.

- Inside one file, the first copy is kept and later copies are skipped.
- A monster that already exists in the target library is skipped.
- The result lists every skipped name, so you can see what was left out.

If saving fails part way, the whole batch is rolled back and the import is reported as reverted. A monster is never left half imported.

Importing to the Global library is limited to administrators.

## Legendary and Lair

Legendary actions and lair actions use the same ability shape as actions and traits.

| Ability field | Type | Notes |
| ------------- | ---- | ----- |
| `name` | string | Required |
| `description` | string | Required, up to 2,000 characters |
| `attackBonus` | number | Optional |
| `damageDescription` | string | Optional, for example `2d6 + 3 piercing` |
| `saveDC` | number | Optional |
| `saveType` | string | Optional, for example `dexterity` |
| `recharge` | string | Optional, for example `5-6` |
| `cost` | number | Legendary actions only. How many actions it spends. Defaults to 1, and values below 1 count as 1 |
| `usesRemaining` | number | Charges for a limited action. Leave it out for unlimited use |

Related monster fields:

- `legendaryActions` is the list of legendary abilities.
- `legendaryActionCount` is the size of the pool, a whole number of 0 or more. A pool of 3 is typical.
- `lairActions` is the list of lair abilities. A lair slot copies them from a monster in the fight.

A trimmed example:

```json
{
  "name": "Young Dragon",
  "size": "large",
  "type": "dragon",
  "ac": 18,
  "maxHp": 178,
  "speed": "40 ft., fly 80 ft.",
  "abilityScores": {
    "strength": 23, "dexterity": 10, "constitution": 21,
    "intelligence": 14, "wisdom": 11, "charisma": 19
  },
  "challengeRating": 10,
  "legendaryActionCount": 3,
  "legendaryActions": [
    { "name": "Tail Attack", "description": "The dragon makes a tail attack.", "cost": 1 },
    { "name": "Wing Attack", "description": "The dragon beats its wings.", "cost": 2 }
  ],
  "lairActions": [
    { "name": "Tremor", "description": "The ground shakes.", "usesRemaining": 1 }
  ]
}
```

See [Conditions, death saves and lair](/help/dm/combat-conditions-deathsaves-lair#lair-and-legendary) for how these run in combat.

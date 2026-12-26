# dndBeyond-skills-senses-extraction Specification

## Purpose

Provide dedicated normalization functions for D&D Beyond saving throws, skills, and senses in `lib/import/dndBeyond-skills-senses.ts`.

## Requirements

### Requirement: `dndBeyond-skills-senses` module

The system SHALL provide `normalizeSavingThrows`, `normalizeSkills`, and `normalizeSenses` as named exports from `lib/import/dndBeyond-skills-senses.ts`.

#### Scenario: Saving throws include proficiency and flat bonuses

- **Given** ability scores, a list of DnD Beyond modifier objects (including proficiency modifiers with subtypes ending in `-saving-throws` and optional flat bonus modifiers), and a proficiency bonus
- **When** `normalizeSavingThrows(abilityScores, modifiers, proficiencyBonus)` is called
- **Then** the result is a `Partial<Record<keyof AbilityScores, number>>` where each ability's value equals its ability modifier plus the proficiency bonus (if proficient in that saving throw) plus any applicable flat bonus

#### Scenario: Saving throws without proficiency return base ability modifier

- **Given** ability scores and modifiers with no proficiency entries for saving throws
- **When** `normalizeSavingThrows(abilityScores, modifiers, proficiencyBonus)` is called
- **Then** each saving throw value equals the raw ability modifier with no proficiency bonus added

#### Scenario: Skills apply expertise multiplier

- **Given** ability scores, modifiers including an `expertise` modifier for a skill, and a proficiency bonus
- **When** `normalizeSkills(abilityScores, modifiers, proficiencyBonus)` is called
- **Then** the expertise skill's value equals the ability modifier plus `proficiencyBonus × 2`

#### Scenario: Skills apply proficiency multiplier

- **Given** ability scores, modifiers including a `proficiency` modifier for a skill, and a proficiency bonus
- **When** `normalizeSkills(abilityScores, modifiers, proficiencyBonus)` is called
- **Then** the proficient skill's value equals the ability modifier plus `proficiencyBonus × 1`

#### Scenario: Skills without proficiency return base ability modifier

- **Given** ability scores and modifiers with no proficiency or expertise for a skill
- **When** `normalizeSkills(abilityScores, modifiers, proficiencyBonus)` is called
- **Then** the skill's value equals the base ability modifier only

#### Scenario: Skills include all 18 canonical D&D 5e skills

- **Given** any valid input
- **When** `normalizeSkills(abilityScores, modifiers, proficiencyBonus)` is called
- **Then** the result contains exactly the 18 skills defined in `SKILL_ABILITY_MAP`

#### Scenario: Senses include set-base modifier ranges

- **Given** a character data object and modifiers including `type === "set-base"` entries for sense subtypes (e.g., `darkvision`) with numeric values
- **When** `normalizeSenses(data, modifiers, skills, abilityScores)` is called
- **Then** the result contains those sense keys mapped to `"X ft."` strings

#### Scenario: Senses include walk speed from race data

- **Given** character data where `data.race.weightSpeeds.normal.walk` is a positive number
- **When** `normalizeSenses(data, modifiers, skills, abilityScores)` is called
- **Then** the result contains `speed: "X ft."` reflecting the racial walk speed

#### Scenario: Senses include passive skill scores

- **Given** a skills record and ability scores
- **When** `normalizeSenses(data, modifiers, skills, abilityScores)` is called
- **Then** the result contains `"passive perception"`, `"passive investigation"`, and `"passive insight"` as string values equal to `10 + skill_score` (falling back to `10 + ability_modifier` if the skill is absent)

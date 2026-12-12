import type { HelpTopicId } from '@/lib/help/topics';
import type { HelpTipProps } from './HelpTip';

/** Compile-time checks `topicId`/`anchor` against the generated help registry. */
export function defineTip<T extends HelpTopicId>(props: HelpTipProps<T> & { tipId: string }) {
  return props;
}

/** Every DM inline tip placement: one stable `tipId` and article deep link each. */
export const DM_HELP_TIPS = {
  combatQuickEntry: defineTip({
    topicId: 'dm/combat-setup-and-initiative',
    anchor: 'quick-entry-merge',
    tipId: 'dm.combat.quick-entry',
  }),
  combatEncounterScope: defineTip({
    topicId: 'dm/combat-setup-and-initiative',
    anchor: 'standalone-vs-campaign',
    tipId: 'dm.combat.encounter-scope',
  }),
  combatHpControls: defineTip({
    topicId: 'dm/combat-hp-damage-and-concentration',
    anchor: 'hp-shortcuts',
    tipId: 'dm.combat.hp-controls',
  }),
  combatDamageEffects: defineTip({
    topicId: 'dm/combat-hp-damage-and-concentration',
    anchor: 'damage-effects',
    tipId: 'dm.combat.damage-effects',
  }),
  combatDetailConcentration: defineTip({
    topicId: 'dm/combat-hp-damage-and-concentration',
    anchor: 'concentration',
    tipId: 'dm.combat.detail-concentration',
  }),
  combatConcentrationPanel: defineTip({
    topicId: 'dm/combat-hp-damage-and-concentration',
    anchor: 'concentration',
    tipId: 'dm.combat.concentration-panel',
  }),
  combatConditions: defineTip({
    topicId: 'dm/combat-conditions-deathsaves-lair',
    anchor: 'condition-expiry',
    tipId: 'dm.combat.conditions',
  }),
  combatDeathSaves: defineTip({
    topicId: 'dm/combat-conditions-deathsaves-lair',
    anchor: 'death-saves',
    tipId: 'dm.combat.death-saves',
  }),
  combatLairActions: defineTip({
    topicId: 'dm/combat-conditions-deathsaves-lair',
    anchor: 'lair-and-legendary',
    tipId: 'dm.combat.lair-actions',
  }),
  combatLegendaryActions: defineTip({
    topicId: 'dm/combat-conditions-deathsaves-lair',
    anchor: 'lair-and-legendary',
    tipId: 'dm.combat.legendary-actions',
  }),
  // The article declares no anchor for these; the tip falls back to the article summary.
  campaignActiveChapter: defineTip({
    topicId: 'dm/campaigns-and-parties',
    tipId: 'dm.campaign.active-chapter',
  }),
  sessionForceEnd: defineTip({
    topicId: 'dm/running-live-sessions',
    anchor: 'force-end',
    tipId: 'dm.session.force-end',
  }),
  guidePushToPlayers: defineTip({
    topicId: 'dm/prompts-library-and-guide',
    anchor: 'chapter-guide',
    tipId: 'dm.guide.push-to-players',
  }),
  promptsWorkflow: defineTip({
    topicId: 'dm/prompts-library-and-guide',
    tipId: 'dm.prompts.workflow',
  }),
  monstersJsonLairLegendary: defineTip({
    topicId: 'reference/monster-json-schema',
    anchor: 'legendary-and-lair',
    tipId: 'dm.monsters.json-legendary-lair',
  }),
} as const;

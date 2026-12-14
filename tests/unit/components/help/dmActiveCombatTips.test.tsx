jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href, ...rest }: { children: React.ReactNode; href: string; [k: string]: unknown }) =>
    React.createElement('a', { href, ...rest }, children),
}))
jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn(), replace: jest.fn(), back: jest.fn() }),
  usePathname: () => '/',
  useSearchParams: () => new URLSearchParams(),
}))
jest.mock('@/lib/components/help/useHelpHints', () => ({
  useHelpHints: () => require('./dmTipTestUtils').hints,
}))

import React from 'react'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { CombatantState } from '@/lib/types'
import { CombatantCard } from '@/lib/components/CombatantCard'
import { CombatantDetailPanel } from '@/lib/components/CombatantDetailPanel'
import { DamageEffectsPanel } from '@/lib/components/combatant-card/DamageEffectsPanel'
import { ConditionFormModal } from '@/lib/components/combatant-card/ConditionFormModal'
import { DeathSaveTracker } from '@/lib/components/DeathSaveTracker'
import { LairActionsSlot } from '@/lib/components/LairActionsSlot'
import { LegendaryActionsPanel } from '@/lib/components/LegendaryActionsPanel'
import { DM_HELP_TIPS } from '@/lib/components/help/dmTips'
import { HELP_TIPS } from '@/lib/help/topics'
import {
  allTipTriggers,
  expectTipDeepLinks,
  getTipTrigger,
  hints,
  openHelp,
  queryTipTrigger,
  resetHelp,
  tipTriggerName,
  withHelp,
} from './dmTipTestUtils'

const BASE: CombatantState = {
  id: 'c1',
  name: 'Aria',
  type: 'player',
  initiative: 12,
  conditions: [],
  hp: 20,
  maxHp: 20,
  ac: 15,
  abilityScores: { strength: 10, dexterity: 10, constitution: 10, intelligence: 10, wisdom: 10, charisma: 10 },
  legendaryActions: [{ name: 'Claw', cost: 1, description: '' }],
  legendaryActionCount: 3,
  legendaryActionsRemaining: 2,
  lairActions: [{ name: 'Stalactite Fall', description: 'Rocks fall.', cost: 1, usesRemaining: 2 }],
}

const renderCard = () =>
  render(
    withHelp(
      <CombatantCard combatId="combat-1" combatant={BASE} isActive={false} onUpdate={jest.fn()} onRemove={jest.fn()} />,
    ),
  )

const renderEffects = () =>
  render(
    withHelp(
      <DamageEffectsPanel
        activeEffects={[]}
        statImmunities={[]}
        statResistances={[]}
        statVulnerabilities={[]}
        selectedDamageType=""
        onUpdate={jest.fn()}
      />,
    ),
  )

beforeEach(() => {
  resetHelp()
  localStorage.clear()
})

describe('Active combat inline tips', () => {
  it('T5: HP Controls tip opens and deep-links', async () => {
    renderCard()
    await expectTipDeepLinks(DM_HELP_TIPS.combatHpControls)
  })

  it('T5: expanded Damage Effects tip opens and deep-links', async () => {
    renderEffects()
    await userEvent.click(screen.getByRole('button', { name: '+ Add effect' }))
    await expectTipDeepLinks(DM_HELP_TIPS.combatDamageEffects)
  })

  it('T6: collapsed DamageEffectsPanel has no tip until expanded', async () => {
    renderEffects()
    expect(queryTipTrigger(DM_HELP_TIPS.combatDamageEffects)).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: '+ Add effect' }))
    expect(getTipTrigger(DM_HELP_TIPS.combatDamageEffects)).toBeInTheDocument()
  })

  it('T7: card header Concentration tip opens and deep-links', async () => {
    renderCard()
    await expectTipDeepLinks(DM_HELP_TIPS.combatDetailConcentration)
  })

  it('T7: Detail Panel Concentration tip opens and deep-links', async () => {
    render(
      withHelp(
        <CombatantDetailPanel
          combatant={BASE}
          detailPosition={{ top: 0, left: 0 }}
          onClose={jest.fn()}
          onUpdate={jest.fn()}
        />,
      ),
    )
    await expectTipDeepLinks(DM_HELP_TIPS.combatConcentrationPanel)
  })

  it('T8: Condition modal tip opens, stays interactive and keeps the modal open', async () => {
    global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => [] }) as never
    const onClose = jest.fn()
    render(withHelp(<ConditionFormModal combatantName="Aria" onSubmit={jest.fn()} onClose={onClose} />))
    await expectTipDeepLinks(DM_HELP_TIPS.combatConditions)
    const body = HELP_TIPS[DM_HELP_TIPS.combatConditions.topicId].anchors['condition-expiry'].tip
    // Escape closes the popover first; the modal stays open.
    await userEvent.click(getTipTrigger(DM_HELP_TIPS.combatConditions))
    expect(await screen.findByText(body)).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(screen.queryByText(body)).not.toBeInTheDocument())
    expect(onClose).not.toHaveBeenCalled()
    expect(screen.getByTestId('condition-name-input')).toBeInTheDocument()
    // Clicking inside the open popover does not close the modal.
    await userEvent.click(getTipTrigger(DM_HELP_TIPS.combatConditions))
    await userEvent.click(await screen.findByText(body))
    expect(onClose).not.toHaveBeenCalled()
  })

  it('T8: Death Saves tip opens and deep-links', async () => {
    render(withHelp(<DeathSaveTracker successes={0} failures={0} onToggle={jest.fn()} onRoll={jest.fn(() => 10)} />))
    await expectTipDeepLinks(DM_HELP_TIPS.combatDeathSaves)
  })

  it.each([true, false])('T8: Lair Actions tip opens and deep-links (active=%s)', async (isActive) => {
    render(withHelp(<LairActionsSlot combatant={BASE} onUpdate={jest.fn()} onNextTurn={jest.fn()} isActive={isActive} />))
    expect(screen.getAllByRole('button', { name: tipTriggerName(DM_HELP_TIPS.combatLairActions) })).toHaveLength(1)
    await expectTipDeepLinks(DM_HELP_TIPS.combatLairActions)
  })

  it('T8: Legendary Actions tip opens and deep-links', async () => {
    render(withHelp(<LegendaryActionsPanel combatant={BASE} onUpdate={jest.fn()} />))
    await expectTipDeepLinks(DM_HELP_TIPS.combatLegendaryActions)
  })

  it('T12: no tips when inline hints are off; controls remain', () => {
    hints.showInlineHints = false
    renderCard()
    expect(allTipTriggers()).toHaveLength(0)
    expect(screen.getByRole('button', { name: 'Damage' })).toBeEnabled()
    expect(screen.getByTestId('combatant-detail-toggle')).toBeInTheDocument()
  })

  it('T12: a dismissed tip is hidden individually', () => {
    hints.dismissedTips = [DM_HELP_TIPS.combatHpControls.tipId]
    renderCard()
    expect(queryTipTrigger(DM_HELP_TIPS.combatHpControls)).not.toBeInTheDocument()
    expect(getTipTrigger(DM_HELP_TIPS.combatDetailConcentration)).toBeInTheDocument()
  })

  it('T13: tips are non-modal and leave card sections intact', async () => {
    const { container } = renderCard()
    await userEvent.click(getTipTrigger(DM_HELP_TIPS.combatHpControls))
    expect(await screen.findByText(/Shift\+Enter to heal/)).toBeInTheDocument()
    for (const section of ['identity-stats', 'hp-controls', 'initiative']) {
      expect(container.querySelector(`[data-card-section="${section}"]`)).not.toBeNull()
    }
    expect(document.querySelector('[aria-modal="true"]')).toBeNull()
    expect(screen.getByRole('button', { name: 'Damage' })).toBeEnabled()
    expect(openHelp).not.toHaveBeenCalled()
  })

  describe('T12: every active-combat surface honors hints-off and dismissal', () => {
    const surfaces: Array<[string, keyof typeof DM_HELP_TIPS, () => void]> = [
      ['DetailPanel', 'combatConcentrationPanel', () => { render(withHelp(<CombatantDetailPanel combatant={BASE} detailPosition={{ top: 0, left: 0 }} onClose={jest.fn()} onUpdate={jest.fn()} />)) }],
      ['DeathSaves', 'combatDeathSaves', () => { render(withHelp(<DeathSaveTracker successes={0} failures={0} onToggle={jest.fn()} onRoll={jest.fn(() => 10)} />)) }],
      ['Lair', 'combatLairActions', () => { render(withHelp(<LairActionsSlot combatant={BASE} onUpdate={jest.fn()} onNextTurn={jest.fn()} isActive />)) }],
      ['Legendary', 'combatLegendaryActions', () => { render(withHelp(<LegendaryActionsPanel combatant={BASE} onUpdate={jest.fn()} />)) }],
      ['Condition', 'combatConditions', () => {
        global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => [] }) as never
        render(withHelp(<ConditionFormModal combatantName="Aria" onSubmit={jest.fn()} onClose={jest.fn()} />))
      }],
    ]

    it.each(surfaces)('%s: hidden when hints are off', (_n, key, mount) => {
      mount()
      expect(queryTipTrigger(DM_HELP_TIPS[key])).toBeInTheDocument()
      document.body.innerHTML = ''
      hints.showInlineHints = false
      mount()
      expect(allTipTriggers()).toHaveLength(0)
    })

    it.each(surfaces)('%s: hidden when dismissed', (_n, key, mount) => {
      hints.dismissedTips = [DM_HELP_TIPS[key].tipId]
      mount()
      expect(queryTipTrigger(DM_HELP_TIPS[key])).not.toBeInTheDocument()
    })

    it('DamageEffects: hidden when hints are off', async () => {
      hints.showInlineHints = false
      renderEffects()
      await userEvent.click(screen.getByRole('button', { name: '+ Add effect' }))
      expect(allTipTriggers()).toHaveLength(0)
    })
  })
})

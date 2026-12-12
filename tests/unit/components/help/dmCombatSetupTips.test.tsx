jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ children, href }: { children: React.ReactNode; href: string }) =>
    React.createElement('a', { href }, children),
}))
jest.mock('@/lib/components/ActiveCampaignBanner', () => ({
  ActiveCampaignBanner: () => null,
}))
jest.mock('@/lib/components/help/useHelpHints', () => ({
  useHelpHints: () => require('./dmTipTestUtils').hints,
}))

import React from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CombatSetupView } from '@/lib/components/CombatSetupView'
import { DM_HELP_TIPS } from '@/lib/components/help/dmTips'
import { makeUseCombat } from '@/tests/unit/fixtures/useCombat'
import {
  allTipTriggers,
  expectTipDeepLinks,
  getTipTrigger,
  hints,
  openHelp,
  resetHelp,
  withHelp,
} from './dmTipTestUtils'

function renderSetup() {
  return render(withHelp(<CombatSetupView combat={makeUseCombat()} user={null} />))
}

beforeEach(resetHelp)

describe('Combat Setup inline tips', () => {
  it('T4: Encounter Scope tip opens and deep-links', async () => {
    renderSetup()
    await expectTipDeepLinks(DM_HELP_TIPS.combatEncounterScope)
    expect(openHelp).toHaveBeenCalledTimes(1)
  })

  it('T4: Quick Entry tip opens and deep-links', async () => {
    renderSetup()
    await expectTipDeepLinks(DM_HELP_TIPS.combatQuickEntry)
  })

  it('T12: hidden when inline hints are off, controls remain', () => {
    hints.showInlineHints = false
    renderSetup()
    expect(allTipTriggers()).toHaveLength(0)
    expect(screen.getByText('Quick Entry')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /add party member/i })).toBeEnabled()
  })

  it('T12: a dismissed tip is hidden while the other remains', () => {
    hints.dismissedTips = [DM_HELP_TIPS.combatQuickEntry.tipId]
    renderSetup()
    expect(allTipTriggers()).toHaveLength(1)
    expect(getTipTrigger(DM_HELP_TIPS.combatEncounterScope)).toBeInTheDocument()
  })

  it('T14: opening a tip never fetches', async () => {
    const realFetch = global.fetch
    const fetchMock = jest.fn()
    global.fetch = fetchMock as unknown as typeof fetch
    try {
      renderSetup()
      await userEvent.click(getTipTrigger(DM_HELP_TIPS.combatQuickEntry))
      expect(fetchMock).not.toHaveBeenCalled()
    } finally {
      global.fetch = realFetch
    }
  })
})

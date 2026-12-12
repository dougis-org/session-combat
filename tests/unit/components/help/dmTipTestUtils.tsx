import React from 'react'
import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HelpContext, type HelpContextValue } from '@/lib/components/help/helpContext'
import { HELP_TIPS, type HelpTopicId } from '@/lib/help/topics'

export const openHelp = jest.fn()

/** Mutable stand-in for `useHelpHints`; wire it with `jest.mock` in each suite. */
export const hints: {
  ready: boolean
  showInlineHints: boolean
  dismissedTips: string[]
  isDismissed: (id: string) => boolean
  dismissTip: jest.Mock
  resetDismissed: jest.Mock
} = {
  ready: true,
  showInlineHints: true,
  dismissedTips: [],
  isDismissed: (id) => hints.dismissedTips.includes(id),
  dismissTip: jest.fn(),
  resetDismissed: jest.fn(),
}

export function resetHelp() {
  openHelp.mockReset()
  hints.ready = true
  hints.showInlineHints = true
  hints.dismissedTips = []
}

const value: HelpContextValue = {
  isOpen: false,
  slug: null,
  anchor: null,
  feedbackOpen: false,
  openHelp: (...args) => openHelp(...args),
  closeHelp: jest.fn(),
  openFeedback: jest.fn(),
  restoreFocus: jest.fn(),
}

export function withHelp(ui: React.ReactElement) {
  return <HelpContext.Provider value={value}>{ui}</HelpContext.Provider>
}

interface TipRef {
  topicId: HelpTopicId
  anchor?: string
  tipId?: string
}

function copyOf(tip: TipRef) {
  const copy = HELP_TIPS[tip.topicId] as {
    title: string
    summary: string
    anchors: Record<string, { title: string; tip: string }>
  }
  const entry = tip.anchor === undefined ? undefined : copy.anchors[tip.anchor]
  return { label: entry?.title ?? copy.title, body: entry?.tip ?? copy.summary }
}

export function tipTriggerName(tip: TipRef) {
  return `Help: ${copyOf(tip).label}`
}

export function queryTipTrigger(tip: TipRef) {
  return screen.queryByRole('button', { name: tipTriggerName(tip) })
}

export function getTipTrigger(tip: TipRef) {
  return screen.getByRole('button', { name: tipTriggerName(tip) })
}

export function allTipTriggers() {
  return screen.queryAllByRole('button', { name: /^Help: / })
}

/** Opens the tip, checks its frontmatter copy, and checks "Read more" deep-links. */
export async function expectTipDeepLinks(tip: TipRef) {
  const user = userEvent.setup()
  await user.click(getTipTrigger(tip))
  expect(await screen.findByText(copyOf(tip).body)).toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: 'Read more' }))
  expect(openHelp).toHaveBeenLastCalledWith(tip.topicId, tip.anchor)
}

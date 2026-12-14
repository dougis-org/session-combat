import React from 'react'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { HelpTip } from '@/lib/components/help/HelpTip'
import { HELP_TIPS } from '@/lib/help/topics'

const openHelp = jest.fn()
jest.mock('@/lib/components/help/helpContext', () => ({
  useHelp: () => ({ openHelp }),
  useOptionalHelp: () => ({ openHelp }),
}))

const hints: {
  ready: boolean
  showInlineHints: boolean
  dismissedTips: string[]
  isDismissed: jest.Mock
  dismissTip: jest.Mock
  resetDismissed: jest.Mock
} = {
  ready: true,
  showInlineHints: true,
  dismissedTips: [],
  isDismissed: jest.fn((id: string) => hints.dismissedTips.includes(id)),
  dismissTip: jest.fn(),
  resetDismissed: jest.fn(),
}
jest.mock('@/lib/components/help/useHelpHints', () => ({
  useHelpHints: () => hints,
}))

const TOPIC = 'shared/help-system-overview' as const
const tip = HELP_TIPS[TOPIC].anchors.searching.tip
const triggerName = `Help: ${HELP_TIPS[TOPIC].anchors.searching.title}`

beforeEach(() => {
  openHelp.mockReset()
  hints.ready = true
  hints.showInlineHints = true
  hints.dismissedTips = []
  hints.dismissTip.mockReset()
})

describe('HelpTip', () => {
  it('T10: shows the anchor tip from frontmatter', async () => {
    render(<HelpTip topicId={TOPIC} anchor="searching" />)
    await userEvent.click(screen.getByRole('button', { name: triggerName }))
    expect(await screen.findByText(tip)).toBeInTheDocument()
  })

  it('T10: falls back to the article summary without an anchor', async () => {
    render(<HelpTip topicId={TOPIC} />)
    await userEvent.click(
      screen.getByRole('button', { name: `Help: ${HELP_TIPS[TOPIC].title}` }),
    )
    expect(await screen.findByText(HELP_TIPS[TOPIC].summary)).toBeInTheDocument()
  })

  it('T17: opening the tip does not fetch', async () => {
    const fetchMock = jest.fn()
    const realFetch = global.fetch
    global.fetch = fetchMock as unknown as typeof fetch
    try {
      render(<HelpTip topicId={TOPIC} anchor="searching" />)
      await userEvent.click(screen.getByRole('button', { name: triggerName }))
      await screen.findByText(tip)
      expect(fetchMock).not.toHaveBeenCalled()
    } finally {
      global.fetch = realFetch
    }
  })

  it('T12: keyboard opens with Enter and closes with Escape, returning focus', async () => {
    const user = userEvent.setup()
    render(<HelpTip topicId={TOPIC} anchor="searching" />)
    await user.tab()
    const trigger = screen.getByRole('button', { name: triggerName })
    expect(trigger).toHaveFocus()
    await user.keyboard('{Enter}')
    expect(await screen.findByText(tip)).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.queryByText(tip)).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('opens with Space', async () => {
    const user = userEvent.setup()
    render(<HelpTip topicId={TOPIC} anchor="searching" />)
    await user.tab()
    await user.keyboard(' ')
    expect(await screen.findByText(tip)).toBeInTheDocument()
  })

  it('T13: Read more opens the drawer at the topic and anchor and closes the popover', async () => {
    render(<HelpTip topicId={TOPIC} anchor="searching" />)
    await userEvent.click(screen.getByRole('button', { name: triggerName }))
    const dialog = await screen.findByRole('dialog')
    await userEvent.click(within(dialog).getByRole('button', { name: 'Read more' }))
    expect(openHelp).toHaveBeenCalledTimes(1)
    expect(openHelp).toHaveBeenCalledWith(TOPIC, 'searching')
    expect(screen.queryByText(tip)).not.toBeInTheDocument()
  })

  it('T14: renders nothing when inline hints are off', () => {
    hints.showInlineHints = false
    render(<HelpTip topicId={TOPIC} anchor="searching" />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('T27: renders nothing until preferences are ready', () => {
    hints.ready = false
    const { rerender } = render(<HelpTip topicId={TOPIC} anchor="searching" />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
    hints.ready = true
    rerender(<HelpTip topicId={TOPIC} anchor="searching" />)
    expect(screen.getByRole('button', { name: triggerName })).toBeInTheDocument()
  })

  it('T25: a dismissed tipId is not rendered', () => {
    hints.dismissedTips = ['tip-a']
    render(<HelpTip topicId={TOPIC} anchor="searching" tipId="tip-a" />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('T26: Dismiss tip dismisses by id and closes the popover', async () => {
    render(<HelpTip topicId={TOPIC} anchor="searching" tipId="tip-a" />)
    await userEvent.click(screen.getByRole('button', { name: triggerName }))
    await userEvent.click(await screen.findByRole('button', { name: 'Dismiss tip' }))
    expect(hints.dismissTip).toHaveBeenCalledTimes(1)
    expect(hints.dismissTip).toHaveBeenCalledWith('tip-a')
    expect(screen.queryByText(tip)).not.toBeInTheDocument()
  })

  it('Dismiss tip keeps keyboard focus on a surviving control when the trigger unmounts', async () => {
    const user = userEvent.setup()
    function Host() {
      const [gone, setGone] = React.useState(false)
      hints.dismissTip.mockImplementation(() => setGone(true))
      return (
        <div>
          <button type="button">before</button>
          {!gone && <HelpTip topicId={TOPIC} anchor="searching" tipId="tip-a" />}
          <button type="button">after</button>
        </div>
      )
    }
    render(<Host />)
    await user.click(screen.getByRole('button', { name: triggerName }))
    await user.click(await screen.findByRole('button', { name: 'Dismiss tip' }))
    expect(screen.queryByRole('button', { name: triggerName })).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'after' })).toHaveFocus()
  })

  it('shows no Dismiss tip action without a tipId', async () => {
    render(<HelpTip topicId={TOPIC} anchor="searching" />)
    await userEvent.click(screen.getByRole('button', { name: triggerName }))
    await screen.findByText(tip)
    expect(screen.queryByRole('button', { name: 'Dismiss tip' })).not.toBeInTheDocument()
  })
})

// T11: compile-time only; checked by `npm run typecheck`, never executed.
export function typeChecks() {
  return [
    // @ts-expect-error unknown topic
    <HelpTip key="a" topicId="nope/missing" />,
    // @ts-expect-error unknown anchor for a known topic
    <HelpTip key="b" topicId="shared/help-system-overview" anchor="missing" />,
    <HelpTip key="c" topicId="shared/help-system-overview" anchor="searching" />,
  ]
}

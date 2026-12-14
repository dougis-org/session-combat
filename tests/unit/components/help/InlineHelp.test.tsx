import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { InlineHelpLink } from '@/lib/components/help/InlineHelpLink'
import { EmptyStateGuide } from '@/lib/components/help/EmptyStateGuide'

const openHelp = jest.fn()
jest.mock('@/lib/components/help/helpContext', () => ({
  useHelp: () => ({ openHelp }),
  useOptionalHelp: () => ({ openHelp }),
}))

const hints = { ready: true, showInlineHints: true }
jest.mock('@/lib/components/help/useHelpHints', () => ({
  useHelpHints: () => hints,
}))

const TOPIC = 'shared/help-system-overview' as const

beforeEach(() => {
  openHelp.mockReset()
  hints.ready = true
  hints.showInlineHints = true
})

describe('InlineHelpLink', () => {
  it('T18: activation opens the drawer at the topic', async () => {
    render(<InlineHelpLink topicId={TOPIC}>Learn more</InlineHelpLink>)
    await userEvent.click(screen.getByRole('button', { name: 'Learn more' }))
    expect(openHelp).toHaveBeenCalledTimes(1)
    expect(openHelp).toHaveBeenCalledWith(TOPIC, undefined)
  })

  it('passes the anchor and still renders when hints are off', async () => {
    hints.showInlineHints = false
    render(
      <InlineHelpLink topicId={TOPIC} anchor="searching">
        Searching
      </InlineHelpLink>,
    )
    await userEvent.click(screen.getByRole('button', { name: 'Searching' }))
    expect(openHelp).toHaveBeenCalledWith(TOPIC, 'searching')
  })
})

describe('EmptyStateGuide', () => {
  const guide = (
    <EmptyStateGuide
      title="No creatures yet"
      body="Add your first creature."
      cta={<button type="button">Add creature</button>}
      topicId={TOPIC}
      anchor="searching"
    />
  )

  it('T15: hints on shows the CTA and "How this works" opens the topic', async () => {
    render(guide)
    expect(screen.getByText('No creatures yet')).toBeInTheDocument()
    expect(screen.getByText('Add your first creature.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add creature' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'How this works' }))
    expect(openHelp).toHaveBeenCalledWith(TOPIC, 'searching')
  })

  it('T16: hints off keeps title, body and CTA but omits "How this works"', () => {
    hints.showInlineHints = false
    render(guide)
    expect(screen.getByText('No creatures yet')).toBeInTheDocument()
    expect(screen.getByText('Add your first creature.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add creature' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'How this works' })).not.toBeInTheDocument()
  })

  it('omits "How this works" until preferences are ready', () => {
    hints.ready = false
    render(guide)
    expect(screen.getByRole('button', { name: 'Add creature' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'How this works' })).not.toBeInTheDocument()
  })
})

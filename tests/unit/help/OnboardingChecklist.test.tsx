import React from 'react'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { OnboardingChecklist } from '@/lib/components/help/OnboardingChecklist'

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

const onAction = jest.fn()
const steps = [
  { id: 'a', label: 'Create a campaign', completed: true, href: '/campaigns' },
  { id: 'b', label: 'Link a party', completed: false, href: '/parties', actionLabel: 'Open parties' },
  { id: 'c', label: 'Do it inline', completed: false, onAction, actionLabel: 'Do it' },
]

async function expand() {
  await userEvent.click(screen.getByRole('button', { expanded: false }))
}

function renderChecklist(extra: Partial<React.ComponentProps<typeof OnboardingChecklist>> = {}) {
  return render(
    <OnboardingChecklist
      checklistId="onboarding:dm-first-session"
      title="DM First Session"
      steps={steps}
      {...extra}
    />,
  )
}

beforeEach(() => {
  openHelp.mockReset()
  onAction.mockReset()
  hints.ready = true
  hints.showInlineHints = true
  hints.dismissedTips = []
  hints.dismissTip.mockReset()
  hints.resetDismissed.mockReset()
})

describe('OnboardingChecklist', () => {
  it('is collapsed by default as a chiclet with a progress count', () => {
    renderChecklist({ subtitle: 'Get set up' })
    const toggle = screen.getByRole('button', { name: /DM First Session/ })
    expect(toggle).toHaveAttribute('aria-expanded', 'false')
    expect(toggle).toHaveTextContent('1/3')
    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
    expect(screen.queryByText('Get set up')).not.toBeInTheDocument()
  })

  it('toggles open and closed', async () => {
    renderChecklist()
    await expand()
    expect(screen.getAllByRole('listitem')).toHaveLength(3)
    await userEvent.click(screen.getByRole('button', { expanded: true }))
    expect(screen.queryAllByRole('listitem')).toHaveLength(0)
  })

  it('TC-01: renders an inline section card with steps, actions and Dismiss', async () => {
    renderChecklist({ subtitle: 'Get set up' })
    await expand()
    const card = screen.getByRole('region', { name: 'DM First Session' })
    expect(card.tagName).toBe('SECTION')
    expect(screen.getByText('Get set up')).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(card.querySelector('[aria-modal]')).toBeNull()
    const items = within(card).getAllByRole('listitem')
    expect(items).toHaveLength(3)
    expect(within(items[0]).getByText('Complete')).toBeInTheDocument()
    expect(within(items[1]).getByText('To do')).toBeInTheDocument()
    expect(within(items[0]).getByRole('link', { name: /Create a campaign/ })).toHaveAttribute(
      'href',
      '/campaigns',
    )
    expect(within(items[1]).getByRole('link', { name: 'Open parties' })).toHaveAttribute(
      'href',
      '/parties',
    )
    expect(screen.getByRole('button', { name: 'Dismiss checklist' })).toBeInTheDocument()
  })

  it('runs onAction for callback steps', async () => {
    renderChecklist()
    await expand()
    await userEvent.click(screen.getByRole('button', { name: 'Do it' }))
    expect(onAction).toHaveBeenCalledTimes(1)
  })

  it('renders the optional guide trigger and opens the help topic', async () => {
    renderChecklist({ guideTopicId: 'dm/quickstart' })
    await expand()
    await userEvent.click(screen.getByRole('button', { name: 'Open the guide' }))
    expect(openHelp).toHaveBeenCalledWith('dm/quickstart', undefined)
  })

  it('still renders when inline hints are off (checklists are not hints)', () => {
    hints.showInlineHints = false
    renderChecklist({ guideTopicId: 'dm/quickstart' })
    expect(screen.getByRole('region', { name: 'DM First Session' })).toBeInTheDocument()
  })

  it('TC-02: Dismiss calls dismissTip once with the checklist id', async () => {
    renderChecklist()
    await userEvent.click(screen.getByRole('button', { name: 'Dismiss checklist' }))
    expect(hints.dismissTip).toHaveBeenCalledTimes(1)
    expect(hints.dismissTip).toHaveBeenCalledWith('onboarding:dm-first-session')
  })

  it('TC-02: renders nothing when the id is already dismissed', () => {
    hints.dismissedTips = ['onboarding:dm-first-session']
    const { container } = renderChecklist()
    expect(container).toBeEmptyDOMElement()
  })

  it('TC-03: renders again once the dismissed list is reset', () => {
    hints.dismissedTips = ['onboarding:dm-first-session']
    const { container, rerender } = renderChecklist()
    expect(container).toBeEmptyDOMElement()
    hints.dismissedTips = []
    rerender(
      <OnboardingChecklist checklistId="onboarding:dm-first-session" title="DM First Session" steps={steps} />,
    )
    expect(screen.getByRole('region', { name: 'DM First Session' })).toBeInTheDocument()
  })

  it('TC-04: renders nothing until preferences are ready', () => {
    hints.ready = false
    const { container } = renderChecklist()
    expect(container).toBeEmptyDOMElement()
  })

  it('TC-05: step links and Dismiss are tabbable with no focus trap', async () => {
    renderChecklist()
    await expand()
    await userEvent.tab()
    expect(screen.getByRole('button', { name: 'Dismiss checklist' })).toHaveFocus()
    await userEvent.tab()
    expect(screen.getByRole('link', { name: /Create a campaign/ })).toHaveFocus()
    await userEvent.tab()
    expect(screen.getByRole('link', { name: 'Open parties' })).toHaveFocus()
    await userEvent.tab()
    expect(screen.getByRole('button', { name: 'Do it' })).toHaveFocus()
    await userEvent.tab()
    expect(document.body).toHaveFocus()
  })

  it('moves focus to a surviving control when dismissed via the keyboard', async () => {
    render(
      <>
        <button type="button">Before</button>
        <OnboardingChecklist checklistId="onboarding:dm-first-session" title="DM First Session" steps={steps} />
        <button type="button">After</button>
      </>,
    )
    const dismiss = screen.getByRole('button', { name: 'Dismiss checklist' })
    dismiss.focus()
    await userEvent.keyboard('{Enter}')
    expect(hints.dismissTip).toHaveBeenCalledWith('onboarding:dm-first-session')
    expect(screen.getByRole('button', { name: 'After' })).toHaveFocus()
  })
})

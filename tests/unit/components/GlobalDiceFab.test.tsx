import { render, screen, fireEvent } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GlobalDiceFab } from '@/lib/components/GlobalDiceFab'
import { LocalStore } from '@/lib/offline/LocalStore'
import { PREFERENCES_MIRROR_KEY } from '@/lib/preferences/usePreferences'
import { HELP_TIPS } from '@/lib/help/topics'
import { mockAuthed, open } from './dice/__helpers__/globalDiceFabHarness'

jest.mock('@/lib/hooks/useAuth', () => ({
  useAuth: jest.fn(),
}))

jest.mock('@/lib/utils/dice', () => ({
  ...jest.requireActual('@/lib/utils/dice'),
  rollDicePool: jest.fn(),
}))

jest.mock('@/lib/dice/useDiceAnimation', () => ({
  ...jest.requireActual('@/lib/dice/useDiceAnimation'),
  useDiceAnimation: () => ({ status: 'idle', run: jest.fn().mockResolvedValue(true), teardown: jest.fn() }),
}))

const mockOpenHelp = jest.fn()
jest.mock('@/lib/components/help/helpContext', () => ({
  useHelp: () => ({ openHelp: (...args: unknown[]) => mockOpenHelp(...args) }),
  useOptionalHelp: () => ({ openHelp: (...args: unknown[]) => mockOpenHelp(...args) }),
}))

const tip = HELP_TIPS['shared/campaign-chat-and-dice'].anchors['dice-fab']
const triggerName = `Help: ${tip.title}`

describe('GlobalDiceFab — HelpTip', () => {
  beforeEach(() => {
    mockOpenHelp.mockReset()
    mockAuthed()
  })

  it('TC-18: renders a HelpTip in the dialog header; clicking inside its popover keeps the dialog open', async () => {
    const user = userEvent.setup()
    render(<GlobalDiceFab />)
    await open(user)
    await user.click(screen.getByRole('button', { name: triggerName }))
    const body = await screen.findByText(tip.tip)

    // Mousedown/click inside the (portaled) popover must not be treated as an outside click.
    fireEvent.mouseDown(body)
    await user.click(body)
    expect(screen.getByRole('dialog', { name: 'Roll dice' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Read more' }))
    expect(mockOpenHelp).toHaveBeenCalledWith('shared/campaign-chat-and-dice', 'dice-fab')
    expect(screen.getByRole('dialog', { name: 'Roll dice' })).toBeInTheDocument()
  })

  it('TC-18: Escape dismisses the popover only; Escape again closes the dice panel', async () => {
    const user = userEvent.setup()
    render(<GlobalDiceFab />)
    await open(user)
    await user.click(screen.getByRole('button', { name: 'Add d20' }))
    await user.click(screen.getByRole('button', { name: triggerName }))
    await screen.findByText(tip.tip)

    await user.keyboard('{Escape}')
    expect(screen.queryByText(tip.tip)).not.toBeInTheDocument()
    expect(screen.getByRole('dialog', { name: 'Roll dice' })).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog', { name: 'Roll dice' })).not.toBeInTheDocument()
  })

  it('TC-18: dice pool and roll controls remain interactive while the tip is open', async () => {
    const user = userEvent.setup()
    render(<GlobalDiceFab />)
    await open(user)
    await user.click(screen.getByRole('button', { name: triggerName }))
    await screen.findByText(tip.tip)

    expect(screen.getByRole('button', { name: 'Add d20' })).toBeEnabled()
    expect(screen.getByLabelText('Modifier')).toBeEnabled()
  })

  it('TC-21: dice controls work with inline hints off and no tip trigger is rendered', async () => {
    LocalStore.set(PREFERENCES_MIRROR_KEY, { help: { showInlineHints: false } })
    const user = userEvent.setup()
    render(<GlobalDiceFab />)
    await open(user)
    expect(screen.queryByRole('button', { name: triggerName })).not.toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Add d20' }))
    expect(screen.getByRole('button', { name: 'Roll' })).toBeEnabled()
  })
})

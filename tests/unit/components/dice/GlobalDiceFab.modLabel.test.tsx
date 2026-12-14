import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GlobalDiceFab } from '@/lib/components/GlobalDiceFab'
import { mockAuthed, open } from './__helpers__/globalDiceFabHarness'

jest.mock('@/lib/hooks/useAuth', () => ({
  useAuth: jest.fn(),
}))

jest.mock('@/lib/utils/dice', () => ({
  ...jest.requireActual('@/lib/utils/dice'),
  rollDicePool: jest.fn(),
}))

describe('GlobalDiceFab — modifier field labelling (#910)', () => {
  it('T12: shows a visible "Mod" label and a +0 placeholder, keeping the Modifier accessible name', async () => {
    mockAuthed()
    const user = userEvent.setup()
    render(<GlobalDiceFab />)
    await open(user)
    const input = screen.getByLabelText('Modifier')
    expect(input).toHaveAttribute('placeholder', '+0')
    const visible = screen.getByText('Mod')
    expect(visible).toBeVisible()
    expect(visible.tagName).toBe('LABEL')
    expect((visible as HTMLLabelElement).control).toBe(input)
  })
})

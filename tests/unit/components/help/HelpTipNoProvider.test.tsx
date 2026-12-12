import React from 'react'
import { render, screen } from '@testing-library/react'
import { HelpTip } from '@/lib/components/help/HelpTip'
import { useHelp } from '@/lib/components/help/helpContext'

jest.mock('@/lib/components/help/useHelpHints', () => ({
  useHelpHints: () => ({
    ready: true,
    showInlineHints: true,
    dismissedTips: [],
    isDismissed: () => false,
    dismissTip: jest.fn(),
    resetDismissed: jest.fn(),
  }),
}))

describe('HelpTip without HelpProvider', () => {
  it('T1: renders nothing and does not throw', () => {
    render(<HelpTip topicId="shared/help-system-overview" anchor="searching" />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('T2: strict useHelp still throws outside HelpProvider', () => {
    const Consumer = () => {
      useHelp()
      return null
    }
    const spy = jest.spyOn(console, 'error').mockImplementation(() => {})
    expect(() => render(<Consumer />)).toThrow('useHelp must be used within a HelpProvider')
    spy.mockRestore()
  })
})

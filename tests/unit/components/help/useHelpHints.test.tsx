import { renderHook, act } from '@testing-library/react'
import { DEFAULT_PREFERENCES, type PreferenceValues } from '@/lib/preferences/schema'
import { useHelpHints } from '@/lib/components/help/useHelpHints'

const mockUsePreferences = jest.fn()
jest.mock('@/lib/preferences/usePreferences', () => ({
  usePreferences: () => mockUsePreferences(),
}))

const setPreference = jest.fn()

function seed(help: Partial<PreferenceValues['help']> = {}, ready = true) {
  mockUsePreferences.mockReturnValue({
    preferences: { ...DEFAULT_PREFERENCES, help: { ...DEFAULT_PREFERENCES.help, ...help } },
    setPreference,
    ready,
  })
}

const ids = (n: number) => Array.from({ length: n }, (_, i) => `tip-${i}`)

beforeEach(() => {
  setPreference.mockReset()
  seed()
})

describe('useHelpHints', () => {
  it('exposes showInlineHints, dismissedTips, isDismissed and ready', () => {
    seed({ showInlineHints: false, dismissedTips: ['a'] })
    const { result } = renderHook(() => useHelpHints())
    expect(result.current.showInlineHints).toBe(false)
    expect(result.current.dismissedTips).toEqual(['a'])
    expect(result.current.isDismissed('a')).toBe(true)
    expect(result.current.isDismissed('b')).toBe(false)
    expect(result.current.ready).toBe(true)
  })

  it('appends a new id', () => {
    seed({ dismissedTips: ['a'] })
    const { result } = renderHook(() => useHelpHints())
    act(() => result.current.dismissTip('b'))
    expect(setPreference).toHaveBeenCalledWith('help.dismissedTips', ['a', 'b'])
  })

  it('T8: dismissing at the cap evicts the oldest id', () => {
    const full = ids(50)
    seed({ dismissedTips: full })
    const { result } = renderHook(() => useHelpHints())
    act(() => result.current.dismissTip('new-id'))
    const [, next] = setPreference.mock.calls[0]
    expect(next).toHaveLength(50)
    expect(next[49]).toBe('new-id')
    expect(next).not.toContain('tip-0')
    expect(full).toHaveLength(50)
    expect(full[0]).toBe('tip-0')
  })

  it('T9: a duplicate dismissal is ignored', () => {
    seed({ dismissedTips: ['tip-a'] })
    const { result } = renderHook(() => useHelpHints())
    act(() => result.current.dismissTip('tip-a'))
    expect(setPreference).not.toHaveBeenCalled()
  })

  it.each(['', 'bad id!', '-leading', 'a'.repeat(81)])(
    'T23: invalid id %j is ignored',
    (bad) => {
      const { result } = renderHook(() => useHelpHints())
      act(() => result.current.dismissTip(bad))
      expect(setPreference).not.toHaveBeenCalled()
    },
  )

  it('T24: rapid dismissals both persist and never mutate the frozen default', () => {
    expect(Object.isFrozen(DEFAULT_PREFERENCES.help.dismissedTips)).toBe(true)
    const { result } = renderHook(() => useHelpHints())
    act(() => {
      result.current.dismissTip('a')
      result.current.dismissTip('b')
    })
    expect(setPreference).toHaveBeenCalledTimes(2)
    expect(setPreference).toHaveBeenLastCalledWith('help.dismissedTips', ['a', 'b'])
    expect(DEFAULT_PREFERENCES.help.dismissedTips).toEqual([])
  })

  it('does not drop a pending dismissal when the same id is dismissed twice before re-render', () => {
    const { result } = renderHook(() => useHelpHints())
    act(() => {
      result.current.dismissTip('a')
      result.current.dismissTip('a')
    })
    expect(setPreference).toHaveBeenCalledTimes(1)
  })

  it('resetDismissed clears the list', () => {
    seed({ dismissedTips: ['a', 'b'] })
    const { result } = renderHook(() => useHelpHints())
    act(() => result.current.resetDismissed())
    expect(setPreference).toHaveBeenCalledWith('help.dismissedTips', [])
  })

  it('picks up a list that changes after mount (hydration)', () => {
    const { result, rerender } = renderHook(() => useHelpHints())
    seed({ dismissedTips: ['server'] })
    rerender()
    act(() => result.current.dismissTip('local'))
    expect(setPreference).toHaveBeenCalledWith('help.dismissedTips', ['server', 'local'])
  })
})

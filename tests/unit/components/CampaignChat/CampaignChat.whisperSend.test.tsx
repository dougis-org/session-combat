import { screen, fireEvent, waitFor, act, within } from '@testing-library/react'
import { LocalStore } from '@/lib/offline/LocalStore'
import { CAMPAIGN_ID, sharedTestState, setupFetchMock, restoreFetch, openDock, withMembers, fireMsg } from './helpers'

jest.mock('@/lib/offline/LocalStore', () => ({
  LocalStore: { get: jest.fn().mockReturnValue(null), set: jest.fn(), remove: jest.fn() },
}))

jest.mock('@/lib/hooks/useCampaignStream', () => ({
  useCampaignStream: jest.fn((_, onEvent) => {
    const { sharedTestState: state } = require('./helpers')
    state.capturedOnEvent = onEvent
    return { status: 'open' }
  }),
}))

jest.mock('@/lib/hooks/useAuth', () => ({
  useAuth: jest.fn(() => ({
    user: { userId: 'user-1', email: 'test@example.com', username: 'tester' },
    loading: false,
  })),
}))

jest.mock('@/lib/hooks/useActiveSessionId', () => ({
  useActiveSessionIdCore: jest.fn(() => ({ activeSessionId: null, setActiveSessionId: jest.fn(), handleStreamEvent: jest.fn() })),
}))

const mockedLocalStore = LocalStore as jest.Mocked<typeof LocalStore>

function sentMessage(id: string, text: string) {
  return {
    id, campaignId: CAMPAIGN_ID, senderId: 'user-1', senderName: 'tester', text,
    visibility: { scope: 'group' }, createdAt: new Date().toISOString(),
  }
}

type PostResult = { ok: boolean; status?: number; body?: unknown; badJson?: boolean } | Error

// Routes POST /messages through `handler`; everything else keeps the default mock.
function routePost(handler: () => Promise<PostResult> | PostResult) {
  const base = sharedTestState.fetchSpy.getMockImplementation()!
  sharedTestState.fetchSpy.mockImplementation(async (url: string, options?: RequestInit) => {
    if (url.includes('/messages') && options?.method === 'POST') {
      const r = await handler()
      if (r instanceof Error) throw r
      return { ok: r.ok, status: r.status ?? (r.ok ? 201 : 500), json: () => (r.badJson ? Promise.reject(new SyntaxError('bad json')) : Promise.resolve(r.body ?? {})) }
    }
    return base(url, options)
  })
}

function deferredPost() {
  let resolve!: (r: PostResult) => void
  const promise = new Promise<PostResult>(res => { resolve = res })
  routePost(() => promise)
  return { resolve }
}

const textbox = () => screen.getByRole('textbox', { name: 'Message' }) as HTMLTextAreaElement
const feedText = (t: string) => screen.queryAllByText(t, { ignore: 'textarea' })
const visibilitySelect = () => screen.getByRole('combobox', { name: 'Message visibility' })

async function selectAlice(user: Awaited<ReturnType<typeof openDock>>) {
  await waitFor(() => expect(sharedTestState.fetchSpy).toHaveBeenCalledWith(expect.stringContaining('/members')))
  await user.type(textbox(), '@al')
  await waitFor(() => screen.getByText('@alice'))
  fireEvent.mouseDown(screen.getByText('@alice'))
  await waitFor(() => expect(visibilitySelect()).toHaveValue('direct'))
}

describe('CampaignChat — whisper recipient, send reconciliation, escape scoping', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockedLocalStore.get.mockReturnValue(null)
    sharedTestState.capturedOnEvent = null
    setupFetchMock()
  })
  afterEach(() => restoreFetch())

  // ── Whisper recipient persistence ──

  it('T1: whisper recipient survives typing a space and more text after selecting a mention', async () => {
    withMembers()
    const user = await openDock()
    await selectAlice(user)
    await user.type(textbox(), ' hello there')
    expect(visibilitySelect()).toHaveValue('direct')
    expect(screen.getByTestId('whisper-recipient')).toHaveTextContent('@alice')
    await user.click(screen.getByRole('button', { name: /send/i }))
    await waitFor(() => {
      expect(sharedTestState.fetchSpy).toHaveBeenCalledWith(
        `/api/campaigns/${CAMPAIGN_ID}/messages`,
        expect.objectContaining({
          method: 'POST',
          body: JSON.stringify({ text: '@alice hello there', visibility: { scope: 'direct', toUserId: 'u1' } }),
        }),
      )
    })
  })

  it('T2: whisper with no recipient shows a picker and does not POST', async () => {
    withMembers()
    const user = await openDock()
    await user.selectOptions(visibilitySelect(), 'direct')
    expect(screen.getByRole('combobox', { name: 'Whisper recipient' })).toBeInTheDocument()
    await user.type(textbox(), 'psst')
    await user.click(screen.getByRole('button', { name: /send/i }))
    expect(sharedTestState.fetchSpy).not.toHaveBeenCalledWith(
      expect.stringContaining('/messages'),
      expect.objectContaining({ method: 'POST' }),
    )
  })

  it('T2b: choosing a recipient from the picker sets the chip', async () => {
    withMembers()
    const user = await openDock()
    await waitFor(() => expect(sharedTestState.fetchSpy).toHaveBeenCalledWith(expect.stringContaining('/members')))
    await user.selectOptions(visibilitySelect(), 'direct')
    await user.selectOptions(screen.getByRole('combobox', { name: 'Whisper recipient' }), 'u1')
    expect(screen.getByTestId('whisper-recipient')).toHaveTextContent('@alice')
    expect(screen.queryByRole('combobox', { name: 'Whisper recipient' })).not.toBeInTheDocument()
  })

  it('T3: clearing the recipient chip removes it and shows the picker', async () => {
    withMembers()
    const user = await openDock()
    await selectAlice(user)
    await user.click(screen.getByRole('button', { name: 'Clear whisper recipient' }))
    expect(screen.queryByTestId('whisper-recipient')).not.toBeInTheDocument()
    expect(screen.getByRole('combobox', { name: 'Whisper recipient' })).toBeInTheDocument()
    expect(visibilitySelect()).toHaveValue('direct')
  })

  // ── MentionDropdown keyboard navigation ──

  it('T4: ArrowDown + Enter selects the second member without sending', async () => {
    withMembers([{ id: 'm2', userId: 'u2', username: 'bob' }])
    const user = await openDock()
    await waitFor(() => expect(sharedTestState.fetchSpy).toHaveBeenCalledWith(expect.stringContaining('/members')))
    await user.type(textbox(), '@')
    await waitFor(() => screen.getByRole('listbox'))
    await user.keyboard('{ArrowDown}{Enter}')
    expect(screen.getByTestId('whisper-recipient')).toHaveTextContent('@bob')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(sharedTestState.fetchSpy).not.toHaveBeenCalledWith(
      expect.stringContaining('/messages'),
      expect.objectContaining({ method: 'POST' }),
    )
  })

  it('T5: dropdown exposes listbox/option roles with aria-selected; Enter sends when closed', async () => {
    withMembers([{ id: 'm2', userId: 'u2', username: 'bob' }])
    const user = await openDock()
    await waitFor(() => expect(sharedTestState.fetchSpy).toHaveBeenCalledWith(expect.stringContaining('/members')))
    await user.type(textbox(), '@')
    await waitFor(() => screen.getByRole('listbox'))
    const options = within(screen.getByRole('listbox')).getAllByRole('option')
    expect(options).toHaveLength(2)
    expect(options[0]).toHaveAttribute('aria-selected', 'true')
    expect(options[1]).toHaveAttribute('aria-selected', 'false')
    await user.keyboard('{ArrowUp}')
    expect(within(screen.getByRole('listbox')).getAllByRole('option')[1]).toHaveAttribute('aria-selected', 'true')

    await user.clear(textbox())
    await user.type(textbox(), 'plain text{Enter}')
    await waitFor(() => {
      expect(sharedTestState.fetchSpy).toHaveBeenCalledWith(
        `/api/campaigns/${CAMPAIGN_ID}/messages`,
        expect.objectContaining({ method: 'POST' }),
      )
    })
  })

  // ── Optimistic reconciliation ──

  it('T6: SSE echo after the POST response renders the message once', async () => {
    const post = deferredPost()
    const user = await openDock()
    await user.type(textbox(), 'unique-hello')
    await user.click(screen.getByRole('button', { name: /send/i }))
    expect(feedText('unique-hello')).toHaveLength(1)
    await act(async () => { post.resolve({ ok: true, body: sentMessage('m1', 'unique-hello') }) })
    await waitFor(() => expect(textbox().value).toBe(''))
    fireMsg({ id: 'm1', senderId: 'user-1', senderName: 'tester', text: 'unique-hello' })
    expect(feedText('unique-hello')).toHaveLength(1)
  })

  it('T7: SSE echo before the POST response renders the message once', async () => {
    const post = deferredPost()
    const user = await openDock()
    await user.type(textbox(), 'unique-hello')
    await user.click(screen.getByRole('button', { name: /send/i }))
    fireMsg({ id: 'm1', senderId: 'user-1', senderName: 'tester', text: 'unique-hello' })
    await act(async () => { post.resolve({ ok: true, body: sentMessage('m1', 'unique-hello') }) })
    await waitFor(() => expect(textbox().value).toBe(''))
    expect(feedText('unique-hello')).toHaveLength(1)
  })

  // ── Rollback / error / retry ──

  it('T8: POST 500 removes the pending message, keeps text, and shows error with Retry', async () => {
    routePost(() => ({ ok: false, status: 500 }))
    const user = await openDock()
    await user.type(textbox(), 'will-fail')
    await user.click(screen.getByRole('button', { name: /send/i }))
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent(/failed to send/i))
    expect(feedText('will-fail')).toHaveLength(0)
    expect(textbox().value).toBe('will-fail')
    expect(screen.getByRole('button', { name: /retry/i })).toBeInTheDocument()
  })

  it('T9: Retry after a failure succeeds, clears the error, and renders once; network errors also roll back', async () => {
    routePost(() => new Error('network down'))
    const user = await openDock()
    await user.type(textbox(), 'retry-me')
    await user.click(screen.getByRole('button', { name: /send/i }))
    await waitFor(() => expect(screen.getByRole('alert')).toBeInTheDocument())
    expect(feedText('retry-me')).toHaveLength(0)

    routePost(() => ({ ok: true, body: sentMessage('m9', 'retry-me') }))
    await user.click(screen.getByRole('button', { name: /retry/i }))
    await waitFor(() => expect(screen.queryByRole('alert')).not.toBeInTheDocument())
    fireMsg({ id: 'm9', senderId: 'user-1', senderName: 'tester', text: 'retry-me' })
    expect(feedText('retry-me')).toHaveLength(1)
  })

  // ── Escape scoping ──

  it('T10/T11: Escape closes the mention dropdown first; a second Escape collapses the dock', async () => {
    withMembers()
    const user = await openDock()
    await waitFor(() => expect(sharedTestState.fetchSpy).toHaveBeenCalledWith(expect.stringContaining('/members')))
    await user.type(textbox(), '@')
    await waitFor(() => screen.getByRole('listbox'))
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument()
    expect(screen.getByRole('complementary')).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('complementary')).not.toBeInTheDocument()
  })

  // ── Review follow-ups (Codacy threads on PR #915) ──

  it('R1: Shift+Enter with the dropdown open does not select a mention', async () => {
    withMembers()
    const user = await openDock()
    await waitFor(() => expect(sharedTestState.fetchSpy).toHaveBeenCalledWith(expect.stringContaining('/members')))
    await user.type(textbox(), '@')
    await waitFor(() => screen.getByRole('listbox'))
    await user.keyboard('{Shift>}{Enter}{/Shift}')
    expect(screen.queryByTestId('whisper-recipient')).not.toBeInTheDocument()
    expect(visibilitySelect()).toHaveValue('group')
  })

  it('R2: a keyboard/AT-initiated click (detail 0) on a mention option selects it', async () => {
    withMembers()
    const user = await openDock()
    await waitFor(() => expect(sharedTestState.fetchSpy).toHaveBeenCalledWith(expect.stringContaining('/members')))
    await user.type(textbox(), '@')
    await waitFor(() => screen.getByRole('listbox'))
    fireEvent.click(screen.getByText('@alice'), { detail: 0 })
    expect(screen.getByTestId('whisper-recipient')).toHaveTextContent('@alice')
  })

  it('R3: an unreadable 2xx body keeps the pending message, clears the draft, and the SSE echo replaces it', async () => {
    routePost(() => ({ ok: true, badJson: true }))
    const user = await openDock()
    await user.type(textbox(), 'unique-hello')
    await user.click(screen.getByRole('button', { name: /send/i }))
    await waitFor(() => expect(textbox().value).toBe(''))
    expect(feedText('unique-hello')).toHaveLength(1)
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    fireMsg({ id: 'm1', senderId: 'user-1', senderName: 'tester', text: 'unique-hello' })
    expect(feedText('unique-hello')).toHaveLength(1)
  })

  it('R4: if the SSE echo arrives before the POST fails, the send counts as delivered (no error, no retry duplicate)', async () => {
    const post = deferredPost()
    const user = await openDock()
    await user.type(textbox(), 'unique-hello')
    await user.click(screen.getByRole('button', { name: /send/i }))
    fireMsg({ id: 'm1', senderId: 'user-1', senderName: 'tester', text: 'unique-hello' })
    await act(async () => { post.resolve(new Error('connection dropped')) })
    await waitFor(() => expect(textbox().value).toBe(''))
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(feedText('unique-hello')).toHaveLength(1)
  })
})

'use client'

import { useState } from 'react'
import type { CampaignMessage, MessageVisibility } from '@/lib/types'
import type { EnrichedMember } from './ChatFeed'
import type { FeedItem, PendingSends } from './useChatFeed'

interface UseComposerArgs {
  campaignId: string
  streamStatus: 'connecting' | 'open' | 'error'
  currentUserId: string | undefined
  currentUsername: string | undefined
  currentUserEmail: string | undefined
  members: EnrichedMember[]
  setFeed: (updater: (prev: FeedItem[]) => FeedItem[]) => void
  seenIds: React.RefObject<Set<string>>
  pendingSends: React.RefObject<PendingSends>
}

export function useComposer({
  campaignId, streamStatus, currentUserId, currentUsername, currentUserEmail,
  members, setFeed, seenIds, pendingSends,
}: UseComposerArgs) {
  const [composerText, setComposerText] = useState('')
  const [visibility, setVisibility] = useState<MessageVisibility>({ scope: 'group' })
  const [isSending, setIsSending] = useState(false)
  const [mentionQuery, setMentionQuery] = useState<string | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [sendError, setSendError] = useState<string | null>(null)

  const mentionResults = mentionQuery !== null
    ? members.filter(m => m.status === 'active' && m.username.toLowerCase().startsWith(mentionQuery.toLowerCase()))
    : []
  const isMentionOpen = mentionResults.length > 0

  // The whisper recipient is explicit state (chip/picker); it is never derived
  // from the message text, so typing after "@name " cannot silently reset it.
  function handleTextChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    const text = e.target.value
    setComposerText(text)
    const cursorPos = e.target.selectionStart ?? text.length
    const match = /@(\w*)$/.exec(text.slice(0, cursorPos))
    setMentionQuery(match ? match[1] : null)
    setActiveIndex(0)
  }

  function handleVisibilityChange(scope: string) {
    if (scope === 'direct') {
      setVisibility({ scope: 'direct', toUserId: '' })
    } else {
      setMentionQuery(null)
      setVisibility(scope === 'dm-only' ? { scope: 'dm-only' } : { scope: 'group' })
    }
  }

  function handleRecipientChange(userId: string) {
    setVisibility({ scope: 'direct', toUserId: userId })
  }

  function clearRecipient() {
    setVisibility({ scope: 'direct', toUserId: '' })
  }

  function handleMentionSelect(member: EnrichedMember) {
    const query = mentionQuery ?? ''
    const idx = composerText.lastIndexOf(`@${query}`)
    const replaced = idx !== -1
      ? composerText.slice(0, idx) + `@${member.username}` + composerText.slice(idx + query.length + 1)
      : composerText + `@${member.username}`
    setComposerText(replaced)
    setMentionQuery(null)
    setActiveIndex(0)
    setVisibility({ scope: 'direct', toUserId: member.userId })
  }

  function handleMentionBlur() {
    setTimeout(() => setMentionQuery(null), 100)
  }

  function handleComposerKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (isMentionOpen) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault()
        const step = e.key === 'ArrowDown' ? 1 : -1
        setActiveIndex(i => (i + step + mentionResults.length) % mentionResults.length)
        return
      }
      if ((e.key === 'Enter' && !e.shiftKey) || e.key === 'Tab') {
        e.preventDefault()
        handleMentionSelect(mentionResults[Math.min(activeIndex, mentionResults.length - 1)])
        return
      }
      if (e.key === 'Escape') {
        // Mark handled so the dock's document-level Escape listener skips it.
        e.preventDefault()
        setMentionQuery(null)
        return
      }
    }
    if (e.key === 'Escape') { setMentionQuery(null); return }
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() }
  }

  async function handleSend() {
    if (!composerText.trim() || streamStatus !== 'open' || isSending) return
    if (visibility.scope === 'direct' && !visibility.toUserId) return
    setIsSending(true)
    setSendError(null)
    const text = composerText.trim()
    const optimisticMsg: CampaignMessage = {
      id: `pending-${Date.now()}`,
      campaignId,
      senderId: currentUserId ?? '',
      senderName: currentUsername ?? currentUserEmail ?? '',
      text,
      visibility,
      createdAt: new Date(),
    }
    const pending = { text, echoed: false }
    pendingSends.current.set(optimisticMsg.id, pending)
    setFeed(prev => [...prev, { kind: 'message', data: optimisticMsg }])
    seenIds.current.add(optimisticMsg.id)

    const finishSent = () => {
      setComposerText('')
      setVisibility({ scope: 'group' })
      setMentionQuery(null)
    }
    const rollback = () => {
      pendingSends.current.delete(optimisticMsg.id)
      setFeed(prev => prev.filter(i => !(i.kind === 'message' && i.data.id === optimisticMsg.id)))
      seenIds.current.delete(optimisticMsg.id)
      setSendError('Failed to send message. Please try again.')
    }
    // An SSE echo that beat the failing/ambiguous response proves the server
    // persisted it: treat as delivered so Retry cannot create a duplicate.
    const failOrTreatEchoedAsSent = () => {
      if (pending.echoed) {
        pendingSends.current.delete(optimisticMsg.id)
        seenIds.current.delete(optimisticMsg.id)
        finishSent()
      } else {
        rollback()
      }
    }

    try {
      const response = await fetch(`/api/campaigns/${encodeURIComponent(campaignId)}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, visibility }),
      })
      if (!response.ok) { failOrTreatEchoedAsSent(); return }
      const saved = await response.json().catch(() => null) as CampaignMessage | null
      reconcileSent(optimisticMsg.id, saved, pending.echoed)
      finishSent()
    } catch {
      failOrTreatEchoedAsSent() // composerText is kept on a real failure so the user can retry
    } finally {
      setIsSending(false)
    }
  }

  // Swap the pending item for the persisted message; if the SSE echo already
  // delivered it, just drop the pending item. seenIds dedupes a later echo.
  // With an unreadable body (saved === null) the pending item is kept until
  // the SSE echo replaces it.
  function reconcileSent(pendingId: string, saved: CampaignMessage | null, echoed: boolean) {
    if (!saved?.id) {
      if (echoed) pendingSends.current.delete(pendingId)
      return
    }
    pendingSends.current.delete(pendingId)
    seenIds.current.delete(pendingId)
    const alreadySeen = seenIds.current.has(saved.id)
    seenIds.current.add(saved.id)
    setFeed(prev => {
      const without = prev.filter(i => !(i.kind === 'message' && i.data.id === pendingId))
      return alreadySeen ? without : [...without, { kind: 'message', data: saved }]
    })
  }

  return {
    composerText, visibility, isSending, mentionResults, activeIndex, sendError,
    handleTextChange, handleVisibilityChange, handleRecipientChange, clearRecipient,
    handleMentionSelect, handleMentionBlur,
    handleComposerKeyDown, handleSend,
  }
}

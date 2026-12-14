'use client'

import type { MessageVisibility } from '@/lib/types'
import { resolveUsername, type EnrichedMember } from './ChatFeed'
import { HelpTip } from '@/lib/components/help/HelpTip'

export const MENTION_LISTBOX_ID = 'campaign-chat-mention-listbox'
export const mentionOptionId = (userId: string) => `campaign-chat-mention-${userId}`

interface MentionDropdownProps {
  results: EnrichedMember[]
  activeIndex: number
  onSelect: (member: EnrichedMember) => void
}

export function MentionDropdown({ results, activeIndex, onSelect }: MentionDropdownProps) {
  if (results.length === 0) return null
  return (
    <ul
      id={MENTION_LISTBOX_ID}
      role="listbox"
      aria-label="Mention suggestions"
      className="absolute bottom-full left-0 right-0 mb-1 bg-gray-700 border border-gray-600 rounded shadow-lg z-50 max-h-40 overflow-y-auto"
    >
      {results.map((member, i) => (
        <li
          key={member.userId}
          id={mentionOptionId(member.userId)}
          role="option"
          aria-selected={i === activeIndex}
        >
          <button
            type="button"
            tabIndex={-1}
            className={`w-full text-left px-3 py-1.5 text-sm text-white hover:bg-gray-600 ${i === activeIndex ? 'bg-gray-600' : ''}`}
            onMouseDown={e => { e.preventDefault(); onSelect(member) }}
            // detail === 0 is a keyboard/assistive-tech activation; real mouse clicks already selected on mousedown
            onClick={e => { if (e.detail === 0) onSelect(member) }}
          >
            @{member.username}
          </button>
        </li>
      ))}
    </ul>
  )
}

interface ChatComposerProps {
  composerText: string
  onTextChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
  onKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void
  visibility: MessageVisibility
  onVisibilityChange: (scope: string) => void
  isSending: boolean
  streamStatus: 'connecting' | 'open' | 'error'
  members: EnrichedMember[]
  onSend: () => void
  onBlur: () => void
  mentionResults: EnrichedMember[]
  activeIndex: number
  onMentionSelect: (member: EnrichedMember) => void
  onRecipientChange: (userId: string) => void
  onClearRecipient: () => void
  sendError: string | null
  onRetry: () => void
  textareaRef: React.RefObject<HTMLTextAreaElement | null>
}

export function ChatComposer({
  composerText, onTextChange, onKeyDown, visibility, onVisibilityChange,
  isSending, streamStatus, members, onSend, onBlur,
  mentionResults, activeIndex, onMentionSelect, onRecipientChange, onClearRecipient,
  sendError, onRetry, textareaRef,
}: ChatComposerProps) {
  const isDisabled = streamStatus !== 'open' || isSending
  const isMentionOpen = mentionResults.length > 0
  const activeOption = mentionResults[Math.min(activeIndex, mentionResults.length - 1)]
  const recipientId = visibility.scope === 'direct' ? visibility.toUserId : undefined
  const activeMembers = members.filter(m => m.status === 'active')

  return (
    <div className="border-t border-gray-700 p-3 flex-shrink-0 flex flex-col gap-2">
      {streamStatus !== 'open' && (
        <p className="text-xs text-yellow-400">Reconnecting…</p>
      )}
      <div className="flex gap-2 items-center">
        <select
          aria-label="Message visibility"
          value={visibility.scope}
          onChange={e => onVisibilityChange(e.target.value)}
          disabled={isDisabled}
          className="text-xs bg-gray-700 border border-gray-600 text-white rounded px-1 py-0.5"
        >
          <option value="group">Group</option>
          <option value="dm-only">DM-only</option>
          <option value="direct">Whisper</option>
        </select>
        <HelpTip topicId="shared/campaign-chat-and-dice" anchor="visibility" />
        {visibility.scope === 'direct' && recipientId && (
          <span data-testid="whisper-recipient" className="inline-flex items-center gap-1 text-xs text-yellow-400 bg-gray-700 rounded px-1.5 py-0.5">
            → @{resolveUsername(members, recipientId)}
            <button
              type="button"
              aria-label="Clear whisper recipient"
              onClick={onClearRecipient}
              disabled={isDisabled}
              className="text-gray-300 hover:text-white leading-none"
            >
              ×
            </button>
          </span>
        )}
        {visibility.scope === 'direct' && !recipientId && (
          <select
            aria-label="Whisper recipient"
            value=""
            onChange={e => { if (e.target.value) onRecipientChange(e.target.value) }}
            disabled={isDisabled}
            className="text-xs bg-gray-700 border border-gray-600 text-white rounded px-1 py-0.5"
          >
            <option value="">Choose recipient…</option>
            {activeMembers.map(m => (
              <option key={m.userId} value={m.userId}>@{m.username}</option>
            ))}
          </select>
        )}
      </div>
      <div className="relative">
        <MentionDropdown results={mentionResults} activeIndex={activeIndex} onSelect={onMentionSelect} />
        <textarea
          ref={textareaRef}
          aria-label="Message"
          aria-controls={isMentionOpen ? MENTION_LISTBOX_ID : undefined}
          aria-activedescendant={isMentionOpen && activeOption ? mentionOptionId(activeOption.userId) : undefined}
          value={composerText}
          onChange={onTextChange}
          onKeyDown={onKeyDown}
          onBlur={onBlur}
          disabled={isDisabled}
          rows={2}
          placeholder={isDisabled ? '' : 'Type a message…'}
          className="w-full bg-gray-700 border border-gray-600 text-white text-sm rounded px-2 py-1.5 resize-none placeholder-gray-500 disabled:opacity-50"
        />
      </div>
      {sendError && (
        <div role="alert" className="flex items-center gap-2 text-xs text-red-400">
          <span>{sendError}</span>
          <button type="button" onClick={onRetry} className="underline hover:text-red-300">
            Retry
          </button>
        </div>
      )}
      <button
        type="button"
        onClick={onSend}
        disabled={isDisabled}
        className="self-end text-xs bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white px-3 py-1 rounded"
      >
        Send
      </button>
    </div>
  )
}

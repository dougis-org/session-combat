import type { CampaignMessage } from '@/lib/types'

export async function postSceneMessage(
  campaignId: string,
  attachmentId: string | null,
  caption: string
): Promise<{ message: CampaignMessage } | { error: string }> {
  const res = await fetch(`/api/campaigns/${encodeURIComponent(campaignId)}/messages`, { // nosemgrep
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      kind: 'scene',
      ...(attachmentId ? { attachmentId } : {}),
      text: caption,
      visibility: { scope: 'group' },
    }),
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({})) as { error?: string }
    return { error: data.error ?? 'Failed to post scene. Please try again.' }
  }
  const message = await res.json() as CampaignMessage
  return { message }
}

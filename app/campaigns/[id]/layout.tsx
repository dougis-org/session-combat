'use client'

import { useState, useEffect } from 'react'
import { useParams, usePathname } from 'next/navigation'
import { CampaignChat } from '@/lib/components/CampaignChat'
import { SessionControl } from '@/lib/components/SessionControl'
import { CampaignRoleProvider, useIsDM } from '@/lib/hooks/useIsDM'
import { LinkedPartyNames } from '@/lib/components/LinkedPartyNames'
import Link from 'next/link'

function CampaignLayoutShell({
  id,
  children,
}: {
  id: string
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const { isDM } = useIsDM(id)
  const [campaignName, setCampaignName] = useState<string | null>(null)
  const [isChatLarge, setIsChatLarge] = useState(false)

  useEffect(() => {
    if (!id) return
    let cancelled = false
    fetch(`/api/campaigns/${encodeURIComponent(id)}`)
      .then(r => (r.ok ? r.json() : null))
      .then(data => {
        if (!cancelled) {
          setCampaignName(data?.name ?? null)
        }
      })
      .catch(() => { /* leave null */ })
    return () => { cancelled = true }
  }, [id])

  const header = campaignName && (
    <header className="mb-4 flex flex-wrap items-center justify-between gap-2">
      <div>
        <h1 className="text-3xl font-bold text-white">{campaignName}</h1>
        <LinkedPartyNames campaignId={id} isDM={isDM} />
      </div>
      <SessionControl campaignId={id} />
    </header>
  )

  const tabs = [
    { label: 'Members', href: `/campaigns/${id}` },
    { label: 'Sessions', href: `/campaigns/${id}/sessions` },
    ...(isDM ? [{ label: 'Prompts', href: `/campaigns/${id}/prompts` }] : []),
    { label: 'Library', href: `/campaigns/${id}/library` },
    { label: 'Encounters', href: `/campaigns/${id}/encounters` },
    { label: 'Combat', href: `/campaigns/${id}/combat` },
    ...(isDM ? [{ label: 'Guide', href: `/campaigns/${id}/guide` }] : []),
  ]

  const nav = (
    <nav className="flex gap-4 mb-6">
      {tabs.map(tab => {
        const isActive = pathname
          ? (tab.href === `/campaigns/${id}` ? pathname === tab.href : pathname.startsWith(tab.href))
          : false;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={isActive ? 'page' : undefined}
            className={`${isActive ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-200'} px-3 py-1.5 rounded-md text-sm font-medium transition-colors`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  )

  const chat = (
    <CampaignChat
      key={id}
      campaignId={id}
      onSizeChange={setIsChatLarge}
    />
  )

  if (isChatLarge) {
    return (
      <div className="flex h-screen overflow-hidden bg-gray-900 text-white">
        <main className="flex-1 overflow-auto p-4">
          {header}
          {nav}
          {children}
        </main>
        {chat}
      </div>
    )
  }

  return (
    <div className="bg-gray-900 min-h-screen text-white">
      {header}
      {nav}
      {children}
      {chat}
    </div>
  )
}

export default function CampaignLayout({ children }: { children: React.ReactNode }) {
  const { id } = useParams<{ id: string }>()

  return (
    <CampaignRoleProvider campaignId={id}>
      <CampaignLayoutShell id={id}>{children}</CampaignLayoutShell>
    </CampaignRoleProvider>
  )
}

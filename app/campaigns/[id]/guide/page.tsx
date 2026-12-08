'use client';

import { useParams } from 'next/navigation';
import { ProtectedRoute } from '@/lib/components/ProtectedRoute';
import { ChapterGuide } from '@/lib/components/ChapterGuide/ChapterGuide';

export default function CampaignGuidePage() {
  const { id: campaignId } = useParams<{ id: string }>();

  return (
    <ProtectedRoute>
      <ChapterGuide key={campaignId} campaignId={campaignId} />
    </ProtectedRoute>
  );
}

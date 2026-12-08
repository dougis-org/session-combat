import { NextResponse } from 'next/server';
import { withAuthAndParams } from '@/lib/middleware';
import { assertCampaignAccess } from '@/lib/utils/campaign';
import { loadCampaignGuide } from '@/lib/storage/campaignGuideRepo';

type Params = { id: string };

export const GET = withAuthAndParams<Params>(async (_request, auth, { id }) => {
  try {
    const result = await assertCampaignAccess(id, auth.userId);
    if (result instanceof NextResponse) return result;
    const { campaign, role } = result;

    if (role !== 'dm') {
      return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });
    }

    const guide = await loadCampaignGuide(id);
    if (!guide) {
      return NextResponse.json({ chapters: [] });
    }

    const activeChapterIds = new Set(campaign.chapters.map((chapter) => chapter.id));
    const chapters = guide.chapters.filter((entry) =>
      activeChapterIds.has(entry.chapterId),
    );

    return NextResponse.json({ chapters });
  } catch (error) {
    console.error('Error fetching campaign guide:', error);
    return NextResponse.json(
      { error: 'Failed to fetch campaign guide' },
      { status: 500 },
    );
  }
});

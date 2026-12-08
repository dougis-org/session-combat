import { NextResponse } from 'next/server';
import { withAuthAndParams } from '@/lib/middleware';
import { assertCampaignAccess } from '@/lib/utils/campaign';
import { saveGuideChapter, clearGuideChapter } from '@/lib/storage/campaignGuideRepo';
import { readBoundedJson, boundedJsonErrorResponse } from '@/lib/server/readBoundedJson';
import { guideRouteParamsSchema } from '@/lib/validation/guideRouteParams';
import { validateChapterSections, CampaignGuideValidationError } from '@/lib/utils/campaignGuide';

type Params = { id: string; chapterId: string };

/** 60 sections x 5200 UTF-16 units x 3 bytes is ~0.95 MB; 2 MiB covers JSON escaping. */
export const GUIDE_BODY_MAX_BYTES = 2 * 1024 * 1024;

const invalidParams = (message: string) => NextResponse.json({ error: message }, { status: 400 });

const notFound = (error: string) => NextResponse.json({ error }, { status: 404 });

export const PUT = withAuthAndParams<Params>(async (request, auth, rawParams) => {
  try {
    const parsedParams = guideRouteParamsSchema.safeParse(rawParams);
    if (!parsedParams.success) return invalidParams(parsedParams.error.issues[0].message);
    const { id, chapterId } = parsedParams.data;

    const access = await assertCampaignAccess(id, auth.userId);
    if (access instanceof NextResponse) return access;
    if (access.role !== 'dm') return notFound('Campaign not found');

    const read = await readBoundedJson(request, GUIDE_BODY_MAX_BYTES);
    if (!read.ok) return boundedJsonErrorResponse(read.reason);

    if (!access.campaign.chapters.some((chapter) => chapter.id === chapterId)) {
      return notFound('Chapter not found');
    }

    const sections =
      read.value !== null && typeof read.value === 'object' && !Array.isArray(read.value)
        ? (read.value as { sections?: unknown }).sections
        : undefined;
    try {
      validateChapterSections(sections, 'sections');
    } catch (error) {
      if (error instanceof CampaignGuideValidationError) {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      throw error;
    }

    await saveGuideChapter(id, chapterId, sections);
    return NextResponse.json({ chapterId, sections });
  } catch (error) {
    console.error('Error saving campaign guide chapter:', error);
    return NextResponse.json({ error: 'Failed to save campaign guide' }, { status: 500 });
  }
});

export const DELETE = withAuthAndParams<Params>(async (_request, auth, rawParams) => {
  try {
    const parsedParams = guideRouteParamsSchema.safeParse(rawParams);
    if (!parsedParams.success) return invalidParams(parsedParams.error.issues[0].message);
    const { id, chapterId } = parsedParams.data;

    const access = await assertCampaignAccess(id, auth.userId);
    if (access instanceof NextResponse) return access;
    if (access.role !== 'dm') return notFound('Campaign not found');

    await clearGuideChapter(id, chapterId);
    return NextResponse.json({ chapterId, sections: [] });
  } catch (error) {
    console.error('Error deleting campaign guide chapter:', error);
    return NextResponse.json(
      { error: 'Failed to delete campaign guide section' },
      { status: 500 },
    );
  }
});

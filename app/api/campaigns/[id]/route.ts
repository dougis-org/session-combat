import { NextResponse } from 'next/server';
import { withAuthAndParams } from '@/lib/middleware';
import * as campaignRepo from '@/lib/storage/campaignRepo';
import { CAMPAIGN_STATUSES } from '@/lib/types';
import { sanitizeChapters, sanitizeCurrentChapterId, assertCampaignAccess } from '@/lib/utils/campaign';

type Params = { id: string };

export const GET = withAuthAndParams<Params>(async (_request, auth, { id }) => {
  try {
    const result = await assertCampaignAccess(id, auth.userId);
    if (result instanceof NextResponse) return result;
    const { campaign, role } = result;
    if (role !== 'dm') {
      // DM notes are private: never serialize them for non-DM members.
      const { notes: _notes, ...publicCampaign } = campaign;
      return NextResponse.json(publicCampaign);
    }
    return NextResponse.json(campaign);
  } catch (error) {
    console.error('Error fetching campaign:', error);
    return NextResponse.json({ error: 'Failed to fetch campaign' }, { status: 500 });
  }
});

export const PATCH = withAuthAndParams<Params>(async (request, auth, { id }) => {
  try {
    const result = await assertCampaignAccess(id, auth.userId);
    if (result instanceof NextResponse) return result;
    const { campaign, role } = result;

    if (role !== 'dm') return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });

    const body = await request.json();
    const { name, moduleName, status, notes, chapters, currentChapterId } = body;

    if (name !== undefined) {
      if (typeof name !== 'string' || name.trim() === '') {
        return NextResponse.json({ error: 'Campaign name is required' }, { status: 400 });
      }
    }

    if (status !== undefined && !CAMPAIGN_STATUSES.includes(status)) {
      return NextResponse.json({ error: 'Invalid status value' }, { status: 400 });
    }

    if (notes !== undefined) {
      if (typeof notes !== 'string' || notes.length > 10000) {
        return NextResponse.json({ error: 'Notes must be a string of 10,000 characters or fewer' }, { status: 400 });
      }
    }

    let sanitizedChapters = campaign.chapters;
    let chaptersUpdated = false;
    if (chapters !== undefined) {
      if (!Array.isArray(chapters)) {
        return NextResponse.json({ error: 'chapters must be an array' }, { status: 400 });
      }
      chaptersUpdated = true;
      sanitizedChapters = sanitizeChapters(chapters);
    }

    let sanitizedCurrentChapterId = campaign.currentChapterId;
    if (currentChapterId !== undefined) {
      sanitizedCurrentChapterId = sanitizeCurrentChapterId(currentChapterId, sanitizedChapters);
    } else if (chaptersUpdated) {
      sanitizedCurrentChapterId = sanitizeCurrentChapterId(campaign.currentChapterId, sanitizedChapters);
    }

    const updated = {
      ...campaign,
      status: campaign.status ?? 'active',
      ...(name !== undefined && typeof name === 'string' && { name: name.trim() }),
      ...(moduleName !== undefined && typeof moduleName === 'string' && { moduleName: moduleName.trim() }),
      ...(status !== undefined && { status }),
      ...(notes !== undefined && { notes }),
      ...(chapters !== undefined && { chapters: sanitizedChapters }),
      currentChapterId: sanitizedCurrentChapterId,
      updatedAt: new Date(),
    };
    delete (updated as Record<string, unknown>).active;

    await campaignRepo.saveCampaign(updated);

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error updating campaign:', error);
    return NextResponse.json({ error: 'Failed to update campaign' }, { status: 500 });
  }
});

export const DELETE = withAuthAndParams<Params>(async (_request, auth, { id }) => {
  try {
    const result = await assertCampaignAccess(id, auth.userId);
    if (result instanceof NextResponse) return result;
    const { campaign, role } = result;

    if (role !== 'dm') return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });

    await campaignRepo.deleteCampaign(id, campaign.userId);
    return NextResponse.json({ message: 'Campaign deleted successfully' });
  } catch (error) {
    console.error('Error deleting campaign:', error);
    return NextResponse.json({ error: 'Failed to delete campaign' }, { status: 500 });
  }
});

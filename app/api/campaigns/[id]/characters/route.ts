import { NextResponse } from 'next/server';
import { withAuthAndParams } from '@/lib/middleware';
import * as shareRepo from '@/lib/storage/shareRepo';
import { getMember } from '@/lib/storage/membershipRepo';
import * as partyRepo from '@/lib/storage/partyRepo';
import { loadCharacterById } from '@/lib/storage/characterRepo';
import { DuplicateShareError } from '@/lib/errors';
import { validateEntityId, validateString } from '@/lib/validation/core';
import type { SharedCharacterEntry } from '@/lib/types';

type Params = { id: string };

export const POST = withAuthAndParams<Params>(async (request, auth, { id: rawCampaignId }) => {
  const campaignIdResult = validateEntityId(rawCampaignId, 'id');
  if (!campaignIdResult.valid) {
    return NextResponse.json({ error: campaignIdResult.error.message }, { status: 400 });
  }
  const campaignId = campaignIdResult.value;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  const bodyObj = body !== null && typeof body === 'object' ? body as Record<string, unknown> : {};
  const characterIdResult = validateString(bodyObj.characterId, 'characterId', { required: true, minLength: 1 });
  if (!characterIdResult.valid) {
    return NextResponse.json({ error: 'characterId is required' }, { status: 400 });
  }
  const characterId = characterIdResult.value;

  try {
    const member = await getMember(campaignId, auth.userId);
    if (!member || member.status !== 'active' || member.role !== 'player') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const character = await loadCharacterById(characterId);
    if (!character) {
      return NextResponse.json({ error: 'Character not found' }, { status: 404 });
    }

    if (character.userId !== auth.userId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const id = crypto.randomUUID();
    await shareRepo.addShare({
      id,
      campaignId,
      characterId,
      userId: auth.userId,
      sharedAt: new Date(),
    });

    return NextResponse.json({ id, characterId }, { status: 201 });
  } catch (error) {
    if (error instanceof DuplicateShareError) {
      return NextResponse.json({ error: 'Character already shared' }, { status: 409 });
    }
    console.error('Error sharing character:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
});

export const GET = withAuthAndParams<Params>(async (_request, auth, { id: rawCampaignId }) => {
  const campaignIdResult = validateEntityId(rawCampaignId, 'id');
  if (!campaignIdResult.valid) {
    return NextResponse.json({ error: campaignIdResult.error.message }, { status: 400 });
  }
  const campaignId = campaignIdResult.value;

  try {
    const member = await getMember(campaignId, auth.userId);
    if (!member || member.status !== 'active') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    if (member.role === 'dm') {
      const entries: SharedCharacterEntry[] = await partyRepo.buildSharedCharacterEntries(campaignId);
      return NextResponse.json(entries);
    }

    const shares = await shareRepo.listSharesForCampaign(campaignId, auth.userId);
    return NextResponse.json(shares);
  } catch (error) {
    console.error('Error listing character shares:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
});

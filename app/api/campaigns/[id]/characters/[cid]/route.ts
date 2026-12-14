import { NextResponse } from 'next/server';
import { withAuthAndParams } from '@/lib/middleware';
import * as shareRepo from '@/lib/storage/shareRepo';
import { getMember } from '@/lib/storage/membershipRepo';
import * as partyRepo from '@/lib/storage/partyRepo';
import { loadCharacterById } from '@/lib/storage/characterRepo';
import { validateEntityId } from '@/lib/validation/core';

type Params = { id: string; cid: string };

export const DELETE = withAuthAndParams<Params>(async (_request, auth, { id: rawCampaignId, cid: rawCharacterId }) => {
  const campaignIdResult = validateEntityId(rawCampaignId, 'id');
  if (!campaignIdResult.valid) {
    return NextResponse.json({ error: campaignIdResult.error.message }, { status: 400 });
  }
  const characterIdResult = validateEntityId(rawCharacterId, 'cid');
  if (!characterIdResult.valid) {
    return NextResponse.json({ error: characterIdResult.error.message }, { status: 400 });
  }
  const campaignId = campaignIdResult.value;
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

    const deleted = await shareRepo.removeShare(campaignId, characterId, auth.userId);
    if (!deleted) {
      return NextResponse.json({ error: 'Share not found' }, { status: 404 });
    }

    void partyRepo.setPartyMemberLeftAt(campaignId, characterId, new Date()).catch(
      (e: unknown) => console.error('Error during party cleanup after unshare:', e)
    );

    return new NextResponse(null, { status: 204 });
  } catch (error) {
    console.error('Error unsharing character:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
});

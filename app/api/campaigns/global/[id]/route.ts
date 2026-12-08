import { NextRequest, NextResponse } from 'next/server';
import * as campaignTemplateRepo from '@/lib/storage/campaignTemplateRepo';
import { requireAdmin } from '@/lib/api-helpers';
import { validateEntityId } from '@/lib/validation/core';

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const errorResponse = await requireAdmin(request);
  if (errorResponse) {
    return errorResponse;
  }

  const idResult = validateEntityId(id, 'id');
  if (!idResult.valid) {
    return NextResponse.json({ error: idResult.error.message }, { status: 400 });
  }

  try {
    const deleted = await campaignTemplateRepo.deleteCampaignTemplate(idResult.value);

    if (!deleted) {
      return NextResponse.json({ error: 'Campaign template not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting global campaign template:', error);
    return NextResponse.json({ error: 'Failed to delete global campaign template' }, { status: 500 });
  }
}

import { Readable } from 'stream';
import { NextResponse } from 'next/server';
import { withAuthAndParams } from '@/lib/middleware';
import { getDatabase } from '@/lib/db';
import { getTemplateMapsBucket, openTemplateMapStream } from '@/lib/gridfs';

type Params = { mapId: string };

export const GET = withAuthAndParams<Params>(async (_request, _auth, { mapId }) => {
  const db = await getDatabase();
  const bucket = getTemplateMapsBucket(db);

  let streamResult: Awaited<ReturnType<typeof openTemplateMapStream>>;
  try {
    streamResult = await openTemplateMapStream(bucket, mapId);
  } catch (err: unknown) {
    const code = err instanceof Error ? (err as Error & { code?: string }).code : undefined;
    if (code === 'NOT_FOUND') {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }
    if (code === 'INVALID_ID') {
      return NextResponse.json({ error: 'Invalid mapId' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }

  return new NextResponse(Readable.toWeb(streamResult.stream) as ReadableStream, {
    status: 200,
    headers: {
      'Content-Type': streamResult.contentType,
      'Cache-Control': 'private, max-age=31536000, immutable',
    },
  });
});

/**
 * @jest-environment node
 */
import { createHash } from 'node:crypto';
import { ObjectId } from 'mongodb';
import {
  getAttachmentsBucket,
  getTemplateMapsBucket,
  uploadAttachment,
  openDownloadStream,
  deleteOrphanedAttachments,
  updateAttachmentStatus,
  upsertTemplateMap,
  listTemplateMapsByModule,
  openTemplateMapStream,
} from '@/lib/gridfs';

function makeBucket(overrides: Record<string, jest.Mock> = {}) {
  return {
    openUploadStreamWithId: jest.fn(),
    openDownloadStream: jest.fn(),
    find: jest.fn(),
    delete: jest.fn(),
    ...overrides,
  } as any;
}

function makeFile(
  name = 'test.jpg',
  type = 'image/jpeg',
  content = 'fake-image-bytes',
): File {
  return new File([content], name, { type });
}

// ─── getAttachmentsBucket ─────────────────────────────────────────────────────

describe('getAttachmentsBucket', () => {
  it('returns a GridFSBucket with bucketName attachments', () => {
    const { GridFSBucket } = jest.requireActual('mongodb');
    const mockDb = {
      collection: jest.fn().mockReturnValue({}),
    } as any;
    const bucket = getAttachmentsBucket(mockDb);
    expect(bucket).toBeInstanceOf(GridFSBucket);
  });
});

// ─── uploadAttachment ─────────────────────────────────────────────────────────

describe('uploadAttachment', () => {
  it('streams file to GridFS and returns hex ObjectId', async () => {
    const finishListeners: Array<() => void> = [];
    const mockStream: any = {
      on: jest.fn((event: string, cb: () => void) => {
        if (event === 'finish') finishListeners.push(cb);
        return mockStream;
      }),
      end: jest.fn(() => {
        finishListeners.forEach((cb) => cb());
      }),
    };

    const bucket = makeBucket({
      openUploadStreamWithId: jest.fn().mockReturnValue(mockStream),
    });

    const file = makeFile();
    const result = await uploadAttachment(bucket, file, 'campaign-abc');

    expect(typeof result).toBe('string');
    expect(result).toHaveLength(24);
    expect(bucket.openUploadStreamWithId).toHaveBeenCalledWith(
      expect.any(ObjectId),
      'test.jpg',
      expect.objectContaining({
        metadata: expect.objectContaining({
          campaignId: 'campaign-abc',
          status: 'pending',
          contentType: 'image/jpeg',
          uploadedAt: expect.any(Date),
        }),
      }),
    );
  });

  it('rejects if the upload stream emits an error', async () => {
    const errorListeners: Array<(err: Error) => void> = [];
    const mockStream: any = {
      on: jest.fn((event: string, cb: (err: Error) => void) => {
        if (event === 'error') errorListeners.push(cb);
        return mockStream;
      }),
      end: jest.fn(() => {
        errorListeners.forEach((cb) => cb(new Error('GridFS error')));
      }),
    };

    const bucket = makeBucket({
      openUploadStreamWithId: jest.fn().mockReturnValue(mockStream),
    });

    await expect(uploadAttachment(bucket, makeFile(), 'campaign-abc')).rejects.toThrow(
      'GridFS error',
    );
  });
});

// ─── openDownloadStream ───────────────────────────────────────────────────────

describe('openDownloadStream', () => {
  const validId = new ObjectId().toHexString();

  it('returns stream, contentType, and campaignId for a valid attachment', async () => {
    const mockStream = { pipe: jest.fn() };
    const bucket = makeBucket({
      find: jest.fn().mockReturnValue({
        toArray: jest.fn().mockResolvedValue([
          {
            _id: new ObjectId(validId),
            metadata: { contentType: 'image/jpeg', campaignId: 'camp-1' },
          },
        ]),
      }),
      openDownloadStream: jest.fn().mockReturnValue(mockStream),
    });

    const result = await openDownloadStream(bucket, validId);
    expect(result.stream).toBe(mockStream);
    expect(result.contentType).toBe('image/jpeg');
    expect(result.campaignId).toBe('camp-1');
  });

  it('throws NOT_FOUND for a non-existent attachment', async () => {
    const bucket = makeBucket({
      find: jest.fn().mockReturnValue({
        toArray: jest.fn().mockResolvedValue([]),
      }),
    });

    await expect(openDownloadStream(bucket, validId)).rejects.toMatchObject({
      code: 'NOT_FOUND',
    });
  });

  it('throws INVALID_ID for a malformed attachmentId', async () => {
    const bucket = makeBucket();
    await expect(openDownloadStream(bucket, 'not-a-valid-id')).rejects.toMatchObject({
      code: 'INVALID_ID',
    });
  });

  it('throws INVALID_ID for a 12-char string (non-hex ObjectId)', async () => {
    const bucket = makeBucket();
    await expect(openDownloadStream(bucket, 'abcdef123456')).rejects.toMatchObject({
      code: 'INVALID_ID',
    });
  });
});

// ─── deleteOrphanedAttachments ────────────────────────────────────────────────

describe('deleteOrphanedAttachments', () => {
  it('deletes orphaned pending files older than threshold', async () => {
    const orphanId = new ObjectId();
    const bucket = makeBucket({
      find: jest.fn().mockReturnValue({
        toArray: jest.fn().mockResolvedValue([{ _id: orphanId }]),
      }),
      delete: jest.fn().mockResolvedValue(undefined),
    });

    await deleteOrphanedAttachments(bucket, 'camp-1');

    expect(bucket.find).toHaveBeenCalledWith(
      expect.objectContaining({
        'metadata.campaignId': 'camp-1',
        'metadata.status': 'pending',
        'metadata.uploadedAt': expect.objectContaining({ $lt: expect.any(Date) }),
      }),
    );
    expect(bucket.delete).toHaveBeenCalledWith(orphanId);
  });

  it('does not call delete when no orphans found', async () => {
    const bucket = makeBucket({
      find: jest.fn().mockReturnValue({
        toArray: jest.fn().mockResolvedValue([]),
      }),
      delete: jest.fn(),
    });

    await deleteOrphanedAttachments(bucket, 'camp-1');
    expect(bucket.delete).not.toHaveBeenCalled();
  });

  it('swallows errors (best-effort sweep)', async () => {
    const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});
    const bucket = makeBucket({
      find: jest.fn().mockReturnValue({
        toArray: jest.fn().mockRejectedValue(new Error('MongoDB timeout')),
      }),
    });

    await expect(deleteOrphanedAttachments(bucket, 'camp-1')).resolves.toBeUndefined();
    expect(consoleError).toHaveBeenCalled();
    consoleError.mockRestore();
  });

  it('uses custom thresholdMs', async () => {
    const bucket = makeBucket({
      find: jest.fn().mockReturnValue({
        toArray: jest.fn().mockResolvedValue([]),
      }),
      delete: jest.fn(),
    });

    const before = Date.now();
    await deleteOrphanedAttachments(bucket, 'camp-1', 1000);
    const after = Date.now();

    const callArg = bucket.find.mock.calls[0][0];
    const threshold: Date = callArg['metadata.uploadedAt'].$lt;
    expect(threshold.getTime()).toBeGreaterThanOrEqual(before - 1000 - 500);
    expect(threshold.getTime()).toBeLessThanOrEqual(after - 1000 + 500);
  });
});

// ─── updateAttachmentStatus ───────────────────────────────────────────────────

describe('updateAttachmentStatus', () => {
  function makeDb(updateOne = jest.fn().mockResolvedValue({ modifiedCount: 1 })) {
    return {
      collection: jest.fn().mockReturnValue({ updateOne }),
    } as any;
  }

  it('updates status in attachments.files collection', async () => {
    const db = makeDb();
    const id = new ObjectId().toHexString();

    await updateAttachmentStatus(db, id, 'active');

    expect(db.collection).toHaveBeenCalledWith('attachments.files');
    expect(db.collection().updateOne).toHaveBeenCalledWith(
      { _id: expect.any(ObjectId) },
      { $set: { 'metadata.status': 'active' } },
    );
  });

  it('throws INVALID_ID for a non-hex string', async () => {
    const db = makeDb();
    await expect(updateAttachmentStatus(db, 'not-an-id', 'active')).rejects.toMatchObject({
      code: 'INVALID_ID',
    });
  });
});

// ─── templateMaps GridFS helpers ──────────────────────────────────────────────

describe('templateMaps GridFS helpers', () => {
  it('returns existing ObjectId when sha256 matches in upsertTemplateMap', async () => {
    const existingId = new ObjectId();
    const data = Buffer.from('same-bytes');
    const sha256 = createHash('sha256').update(data).digest('hex');
    const db = {
      collection: jest.fn().mockReturnValue({
        find: jest.fn().mockReturnValue({
          toArray: jest.fn().mockResolvedValue([
            {
              _id: existingId,
              metadata: { moduleKey: 'veor', filename: 'ch01-map.jpg', sha256 },
            },
          ]),
        }),
      }),
    } as any;

    const id = await upsertTemplateMap(db, {
      moduleKey: 'veor',
      filename: 'ch01-map.jpg',
      contentType: 'image/jpeg',
      data,
    });
    expect(id).toBe(existingId.toHexString());
  });

  it('lists template maps sorted by filename', async () => {
    const id1 = new ObjectId();
    const id2 = new ObjectId();
    const db = {
      collection: jest.fn().mockReturnValue({
        find: jest.fn().mockReturnValue({
          toArray: jest.fn().mockResolvedValue([
            { _id: id2, metadata: { filename: 'ch02-b.png', contentType: 'image/png' } },
            { _id: id1, metadata: { filename: 'ch01-a.jpg', contentType: 'image/jpeg' } },
          ]),
        }),
      }),
    } as any;

    const list = await listTemplateMapsByModule(db, 'veor');
    expect(list.map((m) => m.filename)).toEqual(['ch01-a.jpg', 'ch02-b.png']);
    expect(list[0].id).toBe(id1.toHexString());
  });

  it('opens template map stream and validates mapId', async () => {
    const validId = new ObjectId();
    const fakeStream = { pipe: jest.fn() };
    const bucket = makeBucket({
      find: jest.fn().mockReturnValue({
        toArray: jest.fn().mockResolvedValue([
          { _id: validId, filename: 'ch01.jpg', metadata: { contentType: 'image/jpeg', filename: 'ch01.jpg' } },
        ]),
      }),
      openDownloadStream: jest.fn().mockReturnValue(fakeStream),
    });

    const result = await openTemplateMapStream(bucket, validId.toHexString());
    expect(result).toEqual({ stream: fakeStream, contentType: 'image/jpeg', filename: 'ch01.jpg' });

    await expect(openTemplateMapStream(bucket, 'bad-id')).rejects.toMatchObject({ code: 'INVALID_ID' });

    const emptyBucket = makeBucket({
      find: jest.fn().mockReturnValue({ toArray: jest.fn().mockResolvedValue([]) }),
    });
    await expect(openTemplateMapStream(emptyBucket, validId.toHexString())).rejects.toMatchObject({
      code: 'NOT_FOUND',
    });
    expect(getTemplateMapsBucket).toBeDefined();
  });
});

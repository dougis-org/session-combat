import { createHash } from 'node:crypto';
import { Db, ObjectId, GridFSBucket, GridFSBucketReadStream } from 'mongodb';

export interface TemplateMapMetadata {
  moduleKey: string;
  filename: string;
  contentType: string;
  sha256: string;
  uploadedAt: Date;
}

export interface StoredTemplateMap {
  id: string;
  moduleKey: string;
  filename: string;
  contentType: string;
}

function isHexObjectId(id: string): boolean {
  return /^[0-9a-f]{24}$/i.test(id);
}

export function getAttachmentsBucket(db: Db): GridFSBucket {
  return new GridFSBucket(db, { bucketName: 'attachments' });
}

export function getTemplateMapsBucket(db: Db): GridFSBucket {
  return new GridFSBucket(db, { bucketName: 'templateMaps' });
}

export async function uploadAttachment(
  bucket: GridFSBucket,
  file: File,
  campaignId: string,
): Promise<string> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const id = new ObjectId();

  await new Promise<void>((resolve, reject) => {
    const uploadStream = bucket.openUploadStreamWithId(id, file.name, {
      metadata: {
        campaignId,
        status: 'pending',
        uploadedAt: new Date(),
        contentType: file.type,
      },
    });
    uploadStream.on('error', reject);
    uploadStream.on('finish', resolve);
    uploadStream.end(buffer);
  });

  return id.toHexString();
}

export async function updateAttachmentStatus(
  db: Db,
  attachmentId: string,
  status: string,
): Promise<void> {
  if (!isHexObjectId(attachmentId)) {
    throw Object.assign(new Error('Invalid attachmentId'), { code: 'INVALID_ID' });
  }
  await db
    .collection('attachments.files')
    .updateOne({ _id: new ObjectId(attachmentId) }, { $set: { 'metadata.status': status } });
}

export async function openDownloadStream(
  bucket: GridFSBucket,
  attachmentId: string,
): Promise<{ stream: GridFSBucketReadStream; contentType: string; campaignId: string }> {
  if (!isHexObjectId(attachmentId)) {
    throw Object.assign(new Error('Invalid attachmentId'), { code: 'INVALID_ID' });
  }

  const oid = new ObjectId(attachmentId);
  const files = await bucket.find({ _id: oid }).toArray();

  if (files.length === 0) {
    throw Object.assign(new Error('Attachment not found'), { code: 'NOT_FOUND' });
  }

  const file = files[0];
  const contentType = (file.metadata?.contentType as string) ?? 'application/octet-stream';
  const campaignId = file.metadata?.campaignId as string;

  const stream = bucket.openDownloadStream(oid);
  return { stream, contentType, campaignId };
}

export async function verifyAttachmentCampaign(
  db: Db,
  attachmentId: string,
  campaignId: string,
): Promise<boolean> {
  if (!isHexObjectId(attachmentId)) return false;
  const doc = await db
    .collection('attachments.files')
    .findOne({ _id: new ObjectId(attachmentId), 'metadata.campaignId': campaignId }, { projection: { _id: 1 } });
  return doc !== null;
}

export async function deleteOrphanedAttachments(
  bucket: GridFSBucket,
  campaignId: string,
  thresholdMs: number = 24 * 60 * 60 * 1000,
): Promise<void> {
  try {
    const threshold = new Date(Date.now() - thresholdMs);
    const orphans = await bucket
      .find({
        'metadata.campaignId': campaignId,
        'metadata.status': 'pending',
        'metadata.uploadedAt': { $lt: threshold },
      })
      .toArray();

    for (const orphan of orphans) {
      await bucket.delete(orphan._id);
    }
  } catch (err) {
    console.error('deleteOrphanedAttachments error:', err);
  }
}

export async function upsertTemplateMap(
  db: Db,
  input: { moduleKey: string; filename: string; contentType: string; data: Buffer },
): Promise<string> {
  const sha256 = createHash('sha256').update(input.data).digest('hex');
  const moduleKey = String(input.moduleKey);
  const filename = String(input.filename);
  const filesCol = db.collection('templateMaps.files');
  const candidates = await filesCol
    .find<{ _id: ObjectId; metadata?: TemplateMapMetadata }>({
      'metadata.moduleKey': moduleKey,
    })
    .toArray();
  const existing = candidates.find((doc) => doc.metadata?.filename === filename);

  if (existing && existing.metadata?.sha256 === sha256) {
    return existing._id.toHexString();
  }

  const bucket = getTemplateMapsBucket(db);
  if (existing) {
    await bucket.delete(existing._id);
  }

  const id = new ObjectId();
  await new Promise<void>((resolve, reject) => {
    const uploadStream = bucket.openUploadStreamWithId(id, filename, {
      metadata: {
        moduleKey,
        filename,
        contentType: input.contentType,
        sha256,
        uploadedAt: new Date(),
      } satisfies TemplateMapMetadata,
    });
    uploadStream.on('error', reject);
    uploadStream.on('finish', resolve);
    uploadStream.end(input.data);
  });

  return id.toHexString();
}

export async function listTemplateMapsByModule(
  db: Db,
  moduleKey: string,
): Promise<StoredTemplateMap[]> {
  const filesCol = db.collection('templateMaps.files');
  const docs = await filesCol
    .find<{ _id: ObjectId; filename?: string; metadata?: Partial<TemplateMapMetadata> }>({
      'metadata.moduleKey': moduleKey,
    })
    .toArray();

  return docs
    .map((doc) => ({
      id: doc._id.toHexString(),
      moduleKey,
      filename: doc.metadata?.filename ?? doc.filename ?? '',
      contentType: doc.metadata?.contentType ?? 'application/octet-stream',
    }))
    .filter((m) => m.filename.length > 0)
    .sort((a, b) => a.filename.localeCompare(b.filename));
}

export async function openTemplateMapStream(
  bucket: GridFSBucket,
  mapId: string,
): Promise<{ stream: GridFSBucketReadStream; contentType: string; filename: string }> {
  if (!isHexObjectId(mapId)) {
    throw Object.assign(new Error('Invalid mapId'), { code: 'INVALID_ID' });
  }

  const oid = new ObjectId(mapId);
  const files = await bucket.find({ _id: oid }).toArray();

  if (files.length === 0) {
    throw Object.assign(new Error('Template map not found'), { code: 'NOT_FOUND' });
  }

  const file = files[0];
  const contentType = (file.metadata?.contentType as string) ?? 'application/octet-stream';
  const filename = (file.metadata?.filename as string) ?? file.filename ?? 'map';

  const stream = bucket.openDownloadStream(oid);
  return { stream, contentType, filename };
}

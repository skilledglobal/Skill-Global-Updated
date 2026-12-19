import { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } from '@aws-sdk/client-s3';
import { config } from '../config/env.js';

// S3-compatible storage for CV files (Backblaze B2, Cloudflare R2, AWS S3, ...).
// Optional: when it is not configured the app keeps CV files in MongoDB, as before.
const { endpoint, region, bucket, keyId, appKey } = config.storage;
const enabled = Boolean(endpoint && bucket && keyId && appKey);

let client = null;
function getClient() {
  if (!client) {
    client = new S3Client({
      endpoint,
      region,
      credentials: { accessKeyId: keyId, secretAccessKey: appKey },
      forcePathStyle: true
    });
  }
  return client;
}

export function isStorageEnabled() {
  return enabled;
}

export async function putResume(key, buffer, contentType) {
  await getClient().send(
    new PutObjectCommand({ Bucket: bucket, Key: key, Body: buffer, ContentType: contentType })
  );
}

export async function getResume(key) {
  const result = await getClient().send(new GetObjectCommand({ Bucket: bucket, Key: key }));
  return Buffer.from(await result.Body.transformToByteArray());
}

export async function deleteResume(key) {
  await getClient().send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
}

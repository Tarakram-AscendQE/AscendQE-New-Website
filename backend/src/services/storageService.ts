// Article image storage, in order of preference:
//   1. S3-compatible object storage when STORAGE_* is configured (Cloudflare R2 or AWS S3; only env values change);
//   2. the MySQL database (table blog_images) when DB_* is configured, which survives GoDaddy redeploys;
//   3. local disk otherwise (development without a database; wiped on every GoDaddy deploy).
import fs from 'node:fs';
import https from 'node:https';
import path from 'node:path';
import { pool } from '../config/database.js';
import { config } from '../config/index.js';
import { buildSigV4Authorization, sha256Hex } from './awsSignature.js';
import { articleImageFilenames, insertImage, type ImageDb } from './imageDbStore.js';

export function isObjectStorageConfigured(): boolean {
  const { endpoint, bucket, accessKeyId, secretAccessKey, publicUrl } = config.storage;
  return Boolean(endpoint && bucket && accessKeyId && secretAccessKey && publicUrl);
}

function putObject(key: string, body: Buffer, contentType: string): Promise<void> {
  const { endpoint, region, bucket, accessKeyId, secretAccessKey } = config.storage;
  // Path-style URL (https://<endpoint>/<bucket>/<key>) works for both R2 and S3.
  const url = new URL(`${endpoint.replace(/\/+$/, '')}/${bucket}/${key}`);
  const amzDate = new Date().toISOString().replace(/[:-]|\.\d{3}/g, '');
  const payloadHash = sha256Hex(body);

  const headers: Record<string, string> = {
    'cache-control': 'public, max-age=31536000, immutable',
    'content-type': contentType,
    host: url.host,
    'x-amz-content-sha256': payloadHash,
    'x-amz-date': amzDate,
  };
  const authorization = buildSigV4Authorization({
    method: 'PUT',
    canonicalUri: url.pathname,
    headers,
    payloadHash,
    region,
    service: 's3',
    accessKeyId,
    secretAccessKey,
    amzDate,
  });

  return new Promise((resolve, reject) => {
    const req = https.request(
      url,
      { method: 'PUT', headers: { ...headers, authorization, 'content-length': body.length } },
      (res) => {
        let responseBody = '';
        res.on('data', (chunk) => (responseBody += chunk));
        res.on('end', () => {
          if (res.statusCode && res.statusCode >= 200 && res.statusCode < 300) {
            resolve();
          } else {
            console.error(`[Storage] Upload failed (${res.statusCode}): ${responseBody.slice(0, 500)}`);
            reject(new Error(`Image storage rejected the upload (HTTP ${res.statusCode}).`));
          }
        });
      }
    );
    req.on('error', reject);
    req.end(body);
  });
}

/**
 * Stores an article image and returns the public URL to save in the article. With a database configured, a
 * database error is thrown rather than falling back to disk (a disk copy would vanish on the next deploy).
 */
export async function saveBlogImage(
  buffer: Buffer,
  filename: string,
  contentType: string,
  db: ImageDb | null = pool
): Promise<string> {
  if (isObjectStorageConfigured()) {
    const key = `blogs/${filename}`;
    await putObject(key, buffer, contentType);
    return `${config.storage.publicUrl.replace(/\/+$/, '')}/${key}`;
  }

  if (db) {
    await insertImage(db, filename, contentType, buffer);
    return `${config.uploads.baseUrl}/${filename}`;
  }

  await fs.promises.mkdir(config.uploads.dir, { recursive: true });
  await fs.promises.writeFile(path.join(config.uploads.dir, filename), buffer);
  return `${config.uploads.baseUrl}/${filename}`;
}

/** Deletes the images on local disk that an article uses (cover + inline). Object-storage images are kept. */
export async function deleteLocalArticleImages(coverImageUrl: string | null, content: string): Promise<number> {
  let deleted = 0;
  for (const filename of articleImageFilenames(coverImageUrl, content)) {
    try {
      await fs.promises.unlink(path.join(config.uploads.dir, filename));
      deleted++;
    } catch {
      // Already gone (e.g. after a redeploy) or never stored locally.
    }
  }
  return deleted;
}

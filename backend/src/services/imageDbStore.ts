// Article images stored in MySQL (table blog_images). GoDaddy rebuilds the server's disk on every deploy, so
// images written to disk are lost; rows in the database are not. Images keep their /uploads/blogs/<name> URLs.
import fs from 'node:fs';
import path from 'node:path';
import type { Pool, ResultSetHeader, RowDataPacket } from 'mysql2/promise';

/** The part of a mysql2 pool this module needs (a fake in tests). */
export type ImageDb = Pick<Pool, 'execute'>;

export interface StoredImage {
  contentType: string;
  size: number;
  data: Buffer;
}

export interface ImportResult {
  imported: number;
  skipped: number;
  refused: string[];
  failed: string[];
}

/** A plain file name: no slashes, no "..", no leading dot. */
export const IMAGE_NAME_PATTERN = /^[\w-][\w.-]{0,254}$/;

/** Image file names an article uses (cover and inline), from their /uploads/blogs/ URLs. */
const ARTICLE_IMAGE_PATTERN = /\/uploads\/blogs\/([\w.-]+\.(?:png|jpe?g|webp|gif|svg))/gi;

export function articleImageFilenames(coverImageUrl: string | null, content: string): string[] {
  const filenames = new Set<string>();
  for (const source of [coverImageUrl ?? '', content]) {
    for (const match of source.matchAll(ARTICLE_IMAGE_PATTERN)) filenames.add(path.basename(match[1]));
  }
  return [...filenames];
}

/**
 * The image type from the file's first bytes (never from its name). Only PNG, JPEG, GIF and WebP are accepted;
 * SVG and everything else return null (SVG can carry script).
 */
export function detectImageType(data: Buffer): string | null {
  const startsWith = (bytes: number[], offset = 0) => bytes.every((byte, i) => data[offset + i] === byte);
  if (startsWith([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return 'image/png';
  if (startsWith([0xff, 0xd8, 0xff])) return 'image/jpeg';
  if (startsWith([0x47, 0x49, 0x46, 0x38]) && (data[4] === 0x37 || data[4] === 0x39) && data[5] === 0x61) {
    return 'image/gif';
  }
  if (startsWith([0x52, 0x49, 0x46, 0x46]) && startsWith([0x57, 0x45, 0x42, 0x50], 8)) return 'image/webp';
  return null;
}

/** MySQL refused the row because it is larger than max_allowed_packet. */
export function isPacketTooLarge(err: unknown): boolean {
  const { code, errno } = (err ?? {}) as { code?: string; errno?: number };
  return code === 'ER_NET_PACKET_TOO_LARGE' || errno === 1153;
}

export async function insertImage(db: ImageDb, filename: string, contentType: string, data: Buffer): Promise<void> {
  await db.execute('INSERT INTO blog_images (filename, content_type, size, data) VALUES (?, ?, ?, ?)', [
    filename,
    contentType,
    data.length,
    data,
  ]);
}

export async function findImage(db: ImageDb, filename: string): Promise<StoredImage | null> {
  const [rows] = await db.execute<RowDataPacket[]>(
    'SELECT content_type, size, data FROM blog_images WHERE filename = ? LIMIT 1',
    [filename]
  );
  const row = rows[0];
  if (!row) return null;
  return { contentType: String(row.content_type), size: Number(row.size), data: row.data as Buffer };
}

async function imageExists(db: ImageDb, filename: string): Promise<boolean> {
  const [rows] = await db.execute<RowDataPacket[]>('SELECT 1 FROM blog_images WHERE filename = ? LIMIT 1', [filename]);
  return rows.length > 0;
}

/** LIKE pattern matching the image's URL anywhere in a column (`_` and `%` in names are literal). */
function urlLikePattern(filename: string): string {
  return `%/uploads/blogs/${filename.replace(/[\\%_]/g, (char) => `\\${char}`)}%`;
}

/**
 * Deletes the rows of the given images, except those another article still uses (an image URL can be copied
 * into a second article). Call after the article itself is deleted. Returns the number of rows removed.
 */
export async function deleteUnusedImages(db: ImageDb, filenames: string[]): Promise<number> {
  let deleted = 0;
  for (const filename of filenames) {
    const pattern = urlLikePattern(filename);
    const [users] = await db.execute<RowDataPacket[]>(
      'SELECT 1 FROM blogs WHERE cover_image_url LIKE ? OR content LIKE ? LIMIT 1',
      [pattern, pattern]
    );
    if (users.length) continue;
    const [result] = await db.execute<ResultSetHeader>('DELETE FROM blog_images WHERE filename = ?', [filename]);
    deleted += result.affectedRows;
  }
  return deleted;
}

/**
 * Copies the image files in `dir` into blog_images. Names already stored are skipped, so it is safe to run
 * repeatedly. Files are only read, never changed or deleted. Non-images and SVGs are refused.
 */
export async function importImagesFromDir(
  db: ImageDb,
  dir: string,
  { dryRun = false }: { dryRun?: boolean } = {}
): Promise<ImportResult> {
  const result: ImportResult = { imported: 0, skipped: 0, refused: [], failed: [] };
  let entries: fs.Dirent[];
  try {
    entries = await fs.promises.readdir(dir, { withFileTypes: true });
  } catch {
    return result; // no upload folder: nothing to import
  }

  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const filename = entry.name;
    if (!IMAGE_NAME_PATTERN.test(filename)) {
      result.refused.push(filename);
      continue;
    }
    const data = await fs.promises.readFile(path.join(dir, filename));
    const contentType = detectImageType(data);
    if (!contentType) {
      result.refused.push(filename);
      continue;
    }
    if (await imageExists(db, filename)) {
      result.skipped++;
      continue;
    }
    if (dryRun) {
      result.imported++;
      continue;
    }
    try {
      await insertImage(db, filename, contentType, data);
      result.imported++;
    } catch (err) {
      console.error(`[Images] Could not import ${filename}:`, err instanceof Error ? err.message : err);
      result.failed.push(filename);
    }
  }
  return result;
}

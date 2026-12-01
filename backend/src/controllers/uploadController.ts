// Article image uploads (studio only): R2/S3 when configured, else the database, else local disk.
import path from 'node:path';
import type { Request, RequestHandler, Response } from 'express';
import multer from 'multer';
import { pool } from '../config/database.js';
import { detectImageType, isPacketTooLarge, type ImageDb } from '../services/imageDbStore.js';
import { saveBlogImage } from '../services/storageService.js';
import { sendJson, sendServerError } from './respond.js';

const IMAGE_TYPES = /^(jpe?g|png|webp|gif)$/i;
const ONLY_IMAGES = 'Only image files (JPEG, PNG, WebP, GIF) are allowed.';
/** mysql2 error codes meaning the database could not be reached. */
const UNREACHABLE_CODES = new Set(['ECONNREFUSED', 'ETIMEDOUT', 'ENOTFOUND', 'PROTOCOL_CONNECTION_LOST']);

/** Unique, URL-safe file name: blog_<timestamp>_<random>[_<original name>]<ext> */
function buildImageFilename(extension: string, originalName = ''): string {
  const safeName = path
    .basename(originalName, path.extname(originalName))
    .replace(/[^\w-]/g, '')
    .slice(0, 60);
  const unique = `${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
  return `blog_${unique}${safeName ? `_${safeName}` : ''}${extension}`;
}

/** Images in memory (max 15 MB); saveBlogImage decides where they are stored. */
export const imageUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const extension = path.extname(file.originalname).slice(1);
    const mimeSubtype = file.mimetype.split('/')[1] ?? '';
    if (IMAGE_TYPES.test(extension) && IMAGE_TYPES.test(mimeSubtype)) cb(null, true);
    else cb(new Error(ONLY_IMAGES));
  },
});

/** POST /api/upload handler (requireAuth, multipart field "image"); the database is injectable for tests. */
export function createUploadHandler(getDb: () => ImageDb | null): RequestHandler {
  return async (req: Request, res: Response): Promise<void> => {
    if (!req.file) {
      sendJson(res, 422, false, 'No image file was uploaded.');
      return;
    }
    // The real type comes from the file's first bytes, not from its name or the browser's claim.
    const contentType = detectImageType(req.file.buffer);
    if (!contentType) {
      sendJson(res, 422, false, ONLY_IMAGES);
      return;
    }
    try {
      const extension = path.extname(req.file.originalname).toLowerCase() || '.png';
      const filename = buildImageFilename(extension, req.file.originalname);
      const url = await saveBlogImage(req.file.buffer, filename, contentType, getDb());
      sendJson(res, 200, true, 'Image uploaded.', { url, filename });
    } catch (err) {
      if (isPacketTooLarge(err)) {
        console.warn('[Upload] Image larger than the database max_allowed_packet:', req.file.size, 'bytes');
        sendJson(res, 413, false, 'This image is too large for image storage. Please upload a smaller image.');
      } else if (UNREACHABLE_CODES.has(String((err as { code?: string } | null)?.code))) {
        console.error('[Upload] Image storage (database) is unreachable:', err instanceof Error ? err.message : err);
        sendJson(res, 503, false, 'Image storage is unavailable right now. Please try again shortly.');
      } else {
        sendServerError(res, 'Upload', err, 'Image upload failed.');
      }
    }
  };
}

export const uploadImage = createUploadHandler(() => pool);

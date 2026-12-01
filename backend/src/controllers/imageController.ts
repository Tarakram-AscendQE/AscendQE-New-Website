// Article images at /uploads/blogs/<name>: served from the database (blog_images) first, then from local disk
// (the images committed with the site, and uploads from development without a database).
import express, { type Express, type RequestHandler } from 'express';
import { config } from '../config/index.js';
import { findImage, IMAGE_NAME_PATTERN, type ImageDb } from '../services/imageDbStore.js';
import { sendJson } from './respond.js';

/** GET/HEAD /uploads/blogs/:name from the database; anything not stored there goes on to the disk handler. */
export function createBlogImageHandler(getDb: () => ImageDb | null): RequestHandler {
  return async (req, res, next) => {
    const { name } = req.params;
    if (!IMAGE_NAME_PATTERN.test(name)) {
      sendJson(res, 404, false, 'Not Found');
      return;
    }
    const db = getDb();
    if (!db) {
      next();
      return;
    }

    let image;
    try {
      image = await findImage(db, name);
    } catch (err) {
      // Database unreachable: the disk copy (if any) is still better than an error.
      console.warn('[Images] Database lookup failed:', err instanceof Error ? err.message : err);
    }
    if (!image) {
      next();
      return;
    }

    res.set({
      'Content-Type': image.contentType,
      'Content-Length': String(image.data.length),
      // File names are unique and never reused, so a stored image never changes.
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff',
    });
    res.status(200).end(req.method === 'HEAD' ? undefined : image.data);
  };
}

/**
 * Registers the image routes: database first, then the disk folder (missing images are a plain 404).
 * Disk responses revalidate every time (ETag → 304), so a file replaced under the same name shows at once.
 */
export function mountBlogImageRoutes(app: Express, getDb: () => ImageDb | null): void {
  app.get(`${config.uploads.baseUrl}/:name`, createBlogImageHandler(getDb));
  app.use(
    config.uploads.baseUrl,
    express.static(config.uploads.dir, {
      index: false,
      redirect: false,
      fallthrough: false,
      setHeaders: (res) => res.setHeader('Cache-Control', 'no-cache'),
    })
  );
}

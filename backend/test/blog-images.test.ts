// Article images in the database: upload, serving, refusals, disk fallback, delete clean-up, size errors, import.
import { TEST_UPLOAD_DIR } from './env.js';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import type { AddressInfo } from 'node:net';
import path from 'node:path';
import { after, beforeEach, describe, test } from 'node:test';
import express, { type Express } from 'express';
import { pool } from '../src/config/database.js';
import { mountBlogImageRoutes } from '../src/controllers/imageController.js';
import { createUploadHandler, imageUpload } from '../src/controllers/uploadController.js';
import { errorHandler } from '../src/middleware/errorHandler.js';
import {
  articleImageFilenames,
  deleteUnusedImages,
  detectImageType,
  importImagesFromDir,
} from '../src/services/imageDbStore.js';
import { FakeDb } from './fake-db.js';

const PNG = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  Buffer.from('png-body'),
  Buffer.from([0, 1, 2, 255]),
]);
const JPEG = Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.from('jpeg-body')]);
const GIF = Buffer.from('GIF89a-gif-body');
const WEBP = Buffer.concat([Buffer.from('RIFF'), Buffer.from([1, 0, 0, 0]), Buffer.from('WEBPVP8 body')]);
const SVG = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>');

let db: FakeDb;

beforeEach(() => {
  db = new FakeDb();
  fs.rmSync(TEST_UPLOAD_DIR, { recursive: true, force: true });
  fs.mkdirSync(TEST_UPLOAD_DIR, { recursive: true });
});

after(() => fs.rmSync(TEST_UPLOAD_DIR, { recursive: true, force: true }));

/** Starts the app on a free port, runs `use`, then closes it. */
async function withServer(app: Express, use: (base: string) => Promise<void>): Promise<void> {
  const server = app.listen(0);
  await new Promise<void>((resolve) => server.once('listening', resolve));
  try {
    await use(`http://127.0.0.1:${(server.address() as AddressInfo).port}`);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

function uploadApp(): Express {
  const app = express();
  app.post(
    '/api/upload',
    imageUpload.single('image'),
    createUploadHandler(() => db.asImageDb())
  );
  app.use(errorHandler);
  return app;
}

function imageApp(withDb = true): Express {
  const app = express();
  mountBlogImageRoutes(app, () => (withDb ? db.asImageDb() : null));
  app.use(errorHandler);
  return app;
}

function imageForm(data: Buffer, name: string, type: string): FormData {
  const form = new FormData();
  form.append('image', new Blob([new Uint8Array(data)], { type }), name);
  return form;
}

test('the test run never reaches a real database', () => {
  assert.equal(pool, null);
});

describe('detectImageType', () => {
  test('recognises PNG, JPEG, GIF and WebP from their first bytes', () => {
    assert.equal(detectImageType(PNG), 'image/png');
    assert.equal(detectImageType(JPEG), 'image/jpeg');
    assert.equal(detectImageType(GIF), 'image/gif');
    assert.equal(detectImageType(WEBP), 'image/webp');
  });
  test('refuses SVG and other content', () => {
    assert.equal(detectImageType(SVG), null);
    assert.equal(detectImageType(Buffer.from('hello')), null);
    assert.equal(detectImageType(Buffer.alloc(0)), null);
  });
});

describe('upload', () => {
  test('stores the image as a database row, writes no file, and returns the usual URL', async () => {
    await withServer(uploadApp(), async (base) => {
      const res = await fetch(`${base}/api/upload`, {
        method: 'POST',
        body: imageForm(PNG, 'My Cover.png', 'image/png'),
      });
      assert.equal(res.status, 200);
      const body = (await res.json()) as { data: { url: string; filename: string } };
      assert.match(body.data.url, /^\/uploads\/blogs\/blog_\d+_[a-z0-9]{5}_MyCover\.png$/);
      assert.equal(body.data.url, `/uploads/blogs/${body.data.filename}`);

      const row = db.images.get(body.data.filename);
      assert.ok(row, 'row stored');
      assert.equal(row.content_type, 'image/png');
      assert.equal(row.size, PNG.length);
      assert.deepEqual(row.data, PNG);
      assert.deepEqual(fs.readdirSync(TEST_UPLOAD_DIR), [], 'no file written to disk');
    });
  });

  test('refuses an SVG named and labelled as PNG (checks the real bytes)', async () => {
    await withServer(uploadApp(), async (base) => {
      const res = await fetch(`${base}/api/upload`, { method: 'POST', body: imageForm(SVG, 'logo.png', 'image/png') });
      assert.equal(res.status, 422);
      assert.equal(db.images.size, 0);
    });
  });

  test('refuses an .svg file name', async () => {
    await withServer(uploadApp(), async (base) => {
      const res = await fetch(`${base}/api/upload`, {
        method: 'POST',
        body: imageForm(SVG, 'logo.svg', 'image/svg+xml'),
      });
      assert.equal(res.status, 422);
      assert.equal(db.images.size, 0);
    });
  });

  test('a packet-too-large database error becomes 413', async () => {
    db.insertError = Object.assign(new Error("Got a packet bigger than 'max_allowed_packet' bytes"), {
      code: 'ER_NET_PACKET_TOO_LARGE',
      errno: 1153,
    });
    await withServer(uploadApp(), async (base) => {
      const res = await fetch(`${base}/api/upload`, { method: 'POST', body: imageForm(JPEG, 'big.jpg', 'image/jpeg') });
      assert.equal(res.status, 413);
      const body = (await res.json()) as { success: boolean; message: string };
      assert.equal(body.success, false);
      assert.match(body.message, /too large/);
    });
  });

  test('an unreachable database becomes 503, not a disk write', async () => {
    db.insertError = Object.assign(new Error('connect ECONNREFUSED'), { code: 'ECONNREFUSED' });
    await withServer(uploadApp(), async (base) => {
      const res = await fetch(`${base}/api/upload`, { method: 'POST', body: imageForm(PNG, 'a.png', 'image/png') });
      assert.equal(res.status, 503);
      assert.deepEqual(fs.readdirSync(TEST_UPLOAD_DIR), []);
    });
  });
});

describe('serving /uploads/blogs/:name', () => {
  test('GET returns the stored bytes with the right headers', async () => {
    db.images.set('blog_1_abcde_cover.png', { content_type: 'image/png', size: PNG.length, data: PNG });
    await withServer(imageApp(), async (base) => {
      const res = await fetch(`${base}/uploads/blogs/blog_1_abcde_cover.png`);
      assert.equal(res.status, 200);
      assert.equal(res.headers.get('content-type'), 'image/png');
      assert.equal(res.headers.get('content-length'), String(PNG.length));
      assert.equal(res.headers.get('cache-control'), 'public, max-age=31536000, immutable');
      assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
      assert.deepEqual(Buffer.from(await res.arrayBuffer()), PNG);
    });
  });

  test('HEAD returns the headers without a body', async () => {
    db.images.set('blog_1_abcde_cover.png', { content_type: 'image/png', size: PNG.length, data: PNG });
    await withServer(imageApp(), async (base) => {
      const res = await fetch(`${base}/uploads/blogs/blog_1_abcde_cover.png`, { method: 'HEAD' });
      assert.equal(res.status, 200);
      assert.equal(res.headers.get('content-type'), 'image/png');
      assert.equal(res.headers.get('content-length'), String(PNG.length));
      assert.equal((await res.arrayBuffer()).byteLength, 0);
    });
  });

  test('a name in neither the database nor on disk is 404', async () => {
    await withServer(imageApp(), async (base) => {
      const res = await fetch(`${base}/uploads/blogs/blog_9_zzzzz_missing.png`);
      assert.equal(res.status, 404);
    });
  });

  test('refuses path tricks and hidden names', async () => {
    fs.writeFileSync(path.join(TEST_UPLOAD_DIR, '.hidden.png'), PNG);
    db.images.set('.hidden.png', { content_type: 'image/png', size: PNG.length, data: PNG });
    await withServer(imageApp(), async (base) => {
      for (const name of ['..%2Fx.png', '.hidden.png', '..%2F..%2Fpackage.json', '%2E%2E%2Fenv']) {
        const res = await fetch(`${base}/uploads/blogs/${name}`);
        assert.equal(res.status, 404, name);
        assert.notEqual(res.headers.get('content-type'), 'image/png', name);
      }
    });
    assert.ok(!db.statements.some((sql) => sql.startsWith('SELECT content_type')), 'refused before any query');
  });

  test('falls back to a file that exists only on disk', async () => {
    fs.writeFileSync(path.join(TEST_UPLOAD_DIR, 'blog_2_fghij_old.jpeg'), JPEG);
    for (const withDb of [true, false]) {
      await withServer(imageApp(withDb), async (base) => {
        const res = await fetch(`${base}/uploads/blogs/blog_2_fghij_old.jpeg`);
        assert.equal(res.status, 200);
        assert.deepEqual(Buffer.from(await res.arrayBuffer()), JPEG);
      });
    }
  });
});

describe('deleting an article', () => {
  test('finds the cover and inline images it uses', () => {
    const content = JSON.stringify({
      type: 'doc',
      content: [{ type: 'image', attrs: { src: '/uploads/blogs/blog_4_bbbbb_figure.png' } }],
    });
    assert.deepEqual(articleImageFilenames('/uploads/blogs/blog_3_aaaaa_cover.png', content).sort(), [
      'blog_3_aaaaa_cover.png',
      'blog_4_bbbbb_figure.png',
    ]);
    assert.deepEqual(articleImageFilenames(null, '{"type":"doc","content":[]}'), []);
  });

  test('removes its image rows, but keeps images another article still uses', async () => {
    for (const name of ['blog_3_aaaaa_cover.png', 'blog_4_bbbbb_figure.png', 'blog_5_ccccc_other.png']) {
      db.images.set(name, { content_type: 'image/png', size: PNG.length, data: PNG });
    }
    // Another article (still in the database) reuses the figure.
    db.articles.push({
      cover_image_url: '/uploads/blogs/blog_5_ccccc_other.png',
      content: '{"attrs":{"src":"/uploads/blogs/blog_4_bbbbb_figure.png"}}',
    });

    const deleted = await deleteUnusedImages(db.asImageDb(), ['blog_3_aaaaa_cover.png', 'blog_4_bbbbb_figure.png']);
    assert.equal(deleted, 1);
    assert.deepEqual([...db.images.keys()].sort(), ['blog_4_bbbbb_figure.png', 'blog_5_ccccc_other.png']);
  });

  test('an underscore in a name is not a LIKE wildcard', async () => {
    db.images.set('blog_6_ddddd_a_b.png', { content_type: 'image/png', size: PNG.length, data: PNG });
    db.articles.push({ cover_image_url: '/uploads/blogs/blog_6_ddddd_aXb.png', content: '' });
    assert.equal(await deleteUnusedImages(db.asImageDb(), ['blog_6_ddddd_a_b.png']), 1);
  });
});

describe('importImagesFromDir', () => {
  test('imports images once, skips duplicates, refuses non-images, never touches files', async () => {
    fs.writeFileSync(path.join(TEST_UPLOAD_DIR, 'blog_7_eeeee_one.png'), PNG);
    fs.writeFileSync(path.join(TEST_UPLOAD_DIR, 'blog_8_fffff_two.webp'), WEBP);
    fs.writeFileSync(path.join(TEST_UPLOAD_DIR, 'logo.svg'), SVG);
    fs.writeFileSync(path.join(TEST_UPLOAD_DIR, '.hidden.png'), PNG);
    const before = fs.readdirSync(TEST_UPLOAD_DIR).sort();

    const dry = await importImagesFromDir(db.asImageDb(), TEST_UPLOAD_DIR, { dryRun: true });
    assert.equal(dry.imported, 2);
    assert.equal(db.images.size, 0, 'dry run writes nothing');

    const first = await importImagesFromDir(db.asImageDb(), TEST_UPLOAD_DIR);
    assert.equal(first.imported, 2);
    assert.equal(first.skipped, 0);
    assert.deepEqual(first.refused.sort(), ['.hidden.png', 'logo.svg']);
    assert.equal(db.images.get('blog_8_fffff_two.webp')?.content_type, 'image/webp');
    assert.deepEqual(db.images.get('blog_7_eeeee_one.png')?.data, PNG);

    const second = await importImagesFromDir(db.asImageDb(), TEST_UPLOAD_DIR);
    assert.equal(second.imported, 0);
    assert.equal(second.skipped, 2);
    assert.deepEqual(fs.readdirSync(TEST_UPLOAD_DIR).sort(), before, 'files left as they were');
  });

  test('a missing folder imports nothing', async () => {
    const result = await importImagesFromDir(db.asImageDb(), path.join(TEST_UPLOAD_DIR, 'nope'));
    assert.deepEqual(result, { imported: 0, skipped: 0, refused: [], failed: [] });
  });
});

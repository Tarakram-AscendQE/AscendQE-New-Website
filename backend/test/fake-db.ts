// In-memory stand-in for the mysql2 pool: understands only the SQL that imageDbStore sends.
import type { ImageDb } from '../src/services/imageDbStore.js';

interface ImageRow {
  content_type: string;
  size: number;
  data: Buffer;
}

interface ArticleRow {
  cover_image_url: string | null;
  content: string;
}

/** SQL LIKE (with `\` escapes) → RegExp. */
function likeToRegExp(pattern: string): RegExp {
  let source = '';
  for (let i = 0; i < pattern.length; i++) {
    const char = pattern[i];
    if (char === '\\') source += pattern[++i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    else if (char === '%') source += '.*';
    else if (char === '_') source += '.';
    else source += char.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }
  return new RegExp(`^${source}$`, 's');
}

export class FakeDb {
  images = new Map<string, ImageRow>();
  articles: ArticleRow[] = [];
  /** Thrown by the next INSERT (e.g. a packet-too-large error). */
  insertError: unknown = null;
  statements: string[] = [];

  async execute(sql: string, values: unknown[] = []): Promise<[unknown, unknown]> {
    this.statements.push(sql);
    const [first, second] = values;
    if (sql.startsWith('INSERT INTO blog_images')) {
      if (this.insertError) {
        const err = this.insertError;
        this.insertError = null;
        throw err;
      }
      const [filename, contentType, size, data] = values as [string, string, number, Buffer];
      if (this.images.has(filename)) throw Object.assign(new Error('Duplicate entry'), { code: 'ER_DUP_ENTRY' });
      this.images.set(filename, { content_type: contentType, size, data: Buffer.from(data) });
      return [{ affectedRows: 1 }, []];
    }
    if (sql.startsWith('SELECT content_type, size, data FROM blog_images')) {
      const row = this.images.get(String(first));
      return [row ? [row] : [], []];
    }
    if (sql.startsWith('SELECT 1 FROM blog_images')) {
      return [this.images.has(String(first)) ? [{ 1: 1 }] : [], []];
    }
    if (sql.startsWith('SELECT 1 FROM blogs')) {
      const cover = likeToRegExp(String(first));
      const content = likeToRegExp(String(second));
      const used = this.articles.some((a) => cover.test(a.cover_image_url ?? '') || content.test(a.content));
      return [used ? [{ 1: 1 }] : [], []];
    }
    if (sql.startsWith('DELETE FROM blog_images')) {
      return [{ affectedRows: this.images.delete(String(first)) ? 1 : 0 }, []];
    }
    throw new Error(`FakeDb: unexpected SQL: ${sql}`);
  }

  asImageDb(): ImageDb {
    return this as unknown as ImageDb;
  }
}

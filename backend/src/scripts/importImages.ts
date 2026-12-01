// One-off import of article images on disk into the database (table blog_images).
//   npm run images:import                      (from backend/ or the repo root)
//   npm run images:import -- --dry-run         (report only, writes nothing)
//   npm run images:import -- --dir <folder>    (another folder; default is the upload folder)
// Names already in the database are skipped, so it is safe to run twice. Files are never changed or deleted.
// The server also runs this import on every start.
import path from 'node:path';
import { ensureSchema, pool } from '../config/database.js';
import { config } from '../config/index.js';
import { importImagesFromDir } from '../services/imageDbStore.js';

function argumentValue(flag: string): string | undefined {
  const index = process.argv.indexOf(flag);
  return index >= 0 ? process.argv[index + 1] : undefined;
}

async function main(): Promise<number> {
  if (!pool) {
    console.error('DB_HOST / DB_USER are not set: there is no database to import into.');
    return 1;
  }
  const dryRun = process.argv.includes('--dry-run');
  const dirArgument = argumentValue('--dir');
  const dir = dirArgument ? path.resolve(dirArgument) : config.uploads.dir;

  console.warn(`${dryRun ? '[dry run] ' : ''}Importing images from ${dir} into ${config.database.name}.blog_images`);
  try {
    await ensureSchema(pool);
    const result = await importImagesFromDir(pool, dir, { dryRun });
    console.warn(`${dryRun ? 'Would import' : 'Imported'}: ${result.imported}`);
    console.warn(`Skipped (already stored): ${result.skipped}`);
    if (result.refused.length) console.warn(`Not images (left alone): ${result.refused.join(', ')}`);
    if (result.failed.length) console.error(`Failed: ${result.failed.join(', ')}`);
    return result.failed.length ? 1 : 0;
  } finally {
    await pool.end();
  }
}

main().then(
  (code) => process.exit(code),
  (err: unknown) => {
    console.error('Image import failed:', err instanceof Error ? err.message : err);
    process.exit(1);
  }
);

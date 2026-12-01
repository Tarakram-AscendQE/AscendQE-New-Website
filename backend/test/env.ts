// Test environment, imported first by every test file (before any backend module reads its config):
// no real database, object storage or email, and uploads go to a throwaway folder.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export const TEST_UPLOAD_DIR = fs.mkdtempSync(path.join(os.tmpdir(), 'aq-uploads-'));

// Set to empty so backend/.env (loaded by the config) cannot fill them in: dotenv never overrides a set variable.
for (const name of [
  'DB_HOST',
  'DB_USER',
  'DB_PASSWORD',
  'DB_NAME',
  'STORAGE_ENDPOINT',
  'STORAGE_BUCKET',
  'STORAGE_ACCESS_KEY_ID',
  'STORAGE_SECRET_ACCESS_KEY',
  'STORAGE_PUBLIC_URL',
  'AWS_ACCESS_KEY_ID',
  'AWS_SECRET_ACCESS_KEY',
]) {
  process.env[name] = '';
}
process.env.UPLOAD_DIR = TEST_UPLOAD_DIR;
process.env.JWT_SECRET = 'test-only-secret';

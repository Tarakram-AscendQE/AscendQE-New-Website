// Trailing-slash redirects must stay on this site (no open redirect through `//host/` or `/\host/`).
import './env.js';
import assert from 'node:assert/strict';
import http from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, describe, test } from 'node:test';
import express from 'express';
import { siteRouter } from '../src/routes/siteRoutes.js';

let server: http.Server;

before(async () => {
  server = express().use(siteRouter).listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
});

after(() => server.close());

/** Raw request: fetch() would normalise the path before sending it. */
function location(path: string): Promise<string | undefined> {
  const { port } = server.address() as AddressInfo;
  return new Promise((resolve, reject) => {
    http
      .get({ host: '127.0.0.1', port, path, agent: false }, (res) => {
        res.resume();
        resolve(res.headers.location);
      })
      .on('error', reject);
  });
}

describe('trailing-slash redirect', () => {
  for (const [path, expected] of [
    ['/services/', '/services'],
    ['/services/?a=1', '/services?a=1'],
    ['//example.com/', '/example.com'],
    ['///example.com//', '/example.com'],
    ['/%2F%2Fexample.com/', '/example.com'],
    ['/%5cexample.com/', '/example.com'],
    ['//', '/'],
  ]) {
    test(`${path} → ${expected}`, async () => assert.equal(await location(path), expected));
  }
});

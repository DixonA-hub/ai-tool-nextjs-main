const assert = require('node:assert/strict');
const { afterEach, test } = require('node:test');
const { PHASE_DEVELOPMENT_SERVER, PHASE_PRODUCTION_BUILD } = require('next/constants');
const nextConfig = require('./next.config');

const variables = ['NEXTAUTH_URL', 'NEXTAUTH_URL_INTERNAL', 'VERCEL_URL', 'PORT'];
const original = Object.fromEntries(variables.map(name => [name, process.env[name]]));

afterEach(() => {
  for (const name of variables) {
    if (original[name] === undefined) delete process.env[name];
    else process.env[name] = original[name];
  }
});

test('blank auth URLs default to the local origin in development', () => {
  process.env.NEXTAUTH_URL = '';
  process.env.NEXTAUTH_URL_INTERNAL = ' ';
  delete process.env.VERCEL_URL;
  delete process.env.PORT;

  const config = nextConfig(PHASE_DEVELOPMENT_SERVER);

  assert.equal(process.env.NEXTAUTH_URL, 'http://localhost:3000');
  assert.equal(config.env.NEXTAUTH_URL, 'http://localhost:3000');
  assert.equal(process.env.NEXTAUTH_URL_INTERNAL, undefined);
  assert.equal(config.images.remotePatterns[0].hostname, 'cdn.sanity.io');
});

test('explicit URLs and the development port are preserved', () => {
  process.env.NEXTAUTH_URL = ' https://portfolio.example ';
  process.env.NEXTAUTH_URL_INTERNAL = ' http://localhost:4000 ';
  process.env.VERCEL_URL = 'portfolio.vercel.app';
  process.env.PORT = '3001';

  assert.equal(nextConfig(PHASE_DEVELOPMENT_SERVER).env.NEXTAUTH_URL, 'https://portfolio.example');
  assert.equal(process.env.NEXTAUTH_URL_INTERNAL, 'http://localhost:4000');
  assert.equal(process.env.VERCEL_URL, 'portfolio.vercel.app');

  delete process.env.NEXTAUTH_URL;
  assert.equal(nextConfig(PHASE_DEVELOPMENT_SERVER).env.NEXTAUTH_URL, 'http://localhost:3001');
});

test('blank URLs do not override production hosting defaults', () => {
  process.env.NEXTAUTH_URL = ' ';
  process.env.NEXTAUTH_URL_INTERNAL = '';
  process.env.VERCEL_URL = 'portfolio.vercel.app';
  delete process.env.PORT;

  const config = nextConfig(PHASE_PRODUCTION_BUILD);

  assert.equal(process.env.NEXTAUTH_URL, undefined);
  assert.equal(process.env.NEXTAUTH_URL_INTERNAL, undefined);
  assert.equal(process.env.VERCEL_URL, 'portfolio.vercel.app');
  assert.equal(config.env, undefined);
});

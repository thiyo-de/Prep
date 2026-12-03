import test from 'node:test';
import assert from 'node:assert/strict';
import { handleAuthRequest, signSession, verifySession } from '../netlify/edge-functions/auth.js';

const testEnv = {
  AUTH_USER: 'reader@example.com',
  AUTH_PASS: 'Correct-Horse-42!',
  AUTH_SECRET: 'unit-test-hmac-secret'
};

function makeEnv(map = testEnv) {
  return key => map[key];
}

function makeContext(onNext = () => new Response('PROTECTED_ASSET', { status: 200 })) {
  let nextCalled = 0;
  return {
    get nextCount() { return nextCalled; },
    async next() {
      nextCalled++;
      return onNext();
    }
  };
}

test('edge auth fails closed with 503 when environment variables are missing', async () => {
  const ctx = makeContext();
  const res = await handleAuthRequest(new Request('https://example.netlify.app/'), ctx, makeEnv({}));
  assert.equal(res.status, 503);
  assert.equal(ctx.nextCount, 0);
  const body = await res.text();
  assert.match(body, /Authentication is not configured/);
});

test('edge auth gates HTML navigation to /login and blocks JS assets with 401', async () => {
  const htmlCtx = makeContext();
  const htmlRes = await handleAuthRequest(
    new Request('https://example.netlify.app/notes', { headers: { Accept: 'text/html' } }),
    htmlCtx,
    makeEnv()
  );
  assert.equal(htmlRes.status, 303);
  assert.equal(htmlRes.headers.get('location'), '/login?next=%2Fnotes');
  assert.equal(htmlCtx.nextCount, 0);

  const assetCtx = makeContext();
  const assetRes = await handleAuthRequest(
    new Request('https://example.netlify.app/assets/index.js'),
    assetCtx,
    makeEnv()
  );
  assert.equal(assetRes.status, 401);
  assert.equal(assetCtx.nextCount, 0);

  const faviconCtx = makeContext(() => new Response('<svg/>', { status: 200 }));
  const favRes = await handleAuthRequest(new Request('https://example.netlify.app/favicon.svg'), faviconCtx, makeEnv());
  assert.equal(favRes.status, 200);
  assert.equal(faviconCtx.nextCount, 1);
});

test('edge auth rejects invalid credentials and sets signed HttpOnly cookie on valid login', async () => {
  const badForm = new URLSearchParams({ username: 'reader@example.com', password: 'wrong', next: '//evil.com' });
  const badRes = await handleAuthRequest(
    new Request('https://example.netlify.app/__auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: badForm
    }),
    makeContext(),
    makeEnv()
  );
  assert.equal(badRes.status, 303);
  assert.equal(badRes.headers.get('location'), '/login?error=1');
  assert.equal(badRes.headers.get('set-cookie'), null);

  const goodForm = new URLSearchParams({ username: 'Reader@Example.COM', password: 'Correct-Horse-42!', next: '/#notes-biology-01' });
  const goodRes = await handleAuthRequest(
    new Request('https://example.netlify.app/__auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: goodForm
    }),
    makeContext(),
    makeEnv()
  );
  assert.equal(goodRes.status, 303);
  assert.equal(goodRes.headers.get('location'), '/#notes-biology-01');
  const setCookie = goodRes.headers.get('set-cookie') || '';
  assert.match(setCookie, /^prep_session=/);
  assert.match(setCookie, /HttpOnly/);
  assert.match(setCookie, /Secure/);
  assert.match(setCookie, /SameSite=Lax/);

  const cookiePair = setCookie.split(';')[0];
  const passCtx = makeContext();
  const authedRes = await handleAuthRequest(
    new Request('https://example.netlify.app/assets/index.js', { headers: { Cookie: cookiePair } }),
    passCtx,
    makeEnv()
  );
  assert.equal(authedRes.status, 200);
  assert.equal(await authedRes.text(), 'PROTECTED_ASSET');
  assert.equal(passCtx.nextCount, 1);
});

test('edge auth rejects tampered/expired cookies and logout clears session cookie', async () => {
  const validToken = await signSession('reader@example.com', 'unit-test-hmac-secret', Date.now());
  assert.equal(await verifySession(`prep_session=${validToken}`, 'reader@example.com', 'unit-test-hmac-secret'), true);
  assert.equal(await verifySession(`prep_session=${validToken}tamper`, 'reader@example.com', 'unit-test-hmac-secret'), false);

  const expiredToken = await signSession('reader@example.com', 'unit-test-hmac-secret', Date.now() - 1000 * 60 * 60 * 24 * 8);
  assert.equal(await verifySession(`prep_session=${expiredToken}`, 'reader@example.com', 'unit-test-hmac-secret'), false);

  const outRes = await handleAuthRequest(new Request('https://example.netlify.app/__auth/logout'), makeContext(), makeEnv());
  assert.equal(outRes.status, 303);
  assert.equal(outRes.headers.get('location'), '/login');
  assert.match(outRes.headers.get('set-cookie') || '', /Max-Age=0/);
});

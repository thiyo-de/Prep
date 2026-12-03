/**
 * Netlify Edge Function authentication gate for Prep Reader.
 * Validates user credentials against Netlify environment variables
 * (AUTH_USER, AUTH_PASS, optional AUTH_SECRET) and issues an HMAC-signed
 * HttpOnly session cookie before serving any static app files.
 */

const COOKIE_NAME = 'prep_session';
const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days
const encoder = new TextEncoder();
const decoder = new TextDecoder();

function toBase64Url(bytes) {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function sha256Bytes(value) {
  const buf = await crypto.subtle.digest('SHA-256', encoder.encode(value));
  return new Uint8Array(buf);
}

function timingSafeEqual(a, b) {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

async function verifyCredentials(inputUser, inputPass, envUser, envPass) {
  const normInputUser = String(inputUser || '').trim().toLowerCase();
  const normEnvUser = String(envUser || '').trim().toLowerCase();
  const [u1, u2, p1, p2] = await Promise.all([
    sha256Bytes(normInputUser),
    sha256Bytes(normEnvUser),
    sha256Bytes(String(inputPass || '')),
    sha256Bytes(String(envPass || ''))
  ]);
  return timingSafeEqual(u1, u2) && timingSafeEqual(p1, p2);
}

async function getHmacKey(secretInput) {
  const keyBytes = await sha256Bytes(secretInput);
  return crypto.subtle.importKey(
    'raw',
    keyBytes,
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

function resolveSecret(envUser, envPass, envSecret) {
  return envSecret && envSecret.trim() ? envSecret.trim() : `${envUser}\0${envPass}`;
}

export async function signSession(username, secretInput, nowMs = Date.now()) {
  const payload = {
    u: String(username).trim().toLowerCase(),
    exp: nowMs + SESSION_MAX_AGE_SECONDS * 1000
  };
  const payloadB64 = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const key = await getHmacKey(secretInput);
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(payloadB64));
  return `${payloadB64}.${toBase64Url(new Uint8Array(sig))}`;
}

function parseCookie(cookieHeader, name) {
  if (!cookieHeader) return '';
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    if (part.slice(0, idx).trim() === name) return part.slice(idx + 1).trim();
  }
  return '';
}

export async function verifySession(cookieHeader, expectedUser, secretInput, nowMs = Date.now()) {
  const token = parseCookie(cookieHeader, COOKIE_NAME);
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return false;

  const payloadB64 = token.slice(0, dotIdx);
  const sigB64 = token.slice(dotIdx + 1);
  if (!payloadB64 || !sigB64) return false;

  try {
    const key = await getHmacKey(secretInput);
    const sigBytes = fromBase64Url(sigB64);
    const validSig = await crypto.subtle.verify('HMAC', key, sigBytes, encoder.encode(payloadB64));
    if (!validSig) return false;

    const payload = JSON.parse(decoder.decode(fromBase64Url(payloadB64)));
    if (!payload || typeof payload.exp !== 'number' || nowMs >= payload.exp) return false;
    return payload.u === String(expectedUser).trim().toLowerCase();
  } catch {
    return false;
  }
}

function safeNextPath(rawNext) {
  if (typeof rawNext !== 'string') return '/';
  const trimmed = rawNext.trim();
  if (!trimmed.startsWith('/') || trimmed.startsWith('//') || trimmed.includes('\\')) return '/';
  if (trimmed.startsWith('/login') || trimmed.startsWith('/__auth/')) return '/';
  return trimmed;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function cookieFlags(requestUrl) {
  const secure = new URL(requestUrl).protocol === 'https:' ? '; Secure' : '';
  return `Path=/; HttpOnly${secure}; SameSite=Lax`;
}

function renderLoginPage({ error = '', misconfigured = false, next = '/' } = {}) {
  const safeNext = escapeHtml(safeNextPath(next));
  const alertHtml = error
    ? `<div class="alert" role="alert">${escapeHtml(error)}</div>`
    : '';
  const formDisabled = misconfigured ? 'disabled' : '';
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="robots" content="noindex, nofollow" />
  <title>Sign in / Prep Reader</title>
  <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  <style>
    :root {
      --bg: #0c120f;
      --panel: #131b17;
      --border: #233028;
      --ink: #eef2ee;
      --muted: #93a198;
      --accent: #7da68b;
      --accent-ink: #0c120f;
      --danger-bg: rgba(235, 111, 111, 0.12);
      --danger-border: rgba(235, 111, 111, 0.4);
      --danger-ink: #f29d9d;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      display: grid;
      place-items: center;
      padding: 20px;
      background: radial-gradient(circle at top right, #18251e 0%, var(--bg) 55%);
      color: var(--ink);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }
    .card {
      width: 100%;
      max-width: 400px;
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 32px 28px;
      box-shadow: 0 22px 60px rgba(0, 0, 0, 0.45);
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 18px;
      font-weight: 700;
      font-size: 16px;
      letter-spacing: -0.01em;
    }
    .brand-dot {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      display: grid;
      place-items: center;
      background: var(--accent);
      color: var(--accent-ink);
      font-weight: 800;
    }
    .eyebrow {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.12em;
      color: var(--accent);
      text-transform: uppercase;
      margin-bottom: 6px;
    }
    h1 {
      margin: 0 0 8px;
      font-size: 22px;
      font-weight: 700;
    }
    p {
      margin: 0 0 22px;
      font-size: 13.5px;
      line-height: 1.5;
      color: var(--muted);
    }
    .alert {
      margin-bottom: 16px;
      padding: 10px 12px;
      border-radius: 8px;
      background: var(--danger-bg);
      border: 1px solid var(--danger-border);
      color: var(--danger-ink);
      font-size: 13px;
    }
    label {
      display: block;
      font-size: 12.5px;
      font-weight: 600;
      color: var(--muted);
      margin-bottom: 6px;
    }
    input[type="text"],
    input[type="email"],
    input[type="password"] {
      width: 100%;
      padding: 11px 12px;
      margin-bottom: 16px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--ink);
      font-size: 14px;
      outline: none;
    }
    input:focus {
      border-color: var(--accent);
    }
    button {
      width: 100%;
      padding: 11px 16px;
      border: 0;
      border-radius: 8px;
      background: var(--accent);
      color: var(--accent-ink);
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      margin-top: 4px;
    }
    button:hover:not(:disabled) { filter: brightness(1.06); }
    button:disabled { opacity: 0.5; cursor: not-allowed; }
  </style>
</head>
<body>
  <main class="card">
    <div class="brand"><span class="brand-dot">p·</span><span>prep <small style="color:var(--muted);font-weight:500;">reader</small></span></div>
    <div class="eyebrow">THE 2027 CHAPTER</div>
    <h1>Sign in to study space</h1>
    <p>Enter your account credentials to unlock your notes, plan checklists, and sync controls.</p>
    ${alertHtml}
    <form method="POST" action="/__auth/login">
      <input type="hidden" name="next" value="${safeNext}" />
      <label for="username">Username or email</label>
      <input id="username" name="username" type="text" autocomplete="username" required autofocus ${formDisabled} />
      <label for="password">Password</label>
      <input id="password" name="password" type="password" autocomplete="current-password" required ${formDisabled} />
      <button type="submit" ${formDisabled}>Sign in</button>
    </form>
  </main>
</body>
</html>`;

  return new Response(html, {
    status: misconfigured ? 503 : 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; form-action 'self'; base-uri 'none'"
    }
  });
}

function redirectResponse(location, extraHeaders = {}) {
  return new Response(null, {
    status: 303,
    headers: {
      Location: location,
      'Cache-Control': 'no-store',
      ...extraHeaders
    }
  });
}

function isHtmlNavigation(request) {
  const accept = request.headers.get('accept') || '';
  const mode = request.headers.get('sec-fetch-mode') || '';
  return mode === 'navigate' || accept.includes('text/html');
}

export async function handleAuthRequest(request, context, envGetter) {
  const getEnv = envGetter || (key => globalThis.Netlify?.env?.get?.(key));
  const url = new URL(request.url);
  const path = url.pathname;

  // Allow tab favicon cleanly without leaking any app logic or note data.
  if (path === '/favicon.svg') return context.next();

  const envUser = getEnv('AUTH_USER');
  const envPass = getEnv('AUTH_PASS');
  if (!envUser || !envPass) {
    return renderLoginPage({
      error: 'Authentication is not configured. Set AUTH_USER and AUTH_PASS in Netlify Environment Variables.',
      misconfigured: true
    });
  }

  const secret = resolveSecret(envUser, envPass, getEnv('AUTH_SECRET'));

  if (path === '/__auth/logout') {
    return redirectResponse('/login', {
      'Set-Cookie': `${COOKIE_NAME}=; ${cookieFlags(request.url)}; Max-Age=0`
    });
  }

  if (path === '/__auth/login' && request.method === 'POST') {
    const form = await request.formData();
    const inputUser = form.get('username');
    const inputPass = form.get('password');
    const nextPath = safeNextPath(form.get('next'));

    const ok = await verifyCredentials(inputUser, inputPass, envUser, envPass);
    if (!ok) {
      const target = `/login?error=1${nextPath !== '/' ? `&next=${encodeURIComponent(nextPath)}` : ''}`;
      return redirectResponse(target);
    }

    const token = await signSession(envUser, secret);
    return redirectResponse(nextPath, {
      'Set-Cookie': `${COOKIE_NAME}=${token}; ${cookieFlags(request.url)}; Max-Age=${SESSION_MAX_AGE_SECONDS}`
    });
  }

  const authenticated = await verifySession(request.headers.get('cookie'), envUser, secret);

  if (path === '/login') {
    if (authenticated) return redirectResponse(safeNextPath(url.searchParams.get('next')));
    return renderLoginPage({
      error: url.searchParams.get('error') ? 'Invalid username or password.' : '',
      next: url.searchParams.get('next') || '/'
    });
  }

  if (!authenticated) {
    if (isHtmlNavigation(request)) {
      const target = path !== '/' ? `/login?next=${encodeURIComponent(path + url.search)}` : '/login';
      return redirectResponse(target);
    }
    return new Response('Authentication required.', {
      status: 401,
      headers: { 'Cache-Control': 'no-store' }
    });
  }

  return context.next();
}

export default async function handler(request, context) {
  return handleAuthRequest(request, context);
}

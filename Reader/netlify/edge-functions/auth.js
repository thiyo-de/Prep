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

function renderLoginScript() {
  const js = `
const toggle = document.getElementById('toggle-password');
const input = document.getElementById('password');
if (toggle && input) {
  const showIcon = toggle.querySelector('[data-eye="show"]');
  const hideIcon = toggle.querySelector('[data-eye="hide"]');
  toggle.addEventListener('click', () => {
    const visible = input.type === 'text';
    input.type = visible ? 'password' : 'text';
    toggle.setAttribute('aria-pressed', String(!visible));
    toggle.setAttribute('aria-label', visible ? 'Show password' : 'Hide password');
    if (showIcon) showIcon.toggleAttribute('hidden', !visible);
    if (hideIcon) hideIcon.toggleAttribute('hidden', visible);
    input.focus({ preventScroll: true });
  });
}
`.trim();

  return new Response(js, {
    status: 200,
    headers: {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff'
    }
  });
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
  <link rel="preconnect" href="https://cdn.fontshare.com" crossorigin />
  <link href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,600,700,900&display=swap" rel="stylesheet" />
  <style>
    :root {
      --font-satoshi: 'Satoshi', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      --bg: #101614;
      --panel: #17211d;
      --border: #293831;
      --ink: #ebf3ec;
      --text: #c7d4cb;
      --muted: #8b9c92;
      --accent: #9bd2a8;
      --accent-soft: #1d3326;
      --accent-ink: #101614;
      --error-bg: rgba(255, 170, 161, 0.12);
      --error-border: rgba(255, 170, 161, 0.4);
      --error: #ffaaa1;
      --shadow-lg: 0 14px 34px -4px rgba(0, 0, 0, 0.55);
    }
    *, *::before, *::after { box-sizing: border-box; }
    html, body { margin: 0; width: 100%; min-height: 100%; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-satoshi);
      font-size: 14px;
      -webkit-font-smoothing: antialiased;
    }
    .card {
      width: 100%;
      max-width: 408px;
      background: var(--panel);
      border: 1px solid var(--border);
      border-radius: 14px;
      padding: 32px 28px;
      box-shadow: var(--shadow-lg);
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 20px;
      font-weight: 700;
      font-size: 16px;
      color: var(--ink);
      letter-spacing: -0.01em;
    }
    .brand-dot {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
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
      color: var(--ink);
      letter-spacing: -0.02em;
    }
    p {
      margin: 0 0 22px;
      font-size: 13.5px;
      line-height: 1.55;
      color: var(--muted);
    }
    .alert {
      margin-bottom: 16px;
      padding: 10px 12px;
      border-radius: 8px;
      background: var(--error-bg);
      border: 1px solid var(--error-border);
      color: var(--error);
      font-size: 13px;
      font-weight: 500;
    }
    label {
      display: block;
      font-size: 12.5px;
      font-weight: 600;
      color: var(--muted);
      margin-bottom: 6px;
    }
    .field { margin-bottom: 16px; }
    input[type="text"],
    input[type="email"],
    input[type="password"] {
      width: 100%;
      padding: 11px 12px;
      border-radius: 8px;
      border: 1px solid var(--border);
      background: var(--bg);
      color: var(--ink);
      font-family: inherit;
      font-size: 14px;
      outline: none;
    }
    input:focus { border-color: var(--accent); }
    .password-wrap {
      position: relative;
      display: flex;
      align-items: center;
    }
    .password-wrap input { padding-right: 44px; }
    .eye-btn {
      position: absolute;
      right: 6px;
      width: 34px;
      height: 34px;
      padding: 0;
      border: 0;
      border-radius: 6px;
      background: transparent;
      color: var(--muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
    }
    .eye-btn:hover:not(:disabled) { color: var(--ink); background: var(--accent-soft); }
    .eye-btn svg { width: 18px; height: 18px; }
    .eye-btn [hidden] { display: none; }
    .submit-btn {
      width: 100%;
      padding: 11px 16px;
      border: 0;
      border-radius: 8px;
      background: var(--accent);
      color: var(--accent-ink);
      font-family: inherit;
      font-size: 14px;
      font-weight: 700;
      cursor: pointer;
      margin-top: 4px;
    }
    .submit-btn:hover:not(:disabled) { filter: brightness(1.06); }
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
      <div class="field">
        <label for="username">Username or email</label>
        <input id="username" name="username" type="text" autocomplete="username" required autofocus ${formDisabled} />
      </div>
      <div class="field">
        <label for="password">Password</label>
        <div class="password-wrap">
          <input id="password" name="password" type="password" autocomplete="current-password" required ${formDisabled} />
          <button id="toggle-password" class="eye-btn" type="button" aria-label="Show password" aria-pressed="false" ${formDisabled}>
            <svg data-eye="show" viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M247.31,124.76c-.35-.79-8.82-19.58-27.65-38.41C194.57,61.26,162.88,48,128,48S61.43,61.26,36.34,86.35C17.51,105.18,9,124,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208s66.57-13.26,91.66-38.34c18.83-18.83,27.3-37.61,27.65-38.4A8,8,0,0,0,247.31,124.76ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.47,133.47,0,0,1,25,128,133.33,133.33,0,0,1,48.07,97.25C70.33,75.19,97.22,64,128,64s57.67,11.19,79.93,33.25A133.46,133.46,0,0,1,231.05,128C223.84,141.46,192.43,192,128,192Zm0-112a48,48,0,1,0,48,48A48.05,48.05,0,0,0,128,80Zm0,80a32,32,0,1,1,32-32A32,32,0,0,1,128,160Z"/></svg>
            <svg data-eye="hide" hidden viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="M53.92,34.62A8,8,0,1,0,42.08,45.38L61.32,66.55C25,88.84,9.38,123.2,8.69,124.76a8,8,0,0,0,0,6.5c.35.79,8.82,19.57,27.65,38.4C61.43,194.74,93.12,208,128,208a127.11,127.11,0,0,0,52.07-10.76l22,24.14a8,8,0,1,0,11.84-10.76Zm58.81,64.68,26.86,29.55A16,16,0,0,1,112.73,99.3ZM128,192c-30.78,0-57.67-11.19-79.93-33.25A133.16,133.16,0,0,1,25,128c4.69-8.79,19.66-33.39,47.35-49.38l18,19.75A48,48,0,0,0,157.63,167l11.2,12.32A111.39,111.39,0,0,1,128,192Zm119.31-60.75c-.35.79-8.82,19.58-27.65,38.41a133.59,133.59,0,0,1-16.84,14.54,8,8,0,0,1-9.66-12.74,117.34,117.34,0,0,0,15.17-13.11A133.33,133.33,0,0,0,231.05,128C223.84,114.54,192.43,64,128,64a110.73,110.73,0,0,0-26.47,3.19,8,8,0,1,1-3.79-15.55A126.75,126.75,0,0,1,128,48c34.88,0,66.57,13.26,91.66,38.35,18.83,18.83,27.3,37.62,27.65,38.41A8,8,0,0,1,247.31,131.25Z"/></svg>
          </button>
        </div>
      </div>
      <button class="submit-btn" type="submit" ${formDisabled}>Sign in</button>
    </form>
  </main>
  <script src="/__auth/login.js" defer></script>
</body>
</html>`;

  return new Response(html, {
    status: misconfigured ? 503 : 200,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Content-Security-Policy': "default-src 'none'; script-src 'self'; img-src 'self'; style-src 'unsafe-inline' https://api.fontshare.com; font-src https://cdn.fontshare.com; form-action 'self'; base-uri 'none'"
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

  // Allow tab favicon and login toggle script cleanly without leaking app logic or note data.
  if (path === '/favicon.svg') return context.next();
  if (path === '/__auth/login.js') return renderLoginScript();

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

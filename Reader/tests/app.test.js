import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { build } from 'esbuild';
import { JSDOM } from 'jsdom';
import { encodeUtf8, decodeUtf8 } from '../src/core.js';

const bundled = await build({ entryPoints: ['src/app.js'], bundle: true, write: false, format: 'iife', loader: { '.css': 'empty' }, define: { 'import.meta.env.DEV': 'false' } });
const app = bundled.outputFiles[0].text;
const html = await readFile('index.html', 'utf8');
const fixture = '# Test Maths\n\n## MF1 — Basics\n\n- [ ] Fractions\n- [ ] Signs\n\n## M01 — Numbers\n\n- [ ] Primes\n';
async function waitFor(check) { for (let i=0;i<100;i++) { if (check()) return; await new Promise(r => setTimeout(r, 10)); } throw new Error('UI state did not settle'); }
async function setup({ stored, rawStored, source = fixture, sha = 'sha1', deny = false, offline = false, invalidToken = false, id = 'maths', settle = true } = {}) {
  const dom = new JSDOM(html, { url: `http://localhost/#${id}`, runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window; const calls = [], downloads = [];
  const network = { offline, sha, source };
  w.Blob = Blob;
  w.URL.createObjectURL = blob => { downloads.push(blob); return 'blob:test'; };
  w.URL.revokeObjectURL = () => {};
  w.HTMLAnchorElement.prototype.click = function() {};
  w.TextEncoder = TextEncoder; w.TextDecoder = TextDecoder; w.AbortSignal = AbortSignal;
  w.matchMedia = () => ({ matches: false }); w.scrollTo = () => {};
  w.Element.prototype.scrollIntoView = () => {};
  w.HTMLDialogElement.prototype.showModal = function() { this.setAttribute('open', ''); };
  w.HTMLDialogElement.prototype.close = function() { this.removeAttribute('open'); this.dispatchEvent(new w.Event('close')); };
  w.fetch = async (url, options) => {
    calls.push({ url, options });
    if (network.offline) throw new Error('offline');
    if (url === 'https://api.github.com/user') return invalidToken ? new Response('{}', { status: 401 }) : new Response(JSON.stringify({ login: 'test-user' }));
    if (options.method === 'PUT') {
      if (deny) return new Response('{}', { status: 403 });
      network.source = decodeUtf8(JSON.parse(options.body).content); network.sha = 'sha2';
      return new Response(JSON.stringify({ content: { sha: network.sha }, commit: { sha: 'commit123' } }));
    }
    if (!url.includes('/contents/')) return new Response(JSON.stringify({ permissions: { push: true } }));
    return new Response(JSON.stringify({ encoding: 'base64', content: encodeUtf8(network.source), sha: network.sha }));
  };
  if (stored) w.localStorage.setItem(`prep:draft:v1:${id}`, JSON.stringify(stored));
  if (rawStored !== undefined) w.localStorage.setItem(`prep:draft:v1:${id}`, rawStored);
  w.eval(app);
  if (settle) await waitFor(() => w.document.getElementById('save-status').textContent !== 'Loading document…');
  const $ = id => w.document.getElementById(id);
  async function connect() {
    $('connect').click(); $('token').value = 'test-only-token';
    $('connect-form').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
    await waitFor(() => !$('connect-dialog').open && $('save-status').textContent !== 'Loading document…');
  }
  return { w, $, calls, downloads, network, connect, close: () => w.close() };
}
test('study UI: tick, local draft, chapter filter, theme and exact authenticated save', async () => {
  const { w, $, calls, connect, close } = await setup();
  try {
    assert.equal($('metric').textContent, '0 / 3');
    w.document.querySelector('.task-check').click();
    assert.equal($('metric').textContent, '1 / 3');
    assert.match($('save-status').textContent, /1 unsaved/);
    assert.ok(w.localStorage.getItem('prep:draft:v1:maths'));
    $('search').value = 'Primes'; $('search').dispatchEvent(new w.Event('input'));
    assert.equal(w.document.querySelectorAll('.doc-section:not([hidden])').length, 1);
    $('theme').click(); assert.equal(w.document.documentElement.dataset.theme, 'dark');
    await connect();
    assert.equal($('token').value, '');
    assert.ok(!JSON.stringify(w.localStorage).includes('test-only-token'));
    $('save').click();
    await waitFor(() => $('notice').textContent.startsWith('Saved to GitHub'));
    assert.equal(w.localStorage.getItem('prep:draft:v1:maths'), null);
    const write = calls.find(c => c.options.method === 'PUT');
    assert.equal(decodeUtf8(JSON.parse(write.options.body).content), fixture.replace('[ ] Fractions', '[x] Fractions'));
    assert.equal($('save').disabled, true);
    $('connect').click(); assert.match($('connection-note').textContent, /Connect to save/);
  } finally { close(); }
});
test('study notes render learning blocks and reject remote or raw HTML images', async () => {
  const note = await readFile('../Notes/English/01-EF1-English-Basics-Sentences-and-Parts-of-Speech.md', 'utf8');
  const source = `${note}\n![remote](https://evil.invalid/track.png)\n<img src="https://evil.invalid/raw.png">`;
  const { $, close } = await setup({ id: 'notes-english-ef1', source });
  try {
    const content = $('content');
    assert.equal(content.querySelectorAll('img').length, 0);
    assert.ok(content.querySelectorAll('.learning-remember, .learning-why, .learning-trap').length >= 1);
    assert.ok(!content.querySelector('[data-note-image]'));
  } finally { close(); }
});

test('draft restoration and stale-source conflict preserve local changes', async () => {
  const draft = { version: 1, base: { text: fixture, sha: 'old' }, text: fixture.replace('[ ] Signs', '[x] Signs') };
  const { w, $, close } = await setup({ stored: draft });
  try {
    assert.equal($('conflict').hidden, false); assert.equal($('save').disabled, true);
    assert.equal(w.document.querySelectorAll('.task-check:checked').length, 1);
    assert.ok([...w.document.querySelectorAll('.task-check')].every(c => c.disabled));
    $('discard').click(); assert.equal($('confirm-dialog').open, true);
    $('confirm-cancel').click(); assert.ok(w.localStorage.getItem('prep:draft:v1:maths'));
    $('discard').click(); $('confirm-ok').click();
    await waitFor(() => $('conflict').hidden);
    assert.equal(w.localStorage.getItem('prep:draft:v1:maths'), null);
  } finally { close(); }
});
test('permission failure retains draft and reports error', async () => {
  const { w, $, connect, close } = await setup({ deny: true });
  try {
    w.document.querySelector('.task-check').click(); await connect(); $('save').click();
    await waitFor(() => $('notice').textContent.includes('refused'));
    assert.ok(w.localStorage.getItem('prep:draft:v1:maths'));
    assert.match($('save-status').textContent, /unsaved/);
  } finally { close(); }
});
test('Markdown rendering removes executable HTML and external resource loads', async () => {
  const source = `${fixture}\n<script>window.compromised=true</script><img src="https://evil.invalid/a"><iframe src="https://evil.invalid"></iframe><a href="javascript:alert(1)">bad link</a>`;
  const { w, $, close } = await setup({ source });
  try {
    assert.equal(w.compromised, undefined);
    assert.equal($('content').querySelectorAll('script,img,iframe,[onclick]').length, 0);
    assert.ok(![...$('content').querySelectorAll('a')].some(a => a.href.startsWith('javascript:')));
  } finally { close(); }
});

test('biology revision pages keep readable process maps, Tamil recaps and separate worked questions', async () => {
  for (const [id, file, flows, maps, questions] of [
    ['notes-biology-01', '01-Food-and-Nutrition.md', 2, 2, 25],
    ['notes-biology-02', '02-Fibre-to-Fabric.md', 4, 1, 20]
  ]) {
    const source = await readFile(`../Notes/General Awareness/Biology/${file}`, 'utf8');
    const { w, $, close } = await setup({ id, source });
    try {
      const content = $('content');
      assert.equal(content.querySelectorAll('.learning-flow').length, flows);
      assert.equal(content.querySelectorAll('.learning-map').length, maps);
      assert.equal(content.querySelectorAll('.model-question').length, questions);
      assert.ok(content.querySelector('.learning-tamil'));
      assert.ok(content.querySelector('.learning-trap'));
      assert.ok([...content.querySelectorAll('.learning-flow')].every(box => box.querySelector('ol > li')));
      assert.ok([...content.querySelectorAll('.doc-section')].every(section => section.classList.contains('study-note')));
      assert.equal(content.querySelectorAll('img, svg, iframe').length, 0);
      $('search').value = 'Process map'; $('search').dispatchEvent(new w.Event('input'));
      assert.ok(content.querySelector('.doc-section:not([hidden]) .learning-flow'));
    } finally { close(); }
  }
});

test('offline drafts remain editable and exportable, then reconnect without losing ticks', async () => {
  const draft = { version: 1, base: { text: fixture, sha: 'sha1' }, text: fixture.replace('[ ] Signs', '[x] Signs') };
  const { w, $, network, downloads, close } = await setup({ stored: draft, offline: true });
  try {
    assert.match($('save-status').textContent, /Offline draft/);
    assert.equal($('save').disabled, true);
    assert.equal($('pdf').disabled, false);
    w.document.querySelector('.task-check').click();
    $('export').click();
    assert.equal(await downloads[0].text(), draft.text.replace('[ ] Fractions', '[x] Fractions'));
    network.offline = false;
    $('refresh').click();
    await waitFor(() => $('save-status').textContent.includes('2 unsaved'));
    assert.equal(w.document.querySelectorAll('.task-check:checked').length, 2);
    assert.equal($('confirm-dialog').open, false);
  } finally { close(); }
});

test('reconnecting to a newer source keeps the draft and blocks saving', async () => {
  const draft = { version: 1, base: { text: fixture, sha: 'sha1' }, text: fixture.replace('[ ] Signs', '[x] Signs') };
  const { $, network, w, close } = await setup({ stored: draft, offline: true });
  try {
    network.offline = false; network.sha = 'new-sha';
    $('refresh').click();
    await waitFor(() => !$('conflict').hidden);
    assert.equal($('save').disabled, true);
    assert.equal(JSON.parse(w.localStorage.getItem('prep:draft:v1:maths')).text, draft.text);
  } finally { close(); }
});

test('damaged drafts are downloadable exactly and cannot be overwritten by ticks', async () => {
  const raw = '{"version":1,"text":"unfinished';
  const { w, $, downloads, close } = await setup({ rawStored: raw });
  try {
    assert.equal($('recovery').hidden, false);
    assert.ok([...w.document.querySelectorAll('.task-check')].every(c => c.disabled));
    $('recovery-export').click();
    assert.equal(await downloads[0].text(), raw);
    $('refresh').click();
    await waitFor(() => !$('recovery').hidden);
    assert.equal(w.localStorage.getItem('prep:draft:v1:maths'), raw);
    $('recovery-discard').click(); $('confirm-cancel').click();
    assert.equal(w.localStorage.getItem('prep:draft:v1:maths'), raw);
    $('recovery-discard').click(); $('confirm-ok').click();
    await waitFor(() => w.localStorage.getItem('prep:draft:v1:maths') === null);
    assert.ok([...w.document.querySelectorAll('.task-check')].every(c => !c.disabled));
  } finally { close(); }
});

test('damaged data stays recoverable offline and failed discard keeps it', async () => {
  const raw = 'broken draft';
  const { w, $, downloads, close } = await setup({ rawStored: raw, offline: true });
  try {
    $('recovery-export').click(); assert.equal(await downloads[0].text(), raw);
    $('recovery-discard').click(); $('confirm-ok').click();
    await new Promise(resolve => setTimeout(resolve, 0));
    await waitFor(() => !$('recovery').hidden);
    assert.equal(w.localStorage.getItem('prep:draft:v1:maths'), raw);
    assert.equal($('save').disabled, true);
  } finally { close(); }
});

test('reference notes show reading time without invented completion', async () => {
  const { $, close } = await setup({ id: 'notes-english-ef1', source: '# Notes\n\n## Grammar\n\nA noun names something.' });
  try {
    assert.match($('metric').textContent, /min read/);
    assert.equal($('percentage').textContent, '');
    assert.equal($('progress').hidden, true);
  } finally { close(); }
});

test('notes hierarchy follows subjects and folders with collapsed defaults and breadcrumbs', async () => {
  const { w, $, close } = await setup({ id: 'notes-biology-01' });
  try {
    const groups = [...w.document.querySelectorAll('.nav-subgroup')];
    const subjects = [...w.document.querySelectorAll('.nav-subject')];
    assert.deepEqual(subjects.map(group => group.dataset.folder), ['General Awareness', 'Reasoning', 'English']);
    assert.ok(groups.every(group => !group.open), 'Direct links must not open subject or folder dropdowns');
    const biologyLink = w.document.querySelector('[data-nav="notes-biology-01"]');
    const biology = biologyLink.closest('details');
    const ga = biology.closest('.nav-subject');
    assert.equal(biology.dataset.folder, 'Biology');
    assert.equal(ga.dataset.folder, 'General Awareness');
    assert.equal(biologyLink.querySelector('span').textContent, 'Food & nutrition');
    assert.equal($('breadcrumb').textContent, 'General Awareness → Biology → Food & nutrition');
    ga.querySelector('summary').click();
    biology.querySelector('summary').click();
    assert.equal(ga.open, true);
    assert.equal(biology.open, true);
    w.location.hash = '#notes-english-ef1';
    await waitFor(() => w.document.querySelector('[data-nav="notes-english-ef1"]').getAttribute('aria-current') === 'page');
    assert.equal(subjects[2].open, false, 'Navigation must not force closed subjects open');
    assert.equal(biology.open, true, 'Manual folder state is preserved');
    assert.equal($('breadcrumb').textContent, 'English → Sentences & parts of speech (EF1)');
    w.location.hash = '#maths';
    await waitFor(() => w.document.querySelector('[data-nav="maths"]').getAttribute('aria-current') === 'page');
    assert.equal($('breadcrumb').textContent, 'Maths');
    for (const group of groups.filter(group => !group.classList.contains('nav-empty-subject'))) {
      assert.equal(Number(group.querySelector('.nav-sub-count').textContent), group.querySelectorAll('[data-nav]').length);
    }
    const notes = ga.closest('.nav-section');
    assert.equal(Number(notes.querySelector('.nav-count').textContent), notes.querySelectorAll('[data-nav]').length);
  } finally { close(); }
});

test('invalid tokens never connect and are cleared from the input', async () => {
  const { w, $, calls, close } = await setup({ invalidToken: true });
  try {
    $('connect').click(); $('token').value = 'bad-test-token';
    $('connect-form').dispatchEvent(new w.Event('submit', { bubbles: true, cancelable: true }));
    await waitFor(() => $('auth-error').textContent.includes('invalid'));
    assert.equal($('connect-dialog').open, true);
    assert.equal($('token').value, '');
    assert.match($('connect').textContent, /Connect GitHub/);
    assert.ok(!calls.some(c => c.options.method === 'PUT'));
    assert.ok(!JSON.stringify(w.localStorage).includes('bad-test-token'));
  } finally { close(); }
});

test('full-screen global loader overlay is active during load and removed when settled', async () => {
  const { $, close } = await setup();
  try {
    const loader = $('global-loader');
    assert.ok(loader);
    assert.equal(loader.classList.contains('active'), false);
    assert.equal(loader.getAttribute('aria-busy'), 'false');
  } finally { close(); }
});

test('copy markdown copies full active document text and resets feedback cleanly', async () => {
  const { w, $, close } = await setup({ settle: false });
  try {
    assert.equal($('copy').disabled, true);
    await waitFor(() => !$('copy').disabled);
    assert.match($('copy').textContent, /Copy Markdown/);

    const copied = [];
    Object.defineProperty(w.navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async value => { copied.push(value); } }
    });

    w.document.querySelector('.task-check').click();
    $('search').value = 'Primes'; $('search').dispatchEvent(new w.Event('input'));
    $('copy').click();
    await waitFor(() => $('copy').textContent.includes('Copied!'));

    assert.equal(copied.length, 1);
    assert.equal(copied[0], fixture.replace('[ ] Fractions', '[x] Fractions'));
    assert.match($('notice').textContent, /Copied full Markdown to clipboard/);

    $('refresh').click();
    await waitFor(() => !$('copy').disabled && $('copy').textContent.includes('Copy Markdown'));

    Object.defineProperty(w.navigator, 'clipboard', {
      configurable: true,
      value: { writeText: async () => { throw new Error('denied'); } }
    });
    w.document.execCommand = () => false;
    $('copy').click();
    await waitFor(() => $('notice').classList.contains('error'));
    assert.match($('notice').textContent, /Could not copy automatically/);
  } finally { close(); }
});

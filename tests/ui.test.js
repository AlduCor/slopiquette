import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { JSDOM, VirtualConsole } from 'jsdom';

const html = await readFile(new URL('../site/index.html', import.meta.url), 'utf8');
const browserErrors = [];
const virtualConsole = new VirtualConsole();
virtualConsole.on('jsdomError', error => browserErrors.push(error.message));
const dom = new JSDOM(html, { url: 'https://slopiquette.test', pretendToBeVisual: true, virtualConsole });
const { window } = dom;
for (const key of ['AbortController', 'AbortSignal', 'window', 'document', 'HTMLElement', 'HTMLButtonElement', 'HTMLInputElement', 'HTMLSelectElement', 'Element', 'Node', 'NodeFilter', 'Document', 'ShadowRoot', 'CustomEvent', 'Event', 'KeyboardEvent', 'MouseEvent', 'MutationObserver', 'customElements', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'DOMRect', 'CSS']) {
  if (window[key]) Object.defineProperty(globalThis, key, { value: typeof window[key] === 'function' && ['getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame'].includes(key) ? window[key].bind(window) : window[key], configurable: true });
}
for (const key of Object.getOwnPropertyNames(window).filter(key => /^HTML.*Element$/.test(key))) {
  Object.defineProperty(globalThis, key, { value: window[key], configurable: true });
}
globalThis.CSS = { supports: () => false, escape: text => String(text).replace(/[^a-zA-Z0-9_-]/g, char => `\\${char.codePointAt(0).toString(16)} `) };
Object.defineProperty(globalThis, 'location', { value: window.location, configurable: true });
Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true });
globalThis.__UI_SDK_STRICT__ = true;
HTMLElement.prototype.showPopover = function () {};
HTMLElement.prototype.hidePopover = function () {};
Element.prototype.getAnimations = () => [];
Element.prototype.scrollIntoView = () => {};
Element.prototype.scrollTo = () => {};
Element.prototype.scrollBy = () => {};
Element.prototype.checkVisibility = () => true;
Element.prototype.getClientRects = () => [];
document.elementFromPoint = () => null;
document.elementsFromPoint = () => [];
globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
window.ResizeObserver = globalThis.ResizeObserver;
window.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {} });
globalThis.matchMedia = window.matchMedia;
const attach = HTMLElement.prototype.attachInternals;
HTMLElement.prototype.attachInternals = function () {
  const internals = attach.call(this);
  for (const [key, value] of Object.entries({ setFormValue() {}, setValidity() {}, checkValidity: () => true, reportValidity: () => true, states: new Set() })) {
    Object.defineProperty(internals, key, { value, configurable: true });
  }
  return internals;
};
let clipboard = '';
Object.defineProperty(navigator, 'clipboard', { value: { async writeText(text) { clipboard = text; } }, configurable: true });
const { agent } = await import('../src/app.js');
const settle = () => new Promise(resolve => setTimeout(resolve, 50));
await settle();

test('setup disclosure reveals the tool chooser and can be closed', async () => {
  const root = [...document.querySelectorAll('ui-accordion')].find(el => el.getAttribute('aria-label') === 'Set up my AI');
  const button = root.querySelector('button');
  button.click(); await settle();
  assert.equal(button.getAttribute('aria-expanded'), 'true');
  assert.equal(root.querySelector('ui-accordion-panel').hidden, false);
  button.click(); await settle();
  assert.equal(button.getAttribute('aria-expanded'), 'false');
});

test('agent can open setup, choose every tool and copy the actual prompt', async () => {
  for (const [label, route] of [['Codex', 'agent'], ['Claude / Cowork', 'claude'], ['Gemini', 'chat'], ['Copilot', 'chat'], ['Cursor', 'agent'], ['Claude Code', 'agent'], ['Another assistant', 'chat'], ['ChatGPT', 'chat']]) {
    const result = await agent.act({ steps: [{ ref: 'I use', action: 'setValue', args: [label] }] });
    assert.equal(result.ok, true, result.error?.message);
    await settle();
    for (const panel of document.querySelectorAll('[data-route]')) {
      assert.equal(panel.hidden, panel.dataset.route !== route && !(route === 'claude' && panel.dataset.route === 'chat'));
    }
  }
  const result = await agent.act({ steps: [{ ref: 'Copy instructions', action: 'press' }] });
  assert.equal(result.ok, true, result.error?.message);
  assert.equal(clipboard, document.querySelector('#instructions').textContent.trim());
});

test('header tabs expose resources and contributions through the agent', async () => {
  for (const [label, value] of [['Resources','resources'], ['Contribute','contribute'], ['Slopiquette','home']]) {
    const result = await agent.act({ steps: [{ ref: 'Slopiquette', action: 'setValue', args: [label] }] });
    assert.equal(result.ok, true, result.error?.message);
    await settle();
    assert.equal(document.querySelector(`ui-tabs-panel[value="${value}"]`).hidden, false);
  }
});

test('sharing opens social destinations with the current language', async () => {
  const result = await agent.act({ steps: [{ ref: 'Share', action: 'press' }] });
  assert.equal(result.ok, true, result.error?.message);
  await settle();
  assert.equal(document.querySelector('#share').open, true);
  for (const link of document.querySelectorAll('[data-share]')) {
    const destination = new URL(link.href);
    assert.ok(destination.searchParams.get(link.dataset.share).includes('https://slopiquette.test/en/'));
  }
  document.querySelector('#share').open = false;
  await settle();
});

test('native sharing preserves locale, cancellation is silent, failures reveal social links', async () => {
  const share = document.querySelector('#share');
  let payload;
  Object.defineProperty(navigator, 'share', { configurable: true, value: async data => { payload = data; } });
  const button = share.querySelector('button');
  button.click(); await settle();
  assert.equal(payload.url, 'https://slopiquette.test/en/');
  assert.equal(share.open, false);
  Object.defineProperty(navigator, 'share', { configurable: true, value: async () => { throw new DOMException('Cancelled', 'AbortError'); } });
  button.click(); await settle();
  assert.equal(share.open, false);
  Object.defineProperty(navigator, 'share', { configurable: true, value: async () => { throw new Error('Unavailable'); } });
  button.click(); await settle();
  assert.equal(share.open, true);
  share.open = false;
  delete navigator.share;
});

test('clipboard denial gives a localized recovery message', async () => {
  navigator.clipboard.writeText = async () => { throw new Error('Denied'); };
  document.querySelector('[data-copy="instructions"] button').click();
  await settle();
  assert.equal(document.querySelector('#status').textContent, document.body.dataset.copyFailed);
});


test('agent can navigate comparisons with both transcripts available', async () => {
  assert.equal(document.querySelector('#example-fix'), null);
  for (const [index, label] of ['Essay', 'Email', 'Work chat', 'Image'].entries()) {
    const navigation = await agent.act({ steps: [{ ref: label, action: 'press' }] });
    assert.equal(navigation.ok, true, navigation.error?.message);
    await settle();
    assert.equal(document.querySelector('#example-position').textContent, `${index + 1} / 4`);
    const slide = document.querySelectorAll('[data-blossom-slide]')[index];
    assert.equal(slide.inert, false);
    const transcript = slide.querySelector('[data-readable]');
    assert.ok(transcript.textContent.includes(transcript.dataset.before));
    assert.ok(transcript.textContent.includes(transcript.dataset.after));
  }
});

test('custom elements initialise without browser errors', () => { assert.deepEqual(browserErrors, []); });

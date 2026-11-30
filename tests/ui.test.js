import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { JSDOM } from 'jsdom';

const html = await readFile(new URL('../site/index.html', import.meta.url), 'utf8');
const dom = new JSDOM(html, { url: 'https://slopiquette.test', pretendToBeVisual: true });
const { window } = dom;
for (const key of ['window', 'document', 'HTMLElement', 'HTMLButtonElement', 'HTMLInputElement', 'HTMLSelectElement', 'Element', 'Node', 'Document', 'ShadowRoot', 'CustomEvent', 'Event', 'KeyboardEvent', 'MouseEvent', 'MutationObserver', 'customElements', 'getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame', 'DOMRect', 'CSS']) {
  if (window[key]) Object.defineProperty(globalThis, key, { value: typeof window[key] === 'function' && ['getComputedStyle', 'requestAnimationFrame', 'cancelAnimationFrame'].includes(key) ? window[key].bind(window) : window[key], configurable: true });
}
for (const key of Object.getOwnPropertyNames(window).filter(key => /^HTML.*Element$/.test(key))) {
  Object.defineProperty(globalThis, key, { value: window[key], configurable: true });
}
globalThis.CSS = { supports: () => false, escape: text => String(text).replace(/[^a-zA-Z0-9_-]/g, char => `\\${char.codePointAt(0).toString(16)} `) };
Object.defineProperty(globalThis, 'navigator', { value: window.navigator, configurable: true });
globalThis.__UI_SDK_STRICT__ = true;
HTMLElement.prototype.showPopover = function () {};
HTMLElement.prototype.hidePopover = function () {};
Element.prototype.getAnimations = () => [];
Element.prototype.scrollIntoView = () => {};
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

test('rewrite tabs preserve keyboard focus and show the matching panel', async () => {
  const before = document.querySelector('ui-tabs-tab[value="before"] button');
  before.focus();
  before.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }));
  await settle();
  assert.equal(document.querySelector('ui-tabs').value, 'after');
  assert.equal(document.activeElement.textContent, 'After');
  assert.equal(document.querySelector('#after').hidden, false);
  assert.equal(document.querySelector('#before').hidden, true);
  document.activeElement.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true, cancelable: true }));
  await settle();
  assert.equal(document.querySelector('ui-tabs').value, 'before');
});

test('all pattern disclosures open and close through their buttons', async () => {
  for (const item of document.querySelectorAll('.pattern')) {
    const button = item.querySelector('button');
    button.click();
    await settle();
    assert.equal(button.getAttribute('aria-expanded'), 'true');
    assert.equal(item.querySelector('ui-accordion-panel').hidden, false);
    button.click();
    await settle();
    assert.equal(button.getAttribute('aria-expanded'), 'false');
  }
});

test('agent actions use the same tool routing and clipboard handlers', async () => {
  const snapshot = agent.snapshot().filter(entry => !entry.offPage && entry.actions?.length);
  for (const entry of snapshot) assert.ok(entry.label, `${entry.component} is unnamed`);
  for (const label of ['Compare the rewrite', 'I use', 'Copy instructions', 'Copy sample prompt', 'Copy workshop message']) {
    assert.ok(snapshot.some(entry => entry.label === label), `${label} missing`);
  }
  for (const [label, route] of [['Codex', 'agent'], ['Claude / Cowork', 'claude'], ['Gemini', 'chat'], ['Copilot', 'chat'], ['Cursor', 'agent'], ['Claude Code', 'agent'], ['Another assistant', 'chat'], ['ChatGPT', 'chat']]) {
    const result = await agent.act({ steps: [{ ref: 'I use', action: 'setValue', args: [label] }] });
    assert.equal(result.ok, true, result.error?.message);
    await settle();
    assert.equal(document.querySelector(`[data-route="${route}"]`).hidden, false);
    for (const panel of document.querySelectorAll('[data-route]')) {
      assert.equal(panel.hidden, panel.dataset.route !== route && !(route === 'claude' && panel.dataset.route === 'chat'));
    }
  }
  for (const [label, id] of [['Copy instructions', 'instructions'], ['Copy sample prompt', 'sample'], ['Copy workshop message', 'share-message']]) {
    const result = await agent.act({ steps: [{ ref: label, action: 'press' }] });
    assert.equal(result.ok, true, result.error?.message);
    assert.equal(clipboard, document.getElementById(id).textContent.trim());
  }
});

test('clipboard failure gives a visible recovery message', async () => {
  navigator.clipboard.writeText = async () => { throw new Error('Denied'); };
  document.querySelector('[data-copy="sample"] button').click();
  await settle();
  assert.match(document.querySelector('#status').textContent, /Select the text/);
});

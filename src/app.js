import '@ui-sdk/web/accordion';
import '@ui-sdk/web/select';
import '@ui-sdk/web/button';
import { createAgent, registerTools } from '@ui-sdk/web/agent';
import { localizedPath, shareUrl } from './language.js';

const status = document.querySelector('#status');
let noticeTimer;
function scheduleNoticeDismissal() {
  clearTimeout(noticeTimer);
  if (!document.hidden && status.textContent) {
    noticeTimer = setTimeout(() => { status.textContent = ''; }, 6000);
  }
}
function notify(text) {
  status.textContent = text;
  scheduleNoticeDismissal();
}
// Let people read feedback when they return to a backgrounded page.
document.addEventListener('visibilitychange', scheduleNoticeDismissal);
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    notify(document.body.dataset.copied ?? 'Copied. Ready to paste.');
  } catch {
    notify(document.body.dataset.copyFailed ?? 'Copy is unavailable here. Select the text and copy it manually.');
  }
}
for (const button of document.querySelectorAll('ui-button[data-copy]')) {
  button.addEventListener('action', event => {
    event.detail.waitUntil(copy(document.getElementById(button.dataset.copy).textContent.trim()));
  });
}
const chooser = document.querySelector('#tool');
const routes = { chatgpt: 'chat', gemini: 'chat', copilot: 'chat', other: 'chat', claude: 'claude', codex: 'agent', 'claude-code': 'agent', cursor: 'agent' };
function showRoute(value) {
  const route = routes[value] ?? 'chat';
  for (const panel of document.querySelectorAll('[data-route]')) {
    panel.hidden = panel.dataset.route !== route && !(route === 'claude' && panel.dataset.route === 'chat');
  }
}
chooser?.addEventListener('valuechange', event => showRoute(event.detail.value));
if (chooser) showRoute(chooser.value ?? 'chatgpt');
document.querySelector('#share')?.addEventListener('action', event => {
  const message = document.querySelector('#share-message').textContent.trim();
  event.detail.waitUntil(copy(`${message} ${shareUrl(location.origin, document.documentElement.lang)}`));
});
document.querySelector('#language')?.addEventListener('valuechange', event => {
  const code = event.detail.value;
  try { localStorage.setItem('slopiquette.language', code); } catch {}
  location.assign(localizedPath(code, location.hash));
});
export const agent = createAgent();
registerTools(agent, { allow: step => !step.confirm });

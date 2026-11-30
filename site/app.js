const status = document.querySelector('#status');
let noticeTimer;
function notify(text) {
  status.textContent = text;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { status.textContent = ''; }, 6000);
}
async function copy(text) {
  try {
    await navigator.clipboard.writeText(text);
    notify('Copied. Ready to paste.');
  } catch {
    notify('Copy is unavailable here. Select the text and copy it manually.');
  }
}
document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', () => copy(document.getElementById(button.dataset.copy).textContent.trim()));
});
const before = document.querySelector('#before');
const after = document.querySelector('#after');
after.hidden = true;
document.querySelectorAll('[data-example]').forEach(button => {
  button.addEventListener('click', () => {
    const showBefore = button.dataset.example === 'before';
    before.hidden = !showBefore;
    after.hidden = showBefore;
    document.querySelectorAll('[data-example]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  });
});
const chooser = document.querySelector('#tool');
function showRoute() {
  document.querySelectorAll('[data-route]').forEach(panel => {
    // The paste fallback stays visible for Claude users who cannot upload skills.
    panel.hidden = panel.dataset.route !== chooser.value && !(chooser.value === 'claude' && panel.dataset.route === 'chat');
  });
}
chooser.addEventListener('change', showRoute);
showRoute();
document.querySelector('#share').addEventListener('click', () => copy(document.querySelector('#share-message').textContent));

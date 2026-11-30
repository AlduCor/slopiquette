import { chooseLanguage, localizedPath } from './language.js';
// Explicit language URLs are authoritative. Only an unqualified entry negotiates.
if (location.pathname === '/' || location.pathname === '/index.html') {
  let saved;
  try { saved = localStorage.getItem('slopiquette.language'); } catch {}
  const code = chooseLanguage({ pathname: location.pathname, saved, preferences: navigator.languages ?? [navigator.language] });
  location.replace(localizedPath(code, location.hash));
}

export const supported = ['en', 'af', 'nl', 'de', 'fr', 'es', 'pt-BR', 'ar', 'hi', 'zh-Hans', 'ja', 'id'];
export function matchLanguage(value) {
  if (typeof value !== 'string') return undefined;
  const normalized = value.toLowerCase().replaceAll('_', '-');
  const exact = supported.find(code => code.toLowerCase() === normalized);
  if (exact) return exact;
  if (normalized === 'zh' || /^zh-(cn|sg|hans)(-|$)/.test(normalized)) return 'zh-Hans';
  if (normalized.startsWith('zh-')) return undefined;
  if (normalized === 'pt' || normalized.startsWith('pt-')) return 'pt-BR';
  return supported.find(code => code === normalized.split('-')[0]);
}
export function chooseLanguage({ pathname, saved, preferences = [] }) {
  const explicit = supported.find(code => code.toLowerCase() === pathname.split('/')[1]?.toLowerCase());
  return explicit ?? matchLanguage(saved) ?? preferences.map(matchLanguage).find(Boolean) ?? 'en';
}
export function localizedPath(code, hash = '') {
  return `/${supported.includes(code) ? code : 'en'}/${hash.startsWith('#') ? hash : ''}`;
}
export function shareUrl(origin, code) {
  return new URL(localizedPath(code), origin).href;
}

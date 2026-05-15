const SUPPORTED_LANGS = new Set(['ar', 'en']);

const normalizeLang = (value) => {
  if (!value || typeof value !== 'string') return null;
  return value.toLowerCase().startsWith('ar') ? 'ar' : 'en';
};

export function resolveLang(env = globalThis) {
  if (env?.window?.localStorage) {
    try {
      const stored = env.window.localStorage.getItem('hw-pdf-lang');
      if (SUPPORTED_LANGS.has(stored)) return stored;
    } catch {
      // ignore localStorage access errors
    }
  }

  const docLang = normalizeLang(env?.document?.documentElement?.lang);
  if (docLang) {
    return docLang;
  }

  const navLang = normalizeLang(env?.navigator?.language);
  if (navLang) {
    return navLang;
  }

  return 'en';
}

import { createContext, useContext, useEffect, useState } from 'react';
import { strings } from './data/strings.js';

const Ctx = createContext(null);
export const useLang = () => useContext(Ctx);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('lang') === 'ar' ? 'ar' : 'en'; } catch { return 'en'; }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem('lang', lang); } catch { /* storage unavailable */ }
  }, [lang]);
  const t = (key) => strings[key]?.[lang === 'ar' ? 1 : 0] ?? key;
  const l = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? v[lang] || v.en : v);
  return <Ctx.Provider value={{ lang, setLang, t, l }}>{children}</Ctx.Provider>;
}

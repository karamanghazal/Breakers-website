// Resolves an image path from the data files. Full http(s) URLs are left as they are.
export const asset = (p) => (/^(https?:|data:)/.test(p) ? p : window.__ASSETS__?.[p] ?? import.meta.env.BASE_URL + p);
export const safeUrl = (u) => (typeof u === 'string' && /^https?:\/\//i.test(u.trim()) ? u.trim() : null);

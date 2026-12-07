import { put, list } from '@vercel/blob';

export const THEMES = ['classic', 'noir', 'vintage', 'blush', 'midnight', 'film', 'y2k'];
const JPEG = /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/;
export const validShots = s => Array.isArray(s) && s.length === 4 &&
  s.every(x => typeof x === 'string' && x.length < 1e6 && JPEG.test(x));
export const validId = id => typeof id === 'string' && /^[a-z0-9]{12}$/.test(id);
export const newId = () => {
  const a = 'abcdefghijklmnopqrstuvwxyz0123456789', b = crypto.getRandomValues(new Uint8Array(12));
  return [...b].map(n => a[n % 36]).join('');
};

// Each session is two blobs: booth/<id>-a.json (first half) and booth/<id>-b.json (partner's half).
// Nothing is ever overwritten, so CDN caching of blob URLs is safe.
export async function readPart(id, part) {
  const name = `booth/${id}-${part}.json`;
  const { blobs } = await list({ prefix: name, limit: 1 });
  const blob = blobs.find(x => x.pathname === name);
  if (!blob) return null;
  const r = await fetch(blob.url, { cache: 'no-store' });
  return r.ok ? r.json() : null;
}
export async function writePart(id, part, data) {
  await put(`booth/${id}-${part}.json`, JSON.stringify(data), {
    access: 'public', contentType: 'application/json', addRandomSuffix: false
  });
}
export function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  try { return JSON.parse(req.body || '{}'); } catch { return {}; }
}

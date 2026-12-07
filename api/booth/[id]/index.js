import { validId, readPart } from '../../../lib/store.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'GET only' });
  const { id } = req.query;
  if (!validId(id)) return res.status(404).json({ error: 'not found' });
  try {
    const [a, b] = await Promise.all([readPart(id, 'a'), readPart(id, 'b')]);
    if (!a) return res.status(404).json({ error: 'not found' });
    res.setHeader('cache-control', 'no-store');
    res.status(200).json({ a: a.shots, b: b ? b.shots : null, theme: a.theme, caption: a.caption });
  } catch (e) { res.status(500).json({ error: 'storage failed' }); }
}

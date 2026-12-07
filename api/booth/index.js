import { THEMES, validShots, newId, writePart, body } from '../../lib/store.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const b = body(req);
  if (!validShots(b.shots)) return res.status(400).json({ error: 'need 4 jpeg shots' });
  const id = newId();
  try {
    await writePart(id, 'a', {
      shots: b.shots,
      theme: THEMES.includes(b.theme) ? b.theme : 'classic',
      caption: typeof b.caption === 'string' ? b.caption.slice(0, 28) : '',
      created: Date.now()
    });
    res.status(201).json({ id });
  } catch (e) { res.status(500).json({ error: 'storage failed' }); }
}

import { validId, validShots, readPart, writePart, body } from '../../../lib/store.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const { id } = req.query;
  if (!validId(id)) return res.status(404).json({ error: 'not found' });
  const b = body(req);
  if (!validShots(b.shots)) return res.status(400).json({ error: 'need 4 jpeg shots' });
  try {
    if (!(await readPart(id, 'a'))) return res.status(404).json({ error: 'not found' });
    if (await readPart(id, 'b')) return res.status(409).json({ error: 'already finished' });
    await writePart(id, 'b', { shots: b.shots, completed: Date.now() });
    res.status(200).json({ ok: true });
  } catch (e) { res.status(500).json({ error: 'storage failed' }); }
}

import { neon } from '@neondatabase/serverless';

const ORIGINS = new Set(['https://devprakashsahu.site', 'https://www.devprakashsahu.site']);
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max);

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).json({ error: 'Method not allowed' }); }
  if (!ORIGINS.has(req.headers.origin || '')) return res.status(403).json({ error: 'Forbidden' });
  if (!String(req.headers['content-type'] || '').includes('application/json')) return res.status(415).json({ error: 'Unsupported' });
  const b = req.body && typeof req.body === 'object' ? req.body : null;
  if (!b) return res.status(400).json({ error: 'Bad request' });
  if (b.website) return res.status(200).json({ ok: true });                     // honeypot: bots fill this
  const t = Number(b.t);
  if (t && Date.now() - t < 2500) return res.status(200).json({ ok: true });    // submitted too fast: bot
  const name = clean(b.name, 100), email = clean(b.email, 150).toLowerCase(), message = clean(b.message, 2000);
  if (!name || message.length < 5 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
    return res.status(400).json({ error: 'Add your name, a valid email and a message.' });
  try {
    const sql = neon(process.env.DATABASE_URL);
    await sql`CREATE TABLE IF NOT EXISTS messages (id SERIAL PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, message TEXT NOT NULL, created_at TIMESTAMPTZ DEFAULT now())`;
    const all = await sql`SELECT count(*)::int AS n FROM messages WHERE created_at > now() - interval '1 hour'`;
    const mine = await sql`SELECT count(*)::int AS n FROM messages WHERE email = ${email} AND created_at > now() - interval '1 hour'`;
    if (all[0].n >= 30 || mine[0].n >= 3) return res.status(429).json({ error: 'Too many messages. Please try again later.' });
    await sql`INSERT INTO messages (name, email, message) VALUES (${name}, ${email}, ${message})`;
    return res.status(200).json({ ok: true });
  } catch (e) {
    console.error('contact error');
    return res.status(500).json({ error: 'Server error. Please email me directly instead.' });
  }
}

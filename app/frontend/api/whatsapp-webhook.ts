import type { VercelRequest, VercelResponse } from '@vercel/node';
// Automated replies retired; do not process or log webhook payloads.
export default function handler(_req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(410).json({ error: 'Automated WhatsApp webhook retired. Contact KCROC directly.' });
}

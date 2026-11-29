import type { VercelRequest, VercelResponse } from '@vercel/node';
// Legacy database booking retired. Both public forms hand off directly to WhatsApp.
// Never process, store or log request data.
export default function handler(_req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'no-store');
  return res.status(410).json({ error: 'Online database booking has been retired. Use the booking page or contact KCROC directly.', bookingPage: '/book', arabicBookingPage: '/ar/book' });
}

import { createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE = 'paporeto_admin';
const MAX_AGE = 60 * 60 * 8;

export function json(res, status, data) {
  res.status(status).setHeader('Content-Type', 'application/json; charset=utf-8').end(JSON.stringify(data));
}

export function cookieOptions(value, maxAge = MAX_AGE) {
  return `${COOKIE}=${value}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${maxAge}`;
}

export function signSession() {
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!secret || secret.length < 32) throw new Error('ADMIN_SESSION_SECRET must have at least 32 characters');
  const expires = String(Math.floor(Date.now() / 1000) + MAX_AGE);
  const signature = createHmac('sha256', secret).update(expires).digest('hex');
  return `${expires}.${signature}`;
}

export function isAdmin(req) {
  const secret = process.env.ADMIN_SESSION_SECRET;
  const raw = (req.headers.cookie || '').split(';').map(v => v.trim()).find(v => v.startsWith(COOKIE + '='));
  if (!secret || !raw) return false;
  const token = decodeURIComponent(raw.slice(COOKIE.length + 1));
  const [expires, signature] = token.split('.');
  if (!expires || !signature || !/^\d+$/.test(expires) || Number(expires) < Math.floor(Date.now() / 1000)) return false;
  const expected = createHmac('sha256', secret).update(expires).digest('hex');
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function sameOrigin(req) {
  const origin = req.headers.origin;
  if (!origin) return true;
  try { return new URL(origin).host === req.headers.host; } catch { return false; }
}

export function clearCookie(res) {
  res.setHeader('Set-Cookie', cookieOptions('', 0));
}

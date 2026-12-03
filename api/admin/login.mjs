import { timingSafeEqual, createHash } from 'node:crypto';
import { get, list, put, del } from '@vercel/blob';
import { json, cookieOptions, signSession, sameOrigin } from '../../server/auth.mjs';

const PREFIX = 'papo-reto/admin-login-attempts/';
const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

async function readState(blob) {
  const result = await get(blob.url, { access: 'private' });
  if (!result?.stream) return null;
  const chunks = [];
  for await (const chunk of result.stream) chunks.push(Buffer.from(chunk));
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Método não permitido.' });
  if (!sameOrigin(req)) return json(res, 403, { error: 'Origem inválida.' });
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return json(res, 503, { error: 'Armazenamento de segurança indisponível. Tente novamente mais tarde.' });
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || expected.length < 12) return json(res, 503, { error: 'A senha administrativa ainda não foi configurada.' });

  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  const ip = forwarded || 'unknown';
  const key = createHash('sha256').update(ip).digest('hex');
  const pathname = PREFIX + key + '.json';
  let stateBlob;
  let state = { attempts: 0, windowStartedAt: Date.now(), blockedUntil: 0 };

  try {
    const page = await list({ prefix: pathname, limit: 1, token });
    stateBlob = page.blobs.find(item => item.pathname === pathname);
    if (stateBlob) state = (await readState(stateBlob)) || state;
  } catch (error) {
    console.error('admin rate limit read failed', error);
    return json(res, 503, { error: 'Não foi possível verificar o limite de tentativas. Tente novamente mais tarde.' });
  }

  const now = Date.now();
  if (state.blockedUntil > now) {
    const retryAfter = Math.ceil((state.blockedUntil - now) / 1000);
    res.setHeader('Retry-After', String(retryAfter));
    return json(res, 429, { error: 'Limite de cinco tentativas atingido. Aguarde 15 minutos antes de tentar novamente.' });
  }
  if (now - state.windowStartedAt > WINDOW_MS) state = { attempts: 0, windowStartedAt: now, blockedUntil: 0 };

  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const supplied = Buffer.from(password);
  const configured = Buffer.from(expected);
  const valid = supplied.length === configured.length && timingSafeEqual(supplied, configured);

  if (!valid) {
    state.attempts += 1;
    if (state.attempts >= MAX_ATTEMPTS) state.blockedUntil = now + WINDOW_MS;
    try {
      await put(pathname, JSON.stringify(state), { access: 'private', addRandomSuffix: false, allowOverwrite: true, contentType: 'application/json', token });
    } catch (error) {
      console.error('admin rate limit write failed', error);
      return json(res, 503, { error: 'Não foi possível registrar a tentativa. Tente novamente mais tarde.' });
    }
    if (state.blockedUntil) {
      res.setHeader('Retry-After', String(Math.ceil(WINDOW_MS / 1000)));
      return json(res, 429, { error: 'Limite de cinco tentativas atingido. Aguarde 15 minutos antes de tentar novamente.' });
    }
    return json(res, 401, { error: 'Senha incorreta.' });
  }

  try {
    if (stateBlob) await del(stateBlob.url, { token });
    res.setHeader('Set-Cookie', cookieOptions(signSession()));
    return json(res, 200, { ok: true });
  } catch (error) {
    console.error('admin session creation failed', error);
    return json(res, 500, { error: 'Não foi possível iniciar a sessão.' });
  }
}

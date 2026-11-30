import { timingSafeEqual } from 'node:crypto';
import { json, cookieOptions, signSession, sameOrigin } from '../../server/auth.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Método não permitido.' });
  if (!sameOrigin(req)) return json(res, 403, { error: 'Origem inválida.' });
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || expected.length < 12) return json(res, 503, { error: 'A senha administrativa ainda não foi configurada.' });
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const supplied = Buffer.from(password);
  const configured = Buffer.from(expected);
  if (supplied.length !== configured.length || !timingSafeEqual(supplied, configured)) {
    return json(res, 401, { error: 'Senha incorreta.' });
  }
  try {
    res.setHeader('Set-Cookie', cookieOptions(signSession()));
    return json(res, 200, { ok: true });
  } catch (error) {
    return json(res, 500, { error: 'Não foi possível iniciar a sessão.' });
  }
}

import { json, clearCookie, sameOrigin } from '../../server/auth.mjs';
export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Método não permitido.' });
  if (!sameOrigin(req)) return json(res, 403, { error: 'Origem inválida.' });
  clearCookie(res);
  return json(res, 200, { ok: true });
}

import { json, isAdmin } from '../../server/auth.mjs';
export default async function handler(req, res) {
  if (req.method !== 'GET') return json(res, 405, { error: 'Método não permitido.' });
  return json(res, 200, { authenticated: isAdmin(req) });
}

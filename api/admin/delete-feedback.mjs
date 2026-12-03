import { list, del } from '@vercel/blob';
import { json, isAdmin, sameOrigin } from '../../server/auth.mjs';

export default async function handler(req, res) {
  if (req.method !== 'POST') return json(res, 405, { error: 'Método não permitido.' });
  if (!sameOrigin(req)) return json(res, 403, { error: 'Origem inválida.' });
  if (!isAdmin(req)) return json(res, 401, { error: 'Acesso não autorizado.' });
  const id = typeof req.body?.id === 'string' ? req.body.id : '';
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) return json(res, 400, { error: 'Identificador inválido.' });
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return json(res, 503, { error: 'Armazenamento não configurado.' });
  try {
    const pathname = 'papo-reto/feedback/' + id + '.json';
    const page = await list({ prefix: pathname, limit: 10, token });
    const blob = page.blobs.find(item => item.pathname === pathname);
    if (!blob) return json(res, 404, { error: 'Resposta não encontrada.' });
    await del(blob.url, { token });
    return json(res, 200, { ok: true, deletedId: id });
  } catch (error) {
    console.error('feedback delete error', error);
    return json(res, 500, { error: 'Não foi possível excluir a resposta.' });
  }
}

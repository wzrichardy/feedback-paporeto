import { list } from '@vercel/blob';
import { json, isAdmin } from '../../server/auth.mjs';

export default async function handler(req, res) {
  if (req.method !== 'GET') return json(res, 405, { error: 'Método não permitido.' });
  if (!isAdmin(req)) return json(res, 401, { error: 'Acesso não autorizado.' });
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    return json(res, 200, {
      configured: false,
      connected: false,
      message: 'O token BLOB_READ_WRITE_TOKEN não está disponível nesta implantação. Confira se o Vercel Blob está conectado ao projeto e se a variável foi habilitada para o ambiente Production.'
    });
  }
  try {
    await list({ prefix: 'papo-reto/feedback/', limit: 1, token });
    return json(res, 200, { configured: true, connected: true });
  } catch (error) {
    console.error('blob health check failed', error);
    return json(res, 200, {
      configured: true,
      connected: false,
      message: 'A variável do Blob existe, mas o serviço recusou a conexão. Confira se o token pertence ao Blob conectado a este projeto e se não foi revogado.'
    });
  }
}

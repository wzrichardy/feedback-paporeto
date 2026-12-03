import { put, list, get } from '@vercel/blob';
import { randomUUID } from 'node:crypto';
import { json, isAdmin, sameOrigin } from '../server/auth.mjs';

const choices = {
  overall: ['Ótimo', 'Bom', 'Ruim', 'Péssimo'],
  idea_rating: ['Excelente ideia', 'Boa ideia', 'Mais ou menos', 'Não gostei da ideia'],
  learning_rating: ['Sim, com certeza', 'Sim, um pouco', 'Talvez', 'Não'],
  watch_interest: ['Sim, com certeza', 'Talvez', 'Não'],
};
const grades = ['6º ano', '7º ano', '8º ano', '9º ano', '1ª série do Ensino Médio', '2ª série do Ensino Médio', '3ª série do Ensino Médio', 'Outra série'];
const classes = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'Outra'];
const relations = ['Professor(a) ou funcionário(a)', 'Responsável por estudante', 'Ex-aluno(a)', 'Visitante ou membro da comunidade', 'Outro'];

function validate(body) {
  if (!body || typeof body !== 'object') return 'Dados inválidos.';
  for (const [key, values] of Object.entries(choices)) if (!values.includes(body[key])) return 'Responda todas as perguntas de avaliação.';
  if (typeof body.full_name !== 'string' || body.full_name.trim().length < 2 || body.full_name.trim().length > 120) return 'Informe seu nome e sobrenome.';
  if (typeof body.is_student !== 'boolean') return 'Informe se você é estudante.';
  if (body.is_student && (!grades.includes(body.grade) || !classes.includes(body.class_name))) return 'Selecione sua série e turma.';
  if (!body.is_student && !relations.includes(body.school_relation)) return 'Informe sua relação com a escola.';
  if (typeof body.liked_text === 'string' && body.liked_text.length > 700) return 'A resposta excede o limite permitido.';
  if (typeof body.improvement_text === 'string' && body.improvement_text.length > 700) return 'A resposta excede o limite permitido.';
  if (body.consent !== true) return 'É necessário confirmar a leitura do aviso de privacidade.';
  return null;
}

async function readBlob(url) {
  const result = await get(url, { access: 'private' });
  if (!result || !result.stream) throw new Error('Não foi possível ler um registro privado.');
  const chunks = [];
  for await (const chunk of result.stream) chunks.push(Buffer.from(chunk));
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export default async function handler(req, res) {
  if (req.method === 'POST') {
    if (!sameOrigin(req)) return json(res, 403, { error: 'Origem inválida.' });
    const error = validate(req.body);
    if (error) return json(res, 400, { error });
    if (!process.env.BLOB_READ_WRITE_TOKEN) return json(res, 503, { error: 'Armazenamento ainda não configurado na Vercel.' });
    try {
      const record = {
        id: randomUUID(),
        created_at: new Date().toISOString(),
        overall: req.body.overall,
        idea_rating: req.body.idea_rating,
        learning_rating: req.body.learning_rating,
        watch_interest: req.body.watch_interest,
        liked_text: typeof req.body.liked_text === 'string' ? req.body.liked_text.trim() || null : null,
        improvement_text: typeof req.body.improvement_text === 'string' ? req.body.improvement_text.trim() || null : null,
        full_name: req.body.full_name.trim(),
        is_student: req.body.is_student,
        grade: req.body.is_student ? req.body.grade : null,
        class_name: req.body.is_student ? req.body.class_name : null,
        school_relation: req.body.is_student ? null : req.body.school_relation,
      };
      await put(`papo-reto/feedback/${record.id}.json`, JSON.stringify(record), {
        access: 'private',
        addRandomSuffix: false,
        contentType: 'application/json',
        token: process.env.BLOB_READ_WRITE_TOKEN,
      });
      return json(res, 201, { ok: true });
    } catch (e) {
      console.error('feedback storage error', e);
      return json(res, 500, { error: 'Não foi possível salvar sua resposta. Tente novamente.' });
    }
  }

  if (req.method === 'GET') {
    if (!isAdmin(req)) return json(res, 401, { error: 'Acesso não autorizado.' });
    if (!process.env.BLOB_READ_WRITE_TOKEN) return json(res, 503, { error: 'Armazenamento não configurado.' });
    try {
      let cursor;
      const records = [];
      do {
        const page = await list({ prefix: 'papo-reto/feedback/', cursor, limit: 1000, token: process.env.BLOB_READ_WRITE_TOKEN });
        for (let index = 0; index < page.blobs.length; index += 20) {
          const batch = page.blobs.slice(index, index + 20);
          records.push(...await Promise.all(batch.map(blob => readBlob(blob.url))));
        }
        cursor = page.hasMore ? page.cursor : undefined;
      } while (cursor);
      records.sort((a, b) => b.created_at.localeCompare(a.created_at));
      return json(res, 200, { records });
    } catch (e) {
      console.error('feedback list error', e);
      return json(res, 500, { error: 'Não foi possível carregar as respostas.' });
    }
  }
  return json(res, 405, { error: 'Método não permitido.' });
}

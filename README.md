# Papo Reto — Feedback

Aplicação de coleta de feedback para o projeto escolar **Papo Reto**: questionário público, respostas abertas e dashboard privado.

## Questionário
1. Avaliação geral: **Ótimo / Bom / Ruim / Péssimo**.
2. Opinião sobre alunos produzirem vídeos educativos.
3. Percepção se o projeto torna a aprendizagem mais dinâmica.
4. Interesse em assistir aos conteúdos.
5. Duas perguntas abertas opcionais.
6. Nome e sobrenome; **Você é estudante?** Sim/Não. Se Sim, informa série e turma. Não perguntamos se estuda na escola específica.

## Tecnologias
React, TypeScript, Vite, Supabase Auth/PostgreSQL + RLS, gráficos em barras, SheetJS (Excel), CSV e relatório TXT.

## Setup Supabase
1. Crie um projeto Supabase.
2. Abra SQL Editor e execute `supabase/migrations/20261130000000_feedback_schema.sql`.
3. Em Authentication, crie o usuário administrador (email/senha).
4. Copie o UUID desse usuário; substitua o UUID de exemplo em `supabase/admin-bootstrap.sql` e execute esse script. Isso insere o admin na tabela de acesso permitida.
5. Configure as variáveis abaixo no ambiente local (arquivo `.env.local`) e na hospedagem (Vercel):
   - `VITE_SUPABASE_URL`: URL do projeto.
   - `VITE_SUPABASE_ANON_KEY`: chave anon/public do Supabase. **Nunca** use a service-role key no frontend.
   - `VITE_ADMIN_USERNAME`: login-alias (nome de usuário que a equipe digitará).
   - `VITE_ADMIN_EMAIL`: email Auth correspondente ao alias. O email fica interno ao mapeamento do app, mas está no bundle público como variável frontend; não é segredo. A senha nunca deve ser colocada no repositório.
6. Instale e execute `npm install`, `npm run dev`. Verificação: `npm run typecheck` e `npm run build`.

## Painel administrativo
Link **Acesso da equipe** no rodapé. Login por alias + senha; autenticação de verdade pelo Supabase Auth. RLS só permite leitura de respostas a contas allowlisted em `admin_users`. Painel com cards, gráficos de distribuição, filtros por período/série, busca, respostas abertas, tabela individual e exportações Excel/CSV/relatório resumido.

## Segurança / checklist de lançamento
- RLS: visitante pode inserir, mas não consultar, alterar ou apagar respostas. Admin allowlisted pode consultar.
- O dashboard não implementa exclusão de registros, auditoria, CAPTCHA/rate limiting ou prevenção avançada de spam. Recomenda-se Edge Function com rate-limit e CAPTCHA antes de divulgar publicamente.
- O nome é dado identificável. A escola deve decidir se é necessário; alternativa é remover/tornar opcional.
- A confirmação no formulário é um aviso de participação voluntária, **não substitui** consentimento/autorização formal quando exigidos.
- Por envolver possíveis menores: validar com escola/orientação a finalidade, base legal, autorizações/consentimentos necessários, responsável pelo tratamento, contato para direitos LGPD, prazo de retenção e procedimento de exclusão/anonimização.
- `docs/PRIVACY.md` e `docs/TERMS.md` são minutas de trabalho e precisam de revisão/aprovação institucional/jurídica. Não garantem conformidade LGPD.

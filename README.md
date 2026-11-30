# Papo Reto — Feedback

Formulário público para avaliação do projeto escolar **Papo Reto** e dashboard restrito à equipe.

## Stack
React + TypeScript + Vite, Supabase Auth/Postgres com Row Level Security, Recharts e SheetJS.

## Fluxo
1. Avaliação geral: Ótimo / Bom / Ruim / Péssimo.
2. Opinião sobre alunos produzirem vídeos educativos.
3. Percepção sobre aprendizagem mais dinâmica.
4. Interesse em assistir aos conteúdos.
5. Duas perguntas abertas opcionais.
6. Nome, estudante (sim/não); se estudante, série e turma. Não perguntamos se a pessoa estuda na escola específica.

## Setup
1. Crie um projeto Supabase.
2. Execute `supabase/migrations/20261130000000_feedback_schema.sql` no SQL Editor.
3. Crie um usuário administrador em Supabase Auth. Copie seu UUID e substitua no `supabase/admin-bootstrap.sql`, depois execute o SQL para adicioná-lo à allowlist.
4. Configure `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_ADMIN_USERNAME` (alias exibido no login) e `VITE_ADMIN_EMAIL` (email Auth mapeado ao alias) nas variáveis locais e Vercel. Nunca use service_role no frontend.
5. `npm install` e `npm run dev`. Teste com `npm run typecheck` e `npm run build`.

## Administração
Acesso da equipe no rodapé. Admin autentica via Supabase Auth e só usuários cadastrados na tabela `admin_users` podem consultar as respostas (RLS). Dashboard com indicadores, filtros por período/série, gráficos, comentários e exportação CSV/Excel/relatório resumido.

## Segurança e lançamento
RLS impede leitura pública e restringe leitura a admins allowlisted. O MVP não implementa rate-limit/CAPTCHA, remoção administrativa no dashboard nem auditoria de alterações. Avalie Edge Function + CAPTCHA/rate limiting antes de exposição pública. O nome identifica participantes; considere removê-lo ou torná-lo opcional se não for necessário. Por envolver estudantes menores, aprovação institucional e revisão do aviso, base legal, consentimento/autorizações, canal de contato e prazo de retenção são pré-requisitos. Os documentos LGPD são modelos de trabalho, não garantia de conformidade jurídica.

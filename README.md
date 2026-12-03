# Papo Reto — Feedback

Aplicação de feedback do projeto escolar Papo Reto. Frontend React/Vite, API serverless da Vercel, Vercel Blob Private Storage e painel administrativo protegido por senha.

## Fluxo do formulário
1. Uma primeira etapa com as quatro perguntas objetivas: avaliação geral (Ótimo/Bom/Ruim/Péssimo) e as três perguntas sobre a proposta.
2. Uma etapa com duas respostas abertas opcionais.
3. Identificação: nome e sobrenome; pergunta se é estudante; se Sim, série e turma. Se Não, somente nome e sobrenome.
4. Confirmação de leitura do aviso e participação voluntária; envio.

## Armazenamento e segurança
Não usa Supabase nem banco relacional. Cada envio é armazenado como um arquivo JSON separado em **Vercel Blob Private Storage**. As funções da Vercel usam a credencial privada; visitantes não têm acesso de leitura. O dashboard consulta as respostas somente após autenticação por senha no servidor. A sessão usa cookie HttpOnly, Secure, SameSite=Lax e assinatura HMAC.

## Configuração na Vercel
1. Abra o projeto **feedback-papo-reto** no painel da Vercel.
2. Entre em **Storage** e crie um **Blob Store** com acesso **Private**. Conecte-o ao projeto e selecione Production, Preview e Development conforme necessário. A Vercel disponibiliza `BLOB_READ_WRITE_TOKEN` ao projeto.
3. Em **Settings → Environment Variables**, crie:
   - `ADMIN_PASSWORD`: senha forte e exclusiva para o acesso da equipe (mínimo recomendado: 16 caracteres).
   - `ADMIN_SESSION_SECRET`: segredo aleatório de pelo menos 32 caracteres. Exemplo para gerar localmente: `openssl rand -base64 48`. Não reutilize a senha administrativa.
4. Salve as variáveis e faça um novo deploy para aplicá-las.
5. O link **Acesso da equipe** aparece no rodapé. O login pede somente a senha.

**Não** crie variáveis `VITE_*` para segredos: tudo com prefixo `VITE_` é incorporado ao JavaScript público. Não coloque tokens, senhas ou secrets no GitHub.

## Desenvolvimento local
```bash
npm install
npm run dev
npm run typecheck
npm run build
```
Para testar a API localmente, use `vercel dev` após instalar a Vercel CLI e configurar `BLOB_READ_WRITE_TOKEN`, `ADMIN_PASSWORD` e `ADMIN_SESSION_SECRET` em um arquivo local não versionado.

## Dashboard
Indicadores gerais, percentuais de avaliação, distribuição das respostas objetivas, participação por série, respostas abertas, tabela individual, filtros por período/série e busca. Exportação Excel, CSV e relatório resumido MVP.

## LGPD e lançamento
- `docs/PRIVACY.md` e `docs/TERMS.md` são minutas que exigem aprovação da escola/controlador.
- A escola deve identificar o controlador e canal de direitos, definir hipótese legal, prazo de retenção e autorizações necessárias.
- O público inclui potencialmente menores de idade: aplicar o melhor interesse e avaliar as exigências do art. 14 da LGPD e orientações da ANPD antes de coletar dados.
- Nome e sobrenome são dados identificáveis. Confirme se são necessários para o objetivo do projeto.
- Este MVP ainda não possui CAPTCHA, rate limiting distribuído, trilha de auditoria ou exclusão de registros no painel. Defina um procedimento de retenção e descarte antes da abertura pública.
- O Blob Store deve ser **Private**, nunca Public, porque as respostas incluem dados pessoais.
- A senha e o segredo da sessão são secretos server-side; o cookie não expõe credenciais.

## Compartilhamento e identidade visual
O favicon e o cartão de compartilhamento atuais são uma identidade temporária Papo Reto. Substituir pelo arquivo original da marca quando a imagem do Pinterest for fornecida como arquivo de imagem direto.

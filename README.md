# Papo Reto — Feedback

Aplicação web de feedback do projeto escolar Papo Reto, vinculado à E.E. PEI Maria Helena Faria Lima e Cunha.

## O que o site faz

- Apresenta o projeto e permite iniciar uma avaliação.
- Coleta uma avaliação geral e três respostas objetivas sobre a proposta do Papo Reto.
- Permite enviar duas respostas abertas opcionais.
- Solicita nome e sobrenome e pergunta **“Você é estudante?”**, com respostas Sim ou Não.
- Quando a resposta é Sim, solicita série e turma. Quando é Não, não exibe campos adicionais de vínculo escolar.
- Exige a confirmação de leitura do aviso de privacidade e de participação voluntária antes do envio.
- Disponibiliza aviso de privacidade, termos de uso e política de cookies.

## Painel administrativo

O acesso é feito pelo link **Acesso da equipe**, no rodapé da página inicial. Após autenticação por senha, o painel permite:

- Consultar indicadores e respostas individuais.
- Filtrar respostas por série e período e pesquisar nomes ou comentários.
- Exportar os registros em CSV e em planilha compatível com Excel.
- Gerar um relatório resumido em texto.
- Excluir individualmente uma resposta, com confirmação.

O painel e as APIs administrativas exigem uma sessão autenticada. Não existe uma página administrativa pública separada do fluxo principal da aplicação.

## Tecnologias e armazenamento

- React, TypeScript e Vite na aplicação web.
- Funções serverless da Vercel para a API.
- Vercel Blob com acesso privado para armazenar cada resposta como um arquivo JSON.
- Lucide React para os ícones da interface.

As respostas são gravadas no servidor. A listagem e a exclusão são realizadas por APIs administrativas protegidas; o navegador público não recebe acesso direto de leitura ao armazenamento.

## Segurança configurada

- `BLOB_READ_WRITE_TOKEN`: credencial privada do Vercel Blob, usada somente no servidor.
- `ADMIN_PASSWORD`: senha de acesso ao painel.
- `ADMIN_SESSION_SECRET`: segredo usado para assinar a sessão administrativa; deve ter pelo menos 32 caracteres.
- Cookie de sessão com `HttpOnly`, `Secure`, `SameSite=Lax` e validade de oito horas.
- Verificação de origem nas operações de envio, login e exclusão.
- Respostas das APIs com cabeçalho `Cache-Control: no-store`.
- O login registra tentativas por endereço IP no Blob e aplica bloqueio após cinco senhas incorretas durante a janela de 15 minutos. Como o Blob não oferece atualização transacional para esse contador, requisições simultâneas podem disputar a gravação; esse mecanismo não deve ser tratado como limitador distribuído com garantia contra concorrência.

Os segredos não devem ser incluídos no código do frontend, no repositório ou em variáveis com prefixo `VITE_`.

## Configuração de implantação

No projeto da Vercel:

1. Conecte um Vercel Blob Store com acesso **Private** ao projeto.
2. Confirme que `BLOB_READ_WRITE_TOKEN` está disponível no ambiente de implantação.
3. Configure `ADMIN_PASSWORD` com uma senha forte e exclusiva.
4. Gere e configure `ADMIN_SESSION_SECRET` com pelo menos 32 caracteres aleatórios.
5. Faça um novo deploy após alterar as variáveis.

Não compartilhe os valores dessas variáveis em mensagens, capturas de tela ou commits.

## Desenvolvimento e validação

Requisitos: Node.js 20 ou compatível e npm.

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

As funções serverless e o armazenamento privado dependem do ambiente Vercel e das variáveis de ambiente correspondentes. Para testar a API localmente, use a Vercel CLI com as variáveis configuradas em arquivo local não versionado.

O GitHub Actions executa verificações de sintaxe das funções da API, TypeScript e build a cada push ou pull request para `main`.

## Privacidade e uso escolar

Os documentos `docs/PRIVACY.md` e `docs/TERMS.md` são textos informativos sujeitos à validação institucional. Antes da coleta real, a escola deve confirmar formalmente o controlador, o canal de contato para direitos dos participantes, a hipótese legal aplicável, o prazo de retenção e as condições de participação de crianças e adolescentes.

O formulário solicita nome e sobrenome, portanto identifica os participantes. A escola deve confirmar que essa identificação é necessária para a finalidade do projeto. A aplicação não deve ser apresentada como certificada ou como garantia de conformidade jurídica.

## Dados armazenados

Cada resposta contém identificador, data de criação, avaliação geral, respostas objetivas, comentários opcionais, nome, indicação de estudante e, somente quando aplicável, série e turma.

# Aviso de Privacidade — Papo Reto

**Documento-base. Não publicar nem iniciar a coleta até a escola completar e aprovar os campos pendentes.**

## 1. Responsável pelo tratamento
Controlador: **[nome oficial da escola ou entidade responsável]**.  
Contato para privacidade e exercício de direitos: **[e-mail/canal institucional]**.  
Encarregado, quando aplicável: **[nome ou canal]**.

A equipe do projeto não deve se autodeclarar controladora sem validação institucional.

## 2. Dados tratados
O formulário solicita nome e sobrenome, se a pessoa é estudante e, quando sim, série e turma. Também registra quatro escolhas de avaliação e duas respostas abertas opcionais. A infraestrutura pode processar dados técnicos de conexão para segurança e funcionamento. Não solicite dados sensíveis, telefone, e-mail, documentos ou dados de terceiros nas respostas abertas.

O nome identifica diretamente o participante. A escola deve confirmar se ele é realmente necessário para a avaliação; se não for, remova-o ou torne-o opcional antes de divulgar o formulário.

## 3. Finalidades
As respostas destinam-se a avaliar a aceitação da proposta Papo Reto, compreender a percepção sobre aprendizagem dinâmica e interesse nos vídeos, orientar melhorias e apoiar a apresentação acadêmica do projeto. Não usar para avaliação individual de desempenho escolar, publicidade ou decisões sobre estudantes.

## 4. Crianças e adolescentes
O público pode incluir crianças e adolescentes. O tratamento deve observar e prevalecer o melhor interesse, conforme art. 14 da Lei nº 13.709/2018 (LGPD) e orientação da ANPD. A escola deve avaliar concretamente a hipótese legal aplicável, as informações aos responsáveis e aos próprios estudantes, as autorizações/consentimentos necessários e as salvaguardas antes da coleta. A caixa de confirmação voluntária no formulário não substitui consentimento parental ou autorização institucional quando exigidos.

## 5. Armazenamento, acesso e compartilhamento
As respostas são armazenadas em objetos JSON em **Vercel Blob Private Storage**, acessíveis somente por funções do servidor com credencial de armazenamento. A leitura pelo painel exige senha administrativa e sessão assinada em cookie HttpOnly. As respostas não são publicadas por URL pública. O provedor de infraestrutura atua conforme seus próprios termos e condições; a escola deve avaliar a contratação, região de armazenamento e transferências internacionais aplicáveis.

A equipe deve limitar o acesso administrativo às pessoas autorizadas. Para apresentação, divulgar estatísticas agregadas e remover nomes e detalhes que permitam identificar estudantes.

## 6. Retenção e descarte
Prazo de retenção: **[definir pela escola]**. Ao final da finalidade ou do prazo aprovado, os registros devem ser eliminados ou anonimizados de forma segura. O painel MVP ainda não possui botão de exclusão individual ou em lote; a equipe deve definir um procedimento administrativo de descarte antes de abrir a coleta.

## 7. Direitos dos titulares
Solicitações de confirmação de tratamento, acesso, correção, informação, oposição e eliminação quando cabível devem ser encaminhadas ao controlador pelo contato acima, observadas as hipóteses e limites legais. A escola deve definir o fluxo para responder e verificar a identidade sem coletar dados excessivos.

## 8. Segurança e limitações
O painel e a API usam autenticação por senha no servidor, cookie HttpOnly/Secure/SameSite, leitura restrita de Blob privado, validação de campos e cabeçalhos sem cache para dados. Este MVP não possui CAPTCHA, rate limiting distribuído, trilha de auditoria administrativa nem exclusão no painel. A senha e o segredo de sessão devem ser fortes, exclusivos e guardados apenas nas variáveis de ambiente da Vercel, nunca no frontend ou repositório.

**Este documento é uma minuta operacional, não parecer jurídico nem certificação de conformidade LGPD. A escola/controlador deve completar, revisar e aprovar o texto e a operação antes da coleta.**
## Referências normativas oficiais
- Lei nº 13.709/2018 (LGPD), especialmente arts. 6º, 7º, 14 e 18: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm
- Enunciado CD/ANPD nº 1/2023 sobre o tratamento de dados de crianças e adolescentes: https://www.gov.br/anpd/pt-br/acesso-a-informacao/institucional/atos-normativos/regulamentacoes_anpd
- Guia da ANPD sobre hipóteses legais e legítimo interesse: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_hipoteses_legais_tratamento_de_dados_pessoais_legitimo_interesse

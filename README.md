# DETMOTOS — sistema de gestão

Aplicação inicial em Next.js para gestão de uma loja de motopeças, com vendas por balcão e WhatsApp.

## O que esta versão já demonstra
- Painel de indicadores com dados fictícios.
- Cadastro de produtos e consulta de estoque.
- Registro de venda com baixa de estoque na interface.
- Cadastro de contas a pagar e marcação de pagamento.
- Seleção de arquivos de nota fiscal e boleto.
- Campo de anotações para acordos externos.

**Importante:** esta é uma versão inicial de demonstração. Os dados ainda ficam em memória no navegador e são perdidos ao atualizar a página. Upload, leitura automática de documentos, autenticação, permissões e persistência ainda precisam ser conectados ao Supabase antes de usar com dados reais.

## Rodar localmente
1. Instale Node.js 20 ou superior.
2. No terminal, dentro da pasta do projeto, rode `npm install`.
3. Rode `npm run dev`.
4. Abra `http://localhost:3000`.

## Publicar no GitHub
1. Crie um repositório privado chamado `detmotos-gestao`.
2. Extraia este ZIP e envie os arquivos para o repositório (ou use Git no computador).
3. Não envie `.env.local`, senhas, chaves ou documentos de clientes.

## Conectar o Supabase
1. Crie um projeto Supabase.
2. Copie `.env.example` para `.env.local` e preencha URL e chave pública (anon/publishable).
3. Execute `supabase/schema.sql` no SQL Editor.
4. Crie um bucket privado `business-documents` para notas, boletos e comprovantes.
5. Configure políticas RLS para que funcionários autenticados só acessem os dados da DETMOTOS e operações administrativas sejam restritas ao dono.

Antes de produção, implementar e testar: login, recuperação de senha, convite de funcionários, RLS por empresa, trilha de auditoria, upload privado, extração/OCR com revisão humana e transações atômicas para venda/baixa de estoque. Nunca guardar chave `service_role` no navegador.

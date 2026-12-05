# Tutorial de Instalação e Teste Local — Sistema Biscoitos Rodrigo

Este guia explica passo a passo como instalar, configurar e testar o sistema no seu computador usando `localhost:3000` conectado ao banco de dados real no **Supabase**.

---

## 1. Pré-requisitos

Antes de começar, instale no seu computador:
1. **Git:** [https://git-scm.com/downloads](https://git-scm.com/downloads)
2. **Node.js (versão 20 ou superior, recomendado LTS):** [https://nodejs.org](https://nodejs.org)

Para conferir se ambos estão instalados, abra o terminal (PowerShell ou Prompt de Comando) e rode:
```powershell
git --version
node -v
npm -v
```

---

## 2. Baixar o projeto (Clonar o repositório)

No terminal, escolha uma pasta no seu computador e execute:
```powershell
git clone https://github.com/longhiisa/biscoito-site.git
cd biscoito-site\frontend
```

---

## 3. Instalar as dependências

Dentro da pasta `frontend`, execute:
```powershell
npm install
```

---

## 4. Configurar as variáveis de ambiente (`.env.local`)

1. Na pasta `frontend`, copie o arquivo `.env.example` e renomeie a cópia para `.env.local` (ou crie um arquivo chamado `.env.local`).
2. Preencha o `.env.local` com os valores do projeto Supabase (peça as chaves ao responsável pelo projeto ou copie no painel do Supabase em **Project Settings → API Keys**):

```env
NEXT_PUBLIC_SUPABASE_URL=https://erkyjkkipnuazlvrargw.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=COLE_AQUI_A_CHAVE_PUBLISHABLE
SUPABASE_SERVICE_ROLE_KEY=COLE_AQUI_A_CHAVE_SERVICE_ROLE
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_DEMO_MODE=false
```

> **Atenção:** Nunca envie o arquivo `.env.local` para o GitHub (ele já está protegido pelo `.gitignore`).

---

## 5. Rodar o sistema localmente

Ainda dentro da pasta `frontend`, execute:
```powershell
npm run dev
```

Quando aparecer no terminal `Ready in ...`, abra o navegador e acesse:
- **URL:** [http://localhost:3000](http://localhost:3000)

*(O sistema redireciona automaticamente para `/login`.)*

---

## 6. Login de teste

Entre com o usuário administrador padrão:
- **E-mail:** `admin@biscoitosrodrigo.com.br`
- **Senha:** `Rodrigo@2026!`

---

## 7. Roteiro rápido do que testar

Após entrar no sistema:
1. **Visão Geral (`/painel`):** confira os indicadores de rotas, faturamento e equipe.
2. **Catálogo & Gramaturas (`/cadastros`):** cadastre, edite e exclua um produto de teste.
3. **Lançar Nova Rota (`/rotas/nova`):** crie uma rota selecionando dia da semana, entregador e produtos.
4. **Rotas & Retornos (`/rotas`):** filtre por dia, clique em **Conferir Retornos** para dar baixa (100% ou com devolução), edite ou exclua uma rota.
5. **Romaneio (`/consolidacao`) e Relatório Semanal (`/relatorios`):** confira os totais consolidados a partir das rotas salvas no banco.
6. **Equipe & Funções (`/equipe`):** adicione, edite ou remova um colaborador.
7. **Cadastrar Pessoa (`/usuarios/novo`):** disponível para administradores convidarem novos usuários por e-mail.

---

## 8. Problemas comuns

- **"Porta 3000 já está em uso":** feche outro servidor rodando ou rode `npx next dev -p 3001` (e atualize `NEXT_PUBLIC_SITE_URL=http://localhost:3001` se for testar convites).
- **Erro de configuração do Supabase no login:** confira se o arquivo se chama exatamente `.env.local` dentro da pasta `frontend` (e não `.env.local.txt`) e reinicie o `npm run dev` após editar o arquivo.
- **Convite por e-mail não abre no `localhost`:** no painel do Supabase (**Authentication → URL Configuration → Redirect URLs**), confirme que `http://localhost:3000/auth/callback` está adicionado.

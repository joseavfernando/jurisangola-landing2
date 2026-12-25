# JúrisAngola – Landing Page e Painel Administrativo

Plataforma oficial do **JúrisAngola**, um ecossistema digital de educação e difusão jurídica focado no **Direito Angolano** e **Direito Internacional**.

> **Slogan:** O Direito Angolano ao alcance de todos

🌐 Site: [https://jurisangola-wine.vercel.app](https://jurisangola-wine.vercel.app)

<img src="./app//public/image.png">

## Sobre o Projeto

O **JúrisAngola** é uma plataforma criada para democratizar o acesso ao conhecimento jurídico através de:

- Conteúdo institucional e landing page
- Palestras e actividades
- Biblioteca digital de materiais jurídicos
- Área de doações
- Painel administrativo completo com permissões por cargo (roles)

## Funcionalidades

### Área pública

- Página inicial com apresentação do projecto, valores, biblioteca, actividades, doações e formulário de contacto
- Página de actividades e palestras, com página de detalhe por actividade (capa e galeria de imagens)
- Biblioteca digital com livros publicados, filtro por categoria, pesquisa por título/autor e descarregamento em PDF
- Página de doações com registo de intenções de doação
- Formulário de contacto ligado à base de dados

### Área administrativa (`/admin`)

- Login com Supabase Auth
- Dashboard com estatísticas e mensagens recentes
- Gestão de mensagens recebidas, com leitura e marcação de lidas
- Gestão da biblioteca: criar, editar, apagar, publicar e despublicar livros, com upload de PDF e capa
- Gestão de actividades: criar, editar, apagar, publicar e despublicar, com imagens
- Gestão de doações: confirmar e cancelar registos
- Gestão de perfis e cargos (roles)
- Criação de membros a partir do próprio sistema

### Responsividade

- Todas as páginas adaptadas a telemóvel, tablet e desktop
- Menu público com gaveta no telemóvel
- Sidebar do admin transformada em gaveta com barra de topo em ecrãs pequenos
- Tabelas do admin escondem colunas secundárias em ecrãs pequenos
- Leitura de mensagens em ecrã inteiro no telemóvel

## Roles e Permissões

| Role          | Acesso principal                                      |
|---------------|--------------------------------------------------------|
| `super_admin` | Acesso total                                          |
| `admin`       | Gestão geral (conteúdos, mensagens, doações, perfis)  |
| `editor`      | Actividades e Biblioteca                              |
| `financeiro`  | Doações e Dashboard                                   |
| `viewer`      | Acesso limitado                                       |

Os cargos podem ser alterados em **Admin → Perfis**, sem recriar utilizadores. As permissões são definidas em `lib/auth.ts` e reforçadas pelas políticas RLS no Supabase.

### Fluxo de criação de membros

1. O admin acede a **Admin → Perfis**
2. Clica em **Novo Membro**
3. Define nome, email, palavra-passe e role
4. O sistema cria o utilizador no Supabase Auth e o respectivo registo em `profiles`
5. O membro já pode entrar no painel com as permissões do seu cargo

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router, Turbopack)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Supabase](https://supabase.com) (base de dados PostgreSQL, autenticação e storage)
- [Lucide React](https://lucide.dev)
- [Docker](https://www.docker.com) (opcional)
- [Vercel](https://vercel.com) (deploy)
- Yarn (gestor de pacotes)

## Variáveis de ambiente

Cria um ficheiro `.env.local` na raiz do projecto:

```bash
NEXT_PUBLIC_SUPABASE_URL=o_url_do_projecto_supabase
NEXT_PUBLIC_SUPABASE_ANON_KEY=a_chave_anonima_do_supabase
SUPABASE_SERVICE_ROLE_KEY=a_chave_service_role_do_supabase
```

Os valores estão no painel do Supabase, em **Project Settings → API**.

> ⚠️ A `SUPABASE_SERVICE_ROLE_KEY` é secreta, só é usada no servidor (criação de utilizadores) e nunca deve ter o prefixo `NEXT_PUBLIC_`.

## Como correr localmente

### Com Yarn

```bash
# Instalar dependências
yarn

# Correr em desenvolvimento
yarn dev
```

Acede a <http://localhost:3000>.

### Com Docker

```bash
docker compose up --build
```

Acede a <http://localhost:3001>.

> A porta 3001 é usada no Docker para não colidir com outros serviços locais na 3000.
> Depois de alterar código, usa sempre `--build` para a imagem ser reconstruída com as alterações.

## Estrutura do projecto

```
.
├── app/
│   ├── layout.tsx              # Layout raiz (html/body, metadata)
│   ├── page.tsx                # Página principal
│   ├── globals.css             # Estilos globais (Tailwind v4)
│   ├── actividades/
│   │   ├── page.tsx            # Lista de actividades
│   │   └── [id]/page.tsx       # Detalhe da actividade
│   ├── biblioteca/
│   │   └── page.tsx            # Biblioteca digital pública
│   ├── doacoes/
│   │   └── page.tsx            # Página pública de doações
│   ├── api/
│   │   └── admin/create-user/  # Criação de membros (servidor)
│   └── admin/
│       ├── layout.tsx          # Layout do admin (autenticação + sidebar)
│       ├── page.tsx            # Dashboard
│       ├── login/page.tsx      # Login
│       ├── messages/page.tsx   # Mensagens recebidas
│       ├── books/              # Gestão de livros (lista, novo, editar)
│       ├── activities/         # Gestão de actividades (lista, nova, editar)
│       ├── donations/          # Gestão de doações
│       └── profiles/           # Gestão de perfis e cargos
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── WhatWeDo.tsx
│   ├── Values.tsx
│   ├── Library.tsx
│   ├── Activities.tsx
│   ├── Donate.tsx
│   ├── Contact.tsx
│   ├── Footer.tsx
│   └── admin/
│       └── Sidebar.tsx         # Navegação do painel administrativo
├── lib/
│   ├── supabase.ts             # Cliente Supabase (browser)
│   ├── supabase-admin.ts       # Cliente Supabase (servidor, service role)
│   └── auth.ts                 # Perfis, roles e permissões
├── postcss.config.mjs          # Configuração do Tailwind v4
├── Dockerfile
└── docker-compose.yml
```

## Base de dados (Supabase)

Tabelas utilizadas:

| Tabela | Descrição |
| --- | --- |
| `contact_messages` | Mensagens do formulário de contacto |
| `books` | Livros da biblioteca |
| `book_categories` | Categorias dos livros |
| `activities` | Actividades e palestras |
| `activity_images` | Imagens da galeria das actividades |
| `donations` | Registos de intenções de doação |
| `profiles` | Perfis dos utilizadores do admin (nome, cargo, departamento) |

Storage buckets:

- `books`, com as pastas `files` (PDFs) e `covers` (capas)
- `activities`, com as imagens das actividades

A autenticação do admin usa Supabase Auth com email e palavra-passe. Cada utilizador tem uma linha correspondente em `profiles`, que define o seu cargo.

### Segurança (RLS)

Todas as tabelas têm Row Level Security activo. O padrão geral é:

- Visitantes sem login podem apenas **criar** registos públicos (mensagens de contacto e doações) e ler conteúdo publicado
- Leitura e gestão de dados internos exigem utilizador autenticado
- Cada utilizador lê o seu próprio perfil; a gestão de perfis é reservada a administradores

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `yarn dev` | Ambiente de desenvolvimento |
| `yarn build` | Build de produção |
| `yarn start` | Correr a build de produção |
| `docker compose up --build` | Correr com Docker |

## Deploy

O deploy é feito na [Vercel](https://vercel.com), ligado ao repositório do GitHub:

- Push ou merge na branch `main` faz deploy automático para produção
- Branches e Pull Requests geram um link de preview para testar antes do merge
- As variáveis de ambiente têm de estar configuradas na Vercel, em **Settings → Environment Variables**

## Contribuição interna

1. Cria ou usa uma branch de feature (ex.: `feature/actividade-imagens-e-doacoes`)
2. Desenvolve e testa localmente com `yarn dev`
3. Faz commits claros e descritivos
4. Testa no preview da Vercel gerado pela branch
5. Faz merge para a `main`
6. O deploy para produção é automático via Vercel

## Licença

Uso interno do projecto JúrisAngola.

## Autor

Projecto desenvolvido no âmbito do **JúrisAngola**.

# JúrisAngola – Landing Page

Landing page oficial do **JúrisAngola**, um ecossistema de educação e difusão jurídica focado no Direito Angolano.

> **Slogan:** O Direito Angolano ao alcance de todos

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Lucide React](https://lucide.dev)
- [Docker](https://www.docker.com)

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

## Estrutura do projeto

```
.
├── app/
│   ├── layout.tsx      # Layout raiz (html/body, metadata)
│   ├── page.tsx        # Página principal
│   └── globals.css     # Estilos globais (Tailwind v4)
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
│   └── Footer.tsx
├── postcss.config.mjs  # Configuração do Tailwind v4
├── Dockerfile
└── docker-compose.yml
```

## Scripts disponíveis

| Comando | Descrição |
| --- | --- |
| `yarn dev` | Ambiente de desenvolvimento |
| `yarn build` | Build de produção |
| `yarn start` | Correr a build de produção |
| `docker compose up --build` | Correr com Docker |

## Deploy

A forma recomendada de fazer deploy desta aplicação é na [Vercel](https://vercel.com).

## Autor

Projeto desenvolvido no âmbito do **JúrisAngola**.
# Mind Map Portfolio

Portfólio pessoal com visualização em mind map — projetos organizados por categorias/tags, com expansão por proximidade ao navegar no grafo.

## Stack

- Next.js 15 (App Router)
- React Flow (`@xyflow/react`)
- Prisma 6 + PostgreSQL (Supabase)
- Tailwind CSS 4 + CSS Modules

## Setup

### 1. Supabase

1. Crie um projeto em [supabase.com](https://supabase.com)
2. Em **Settings → Database**, copie as connection strings:
   - **Transaction pooler** (6543) → `DATABASE_URL`
   - **Direct** (5432) → `DIRECT_URL`
3. Copie `.env.example` para `.env` e preencha os valores

### 2. Instalar e migrar

```bash
npm install
npx prisma migrate deploy
npm run db:seed
```

Para desenvolvimento local com `migrate dev`:

```bash
npx prisma migrate dev
npm run db:seed
```

### 3. Rodar

```bash
npm run dev
```

- Landing: http://localhost:3000
- Mind map: http://localhost:3000/portfolio
- Admin: http://localhost:3000/admin (login em `/admin/login`)

## Registrar projetos automaticamente

Repos externos podem registrar projetos via API Key:

```bash
curl -X POST http://localhost:3000/api/projects/register \
  -H "Content-Type: application/json" \
  -H "X-API-Key: $PROJECTS_API_KEY" \
  -d '{
    "title": "Meu Projeto",
    "description": "Descrição do projeto",
    "tags": ["web", "backend"],
    "githubUrl": "https://github.com/otbox/meu-projeto",
    "liveUrl": "https://meu-projeto.vercel.app",
    "imageUrl": "https://example.com/preview.png"
  }'
```

### Exemplo GitHub Action

```yaml
name: Register on Portfolio
on:
  push:
    branches: [main]

jobs:
  register:
    runs-on: ubuntu-latest
    steps:
      - name: Register project
        run: |
          curl -X POST "${{ secrets.PORTFOLIO_URL }}/api/projects/register" \
            -H "Content-Type: application/json" \
            -H "X-API-Key: ${{ secrets.PORTFOLIO_API_KEY }}" \
            -d '{
              "title": "Meu Projeto",
              "description": "Auto-registrado no deploy",
              "tags": ["web"],
              "githubUrl": "https://github.com/${{ github.repository }}"
            }'
```

## Variáveis de ambiente

| Variável | Descrição |
|----------|-----------|
| `DATABASE_URL` | Pooler Supabase (runtime) |
| `DIRECT_URL` | Conexão direta (migrations) |
| `JWT_SECRET` | Secret para sessão admin |
| `PROJECTS_API_KEY` | API Key para registro externo |
| `ADMIN_EMAIL` | Email do admin |
| `ADMIN_PASSWORD` | Senha do admin |

## Scripts

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Dev server |
| `npm run build` | Generate Prisma + build |
| `npm run db:migrate` | Rodar migrations |
| `npm run db:seed` | Seed inicial |
| `npm run db:push` | Push schema sem migration |

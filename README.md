# Michi

Aplicação web de estudo de japonês em forma de trilha (JLPT N5 primeiro).

| Pasta | O que é |
|---|---|
| `packages/contract` | Contrato de dados v1.2.0: schemas JSON, tipos gerados, corretor de referência e testes. Leia `packages/contract/CONTRATO.md`. |
| `apps/api` | (a criar) back-end NestJS |
| `apps/web` | (a criar) front-end React |

```sh
pnpm install
pnpm --filter @michi/contract test       # suíte do contrato
pnpm --filter @michi/contract types      # regenera os tipos depois de mudar um schema
pnpm --filter @michi/contract typecheck
```

## Rodar localmente

```bash
pnpm install
docker compose up -d --build   # Postgres 17 (porta 5434) + API (porta 3100), aplica migrações
pnpm dev:web                    # tela em http://localhost:5173 (proxy /v1 → API)
pnpm -r test                    # contrato + API (precisa do banco no ar)
```

Para desenvolver a API fora do Docker: `pnpm db:up`, depois `pnpm dev:api` (lê o `.env` da raiz).

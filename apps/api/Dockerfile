# Imagem da API. Contexto de build: raiz do monorepo.
FROM node:24-slim AS build
RUN corepack enable
WORKDIR /repo
COPY . .
RUN pnpm install --frozen-lockfile --filter @michi/api... \
 && pnpm --filter @michi/contract build \
 && pnpm --filter @michi/api build \
 && pnpm --filter @michi/api deploy --prod --legacy /out \
 && cp -r apps/api/dist apps/api/drizzle /out/

FROM node:24-slim
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /out .
USER node
EXPOSE 3100
# Aplica as migrações e sobe a API.
CMD ["sh", "-c", "node dist/db/migrate.js && node dist/main.js"]

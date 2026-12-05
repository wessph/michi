# API image. Build context: monorepo root. The content/ folder ships in the image; on start the API applies
# migrations and imports content/ (idempotent: unchanged items are skipped).
FROM node:24-slim AS build
RUN corepack enable
WORKDIR /repo
COPY . .
RUN pnpm install --frozen-lockfile --filter @michi/api... \
 && pnpm --filter @michi/contract build \
 && pnpm --filter @michi/api build \
 && pnpm --filter @michi/api deploy --prod --legacy /out \
 && cp -r apps/api/dist apps/api/drizzle /out/ \
 && cp -r content /out/content

FROM node:24-slim
ENV NODE_ENV=production CONTENT_DIR=/app/content
WORKDIR /app
COPY --from=build /out .
USER node
EXPOSE 3100
CMD ["sh", "-c", "node dist/db/migrate.js && node dist/content/import-cli.js && node dist/main.js"]

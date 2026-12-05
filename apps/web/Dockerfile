# Front end image: builds the PWA and serves it with Caddy, which also proxies /v1 to the API.
# Build context: monorepo root.
FROM node:24-slim AS build
RUN corepack enable
WORKDIR /repo
COPY . .
RUN pnpm install --frozen-lockfile --filter @michi/web... && pnpm --filter @michi/web build

FROM caddy:2-alpine
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY --from=build /repo/apps/web/dist /srv

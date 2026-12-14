FROM node:22-alpine AS builder
WORKDIR /app
# Git hooks are not needed in the image.
ENV HUSKY=0
RUN corepack enable
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# Docker sets HOSTNAME to the container id; the server must listen on all interfaces.
ENV HOSTNAME=0.0.0.0
ENV PORT=3000
# Owned by the non-root user so that Next can write its runtime cache.
COPY --from=builder --chown=node:node /app/.next/standalone ./
# The standalone output does not include static assets.
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
COPY --from=builder --chown=node:node /app/public ./public
# Unprivileged user that ships with the base image.
USER node
EXPOSE ${PORT}
# Probe every 30s, fail after 3 misses of 3s each, ignore misses during the first 10s.
# A static file is requested so that the check does not depend on the external API.
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -q -O /dev/null "http://127.0.0.1:${PORT}/favicon.ico" || exit 1
CMD ["node", "server.js"]

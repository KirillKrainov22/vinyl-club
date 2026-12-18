FROM node:22-bookworm-slim
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends openssl && rm -rf /var/lib/apt/lists/*
ARG NPM_REGISTRY=https://registry.npmjs.org/
COPY package.json package-lock.json ./
RUN test -n "$NPM_REGISTRY" && npm ci --ignore-scripts --registry="$NPM_REGISTRY"
COPY . .
# Генерация типов не подключается к этой фиктивной базе.
RUN DATABASE_URL=postgresql://build:build@localhost:5432/build npm run build
EXPOSE 3001
CMD ["sh", "scripts/start-container.sh"]

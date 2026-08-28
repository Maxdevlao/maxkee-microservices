FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
COPY shared/ ./shared/
COPY services/api-gateway/ ./services/api-gateway/
RUN npm install
RUN npm run build -w @maxkee/types -w @maxkee/utils -w @maxkee/middleware -w api-gateway

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/shared ./shared
COPY --from=builder /app/services/api-gateway/dist ./services/api-gateway/dist
COPY --from=builder /app/services/api-gateway/package.json ./services/api-gateway/
WORKDIR /app/services/api-gateway
EXPOSE 3000
CMD ["node", "dist/index.js"]

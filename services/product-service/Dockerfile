FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
COPY shared/ ./shared/
COPY services/product-service/ ./services/product-service/
RUN npm install
RUN npm run build -w @maxkee/types -w @maxkee/utils -w @maxkee/middleware -w product-service

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/shared ./shared
COPY --from=builder /app/services/product-service/dist ./services/product-service/dist
COPY --from=builder /app/services/product-service/package.json ./services/product-service/
WORKDIR /app/services/product-service
EXPOSE 3003
CMD ["node", "dist/index.js"]

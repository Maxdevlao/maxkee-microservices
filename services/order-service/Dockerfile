FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
COPY shared/ ./shared/
COPY services/order-service/ ./services/order-service/
RUN npm install
RUN npm run build -w @maxkee/types -w @maxkee/utils -w @maxkee/middleware -w order-service

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/shared ./shared
COPY --from=builder /app/services/order-service/dist ./services/order-service/dist
COPY --from=builder /app/services/order-service/package.json ./services/order-service/
WORKDIR /app/services/order-service
EXPOSE 3002
CMD ["node", "dist/index.js"]

FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
COPY shared/ ./shared/
COPY services/notification-service/ ./services/notification-service/
RUN npm install
RUN npm run build -w @maxkee/types -w @maxkee/utils -w @maxkee/middleware -w notification-service

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/shared ./shared
COPY --from=builder /app/services/notification-service/dist ./services/notification-service/dist
COPY --from=builder /app/services/notification-service/package.json ./services/notification-service/
WORKDIR /app/services/notification-service
EXPOSE 3004
CMD ["node", "dist/index.js"]

FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
COPY shared/ ./shared/
COPY services/user-service/ ./services/user-service/
RUN npm install
RUN npm run build -w @maxkee/types -w @maxkee/utils -w @maxkee/middleware -w user-service

FROM node:20-alpine
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/shared ./shared
COPY --from=builder /app/services/user-service/dist ./services/user-service/dist
COPY --from=builder /app/services/user-service/package.json ./services/user-service/
WORKDIR /app/services/user-service
EXPOSE 3001
CMD ["node", "dist/index.js"]

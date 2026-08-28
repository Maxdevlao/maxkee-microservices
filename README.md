# Maxkee Microservices

A TypeScript microservices monorepo with an API gateway, domain services, shared libraries, and Docker Compose for local development.

## Architecture

```
┌─────────────┐
│ API Gateway │ :3000
└──────┬──────┘
       │
   ┌───┴───┬───────────┬──────────────┐
   ▼       ▼           ▼              ▼
 Users   Orders    Products    Notifications
 :3001   :3002      :3003          :3004
   │       │           │
   ▼       ▼           ▼
 Postgres Postgres   Postgres      Redis
```

## Project Structure

```
.
├── services/
│   ├── api-gateway/          # Routes & proxies requests to services
│   ├── user-service/         # User management & authentication
│   ├── order-service/        # Order processing
│   ├── product-service/      # Product catalog
│   └── notification-service/ # Async notifications via Redis
├── shared/
│   ├── types/                # Shared TypeScript interfaces
│   ├── utils/                # Common utilities (logger, errors)
│   └── middleware/           # Shared Express middleware
├── docker-compose.yml
├── package.json
└── .env.example
```

## Services

| Service              | Port | Description                    |
|----------------------|------|--------------------------------|
| api-gateway          | 3000 | Single entry point for clients |
| user-service         | 3001 | Users & auth                   |
| order-service        | 3002 | Order management               |
| product-service      | 3003 | Product catalog                |
| notification-service | 3004 | Event-driven notifications     |

## Getting Started

### Prerequisites

- Node.js 20+
- Docker & Docker Compose (optional, for containerized setup)

### Local Development

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start all services in dev mode
npm run dev
```

### Docker

```bash
# Build and start all services + databases
npm run docker:up

# Stop all containers
npm run docker:down
```

## API Endpoints

All requests go through the gateway at `http://localhost:3000`.

| Method | Path                    | Service      |
|--------|-------------------------|--------------|
| GET    | /health                 | gateway      |
| GET    | /api/users              | user-service |
| POST   | /api/users              | user-service |
| GET    | /api/users/:id          | user-service |
| GET    | /api/products           | product-service |
| POST   | /api/products           | product-service |
| GET    | /api/orders             | order-service |
| POST   | /api/orders             | order-service |
| GET    | /api/notifications      | notification-service |

## Adding a New Service

1. Create `services/<name>/` following the existing service layout
2. Add the service to `docker-compose.yml`
3. Register routes in `services/api-gateway/src/routes/`
4. Add the workspace to root `package.json` scripts

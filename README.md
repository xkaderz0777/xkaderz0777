# 🚀 Monorepo Skeleton

A production-ready monorepo with Node.js backend, React frontend, shared packages, and workers service.

## 🏗️ Architecture

```
monorepo-skeleton/
├── apps/
│   ├── api/           # Node.js Express API server
│   ├── web/           # React frontend application
│   └── workers/       # Background job workers
├── packages/
│   └── shared/        # Shared types and utilities
├── infra/             # Infrastructure as Code
│   └── postgres/      # Database initialization scripts
└── .github/           # GitHub templates and workflows
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- pnpm 8+
- Docker and Docker Compose

### 1. Clone and Install

```bash
git clone <repository-url>
cd monorepo-skeleton
pnpm install
```

### 2. Start Infrastructure

```bash
# Start all services (PostgreSQL, Redis, MinIO)
pnpm docker:up

# Check service health
pnpm docker:logs
```

### 3. Start Development

```bash
# Start all applications
pnpm dev

# Or start individual services:
pnpm --filter @apps/api dev      # Backend API (port 3001)
pnpm --filter @apps/web dev      # Frontend (port 3000)
pnpm --filter @apps/workers dev  # Background workers
```

### 4. Access Services

- **Frontend**: http://localhost:3000
- **API**: http://localhost:3001
- **API Health**: http://localhost:3001/health
- **API Status**: http://localhost:3001/api/v1/status
- **MinIO Console**: http://localhost:9001 (minioadmin/minioadmin)

## 🔧 Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Required variables:
- `POSTGRES_URL` - PostgreSQL connection string
- `REDIS_URL` - Redis connection string
- `S3_ENDPOINT` - MinIO/S3 endpoint
- `S3_KEY` - S3 access key
- `S3_SECRET` - S3 secret key
- `JWT_SECRET` - JWT signing secret
- `NODE_ENV` - Environment (development/production)

## 📦 Available Scripts

```bash
# Development
pnpm dev                 # Start all services in development mode
pnpm build              # Build all packages
pnpm clean              # Clean all build artifacts

# Code Quality
pnpm lint               # Run ESLint across all packages
pnpm lint:fix           # Fix ESLint issues
pnpm typecheck          # Run TypeScript type checking
pnpm test               # Run tests (when implemented)

# Infrastructure
pnpm docker:up          # Start Docker services
pnpm docker:down        # Stop Docker services
pnpm docker:logs        # View service logs
```

## 🧪 Testing

Tests are configured with Jest across all packages. While the infrastructure is ready, no tests are implemented yet:

```bash
pnpm test               # Run all tests
pnpm --filter @apps/api test  # Run API tests only
```

## 🏗️ Building for Production

```bash
# Build all packages
pnpm build

# Start production services
docker-compose -f docker-compose.prod.yml up -d
```

## 📚 Documentation

- [CONTRIBUTING.md](CONTRIBUTING.md) - Development guidelines and coding standards
- [CODEOWNERS](CODEOWNERS) - Code review assignments

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Make your changes and ensure they pass: `pnpm lint && pnpm typecheck`
4. Commit your changes: `git commit -m 'Add amazing feature'`
5. Push to the branch: `git push origin feature/amazing-feature`
6. Open a Pull Request

## 📋 Status

✅ **Complete**
- Monorepo structure with pnpm workspaces
- Node.js Express API server
- React frontend with Vite
- Background workers with Bull/Redis
- PostgreSQL, Redis, and MinIO infrastructure
- ESLint and Prettier configuration
- TypeScript across all packages
- Docker Compose for local development

🔄 **Next Steps** (based on requirements)
- Add comprehensive test suites
- Implement authentication and authorization
- Add API documentation (OpenAPI/Swagger)
- Set up monitoring and logging
- Configure production deployment

## 📞 Support

For questions and support, please open an issue in the repository.

## 📄 License

This project is licensed under the MIT License.

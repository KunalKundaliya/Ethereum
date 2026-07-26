# RepoTeams Platform

RepoTeams Platform is a production-grade, recruiter-focused full-stack application that demonstrates modern engineering practices across frontend, backend, blockchain, and DevOps.

## Highlights
- Next.js 15 App Router frontend with TypeScript and Tailwind CSS
- NestJS API with authentication, wallet, and health modules
- Solidity smart contract foundation for ERC-20 token deployment
- Docker Compose, GitHub Actions CI, and deployment-friendly configuration
- Clean architecture, modular services, and security-conscious defaults

## Architecture Overview
- Frontend: apps/web
- Backend: apps/api
- Smart Contracts: packages/contracts
- Infrastructure: docker-compose.yml, .github/workflows/ci.yml

## Quick Start
1. Install dependencies: npm install
2. Start services: docker compose up -d
3. Run the frontend and API: npm run dev

## API Endpoints
- GET /health
- POST /auth/login
- GET /wallet/:address

## Deployment Notes
- Use Vercel for the frontend and Railway/Fly.io/AWS for the backend.
- Configure environment variables from .env.example.

## Testing Strategy
- Unit tests for API services
- Integration tests for API controllers
- Contract tests via Hardhat

## Security Checklist
- Helmet middleware
- Input validation with DTOs
- JWT-based auth scaffolding
- Environment-based secrets
- CORS hardening

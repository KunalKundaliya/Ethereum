# Architecture Diagram

```mermaid
flowchart LR
  User --> Web[Next.js Frontend]
  Web --> API[NestJS API]
  API --> DB[(PostgreSQL)]
  API --> Redis[(Redis)]
  API --> Chain[Ethereum / Smart Contracts]
  Web --> Storage[IPFS Ready]
```

## Design Principles
- Clean Architecture
- Feature-based modules
- Repository/service/controller separation
- Dependency injection and modular providers
- Secure defaults and performance-oriented rendering

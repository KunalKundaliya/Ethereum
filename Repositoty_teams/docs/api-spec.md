# API Specification

## Authentication
- POST /auth/login
  - Body: { email, password }
  - Returns: accessToken and user summary

## Health
- GET /health
  - Returns service status

## Wallet
- GET /wallet/:address
  - Returns wallet metadata and activity summary

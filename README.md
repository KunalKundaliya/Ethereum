# Ethscope

**Ethereum Intelligence & Investigation Workspace**

Ethscope is a read-only Ethereum web application built with the Next.js App Router, TypeScript, and Tailwind CSS. Its live network features call an Ethereum JSON-RPC endpoint from the server. Provider credentials are kept out of browser code.

> **Project status:** This repository contains a working portfolio foundation, not the complete multi-service platform described in the original product vision. Live network overview, block and transaction lookup, wallet state, contract bytecode retrieval, CSV snapshot export, and health/API documentation work when an RPC endpoint is configured. Other module routes explain which integrations are still missing. No sample blockchain data, AI answers, or machine-learning scores are presented as real results.

## Features

| Workspace | Status |
| --- | --- |
| Overview dashboard | Live chain ID, block height, gas-price quote, latest-block summary, and periodic refresh |
| Blockchain explorer | Look up a block number or transaction hash |
| Wallet analytics | Current ETH balance, account nonce, and whether code is deployed |
| Contract analyzer | Retrieve deployed bytecode and its size; this is not a security audit |
| Reports | Download a fresh network snapshot as CSV |
| Developer portal | Read-only API reference and RPC configuration guidance |
| Health | Report application health and whether an RPC URL is configured |
| AI research, agents, fraud detection, ML lab, knowledge base, notifications, settings, administration | Navigation/workspace foundations only; the required integrations and workflows are not implemented |

### Technology in this version

- Next.js App Router, React, TypeScript, Tailwind CSS
- Ethereum JSON-RPC over server-side `fetch`
- Node.js built-in test runner
- Dockerfile, Docker Compose web service, Kubernetes web Deployment/Service, and GitHub Actions CI configuration

### Not included yet

There are no Spring Boot or FastAPI services, database schema/migrations, PostgreSQL/Prisma/pgvector persistence, Redis cache, Kafka pipeline, WebSocket subscriptions, RAG/LLM service, trained ML models, user authentication, RBAC, persistent API keys, or audit/event storage. The UI labels these integrations as unavailable instead of simulating them.

## Requirements

- Node.js 24 or later
- npm
- An Ethereum JSON-RPC endpoint for live blockchain features
- Docker Engine + Compose only if using the container setup

## Quick start

From the project directory:

```powershell
npm ci
Copy-Item .env.example .env.local
notepad .env.local
```

In `.env.local`, set `ETHEREUM_RPC_URL` to your provider's HTTPS endpoint:

```env
ETHEREUM_RPC_URL=https://eth-mainnet.g.alchemy.com/v2/YOUR_API_KEY
```

Save the file, then start the app:

```powershell
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Restart the dev server after changing `.env.local`.

The app also starts without an RPC URL. In that case, network-backed views show a clear configuration error; they do not fall back to fabricated data.

## Getting an Ethereum RPC URL

Choose a provider, create an Ethereum Mainnet app, and copy its **HTTPS** RPC endpoint:

- [Alchemy Dashboard](https://dashboard.alchemy.com/) — create an app for Ethereum Mainnet and copy its HTTPS URL.
- [Infura Console](https://console.infura.io/) — create an API key/project and use its Ethereum Mainnet HTTPS endpoint.
- [QuickNode Dashboard](https://dashboard.quicknode.com/) — create an Ethereum endpoint and copy the HTTPS URL.

The URL normally contains a provider API key. Keep it in `.env.local`, which is ignored by Git. **Do not** put it in a `NEXT_PUBLIC_*` variable, source file, screenshot, or commit. Do not send the key in chat.

Remote RPC endpoints must use HTTPS. HTTP is accepted only for loopback development endpoints such as `http://127.0.0.1:8545`.

### Check the configuration

```powershell
Invoke-RestMethod http://localhost:3000/api/health
```

Example response:

```json
{
  "status": "ok",
  "service": "ethscope-web",
  "ethereumRpcConfigured": true,
  "checkedAt": "..."
}
```

This endpoint confirms that the app has a configured URL; it **does not** make an RPC request or confirm that the provider is reachable. The dashboard performs the live RPC checks.

## API reference

All blockchain routes are read-only and use the server-side `ETHEREUM_RPC_URL`. Requests with malformed input return a non-2xx status and a JSON `error` field.

| Method and path | Behavior |
| --- | --- |
| `GET /api/health` | Application health and RPC-configuration flag; no upstream connectivity check |
| `GET /api/ethereum?mode=overview` | Chain ID, current block height, gas-price quote, latest block information |
| `GET /api/ethereum?mode=search&q=123` | Block lookup by decimal or hexadecimal block number |
| `GET /api/ethereum?mode=search&q=0x…` | Transaction lookup by 32-byte transaction hash |
| `GET /api/ethereum?mode=wallet&address=0x…` | Current balance in wei/ETH, transaction count (nonce), and contract-code presence |
| `GET /api/ethereum?mode=contract&address=0x…` | Deployed bytecode, byte length, and a limitation notice; not a vulnerability scan |

Try the endpoints locally:

```powershell
Invoke-RestMethod "http://localhost:3000/api/ethereum?mode=overview"
Invoke-RestMethod "http://localhost:3000/api/ethereum?mode=search&q=1"
Invoke-RestMethod "http://localhost:3000/api/ethereum?mode=wallet&address=0x0000000000000000000000000000000000000000"
```

### JSON-RPC methods used

The server calls only fixed read methods:

| App workflow | Ethereum JSON-RPC methods |
| --- | --- |
| Overview | `eth_chainId`, `eth_blockNumber`, `eth_gasPrice`, `eth_getBlockByNumber` |
| Block lookup | `eth_getBlockByNumber` |
| Transaction lookup | `eth_getTransactionByHash` |
| Wallet snapshot | `eth_getBalance`, `eth_getTransactionCount`, `eth_getCode` |
| Contract bytecode | `eth_getCode` |

The app does not expose a generic method proxy. It does not call signing, wallet, or transaction-submission methods.

### Common API errors

- `400` — unsupported mode or invalid address/search input
- `404` — block or transaction not found
- `422` — the RPC provider returned a JSON-RPC error
- `502` — provider/network error or invalid upstream response
- `503` — `ETHEREUM_RPC_URL` is not configured
- `504` — provider request timed out

## Project layout

```text
src/
  app/
    api/ethereum/       Read-only Ethereum JSON-RPC routes
    api/health/         Application configuration health endpoint
    [module]/           Honest status pages for unimplemented integrations
    contracts/          Contract bytecode lookup
    developers/         API and provider setup guide
    explorer/           Block/transaction lookup
    reports/            Live CSV export
    wallet/             Wallet-state lookup
  components/           App shell, dashboard, and lookup form
  lib/                  RPC client, Ethereum input helpers, module metadata
tests/                  Focused input/formatting unit tests
deploy/k8s/             Kubernetes Deployment and Service
.github/workflows/      CI workflow
```

## Architecture

```mermaid
flowchart LR
  Browser["Next.js UI"] --> Routes["Next.js API route handlers"]
  Routes --> Validation["Input validation"]
  Validation --> ReadMethods["Fixed read-only RPC methods"]
  ReadMethods --> Provider["Configured Ethereum JSON-RPC provider"]
  Browser --> Health["/api/health"]
  Future["Future: database, indexing, AI/ML, auth, events"] -. "not connected" .-> Routes
```

The browser never receives the configured RPC URL from server responses. There is no database in this version, so block data is queried live and not indexed or retained.

## Scripts and checks

```powershell
npm run dev       # Start the development server
npm run lint      # Run ESLint
npm run typecheck # Run TypeScript without emitting files
npm test          # Run focused Ethereum input/formatting tests
npm run build     # Create a production build
npm start         # Start the production build
```

The current tests cover Ethereum address validation, block/transaction input parsing, and precision-safe ETH balance formatting. The JSON-RPC routes were smoke-tested against a local test fixture; configure a real provider to verify live network connectivity.

## Docker Compose

The Compose file runs the **web app only**. It does not start PostgreSQL, Redis, Kafka, or AI/ML services because this version does not use them.

With Docker Engine installed and `.env.local` configured:

```powershell
docker compose --env-file .env.local up --build
```

Then open [http://localhost:3000](http://localhost:3000). The container exposes a health check at `/api/health`.

## Kubernetes

`deploy/k8s/deployment.yaml` contains a web Deployment and ClusterIP Service. Before applying:

1. Build and publish the image, then replace `ghcr.io/your-org/ethscope:latest`.
2. Create a namespace Secret named `ethscope-secrets` with key `ethereum-rpc-url`, or leave the optional secret unset.
3. Configure ingress, TLS, image pinning, and cluster-specific resource/security policies.

The included liveness and readiness probes check the web process only. They do not prove that the configured Ethereum provider is healthy.

## CI

`.github/workflows/ci.yml` runs `npm ci`, unit tests, ESLint, TypeScript type checking, and the production build for pushes to `main` and pull requests.

## Security and production limitations

- Keep provider credentials in server-side environment variables. `.env.local` is ignored by Git.
- Use HTTPS for remote RPC providers; only loopback development URLs may use HTTP.
- Ethereum JSON-RPC does not provide complete wallet transaction history or verified contract source. Those features need a transaction indexer/explorer API and source-verification integration.
- Wallet nonce and contract bytecode are raw chain facts; they are not fraud findings, risk scores, or an audit result.
- There is currently no authentication, authorization, durable rate limiting, API-key management, audit log, persistent storage, or tenant isolation. Do not expose this app as a public multi-tenant API without implementing those controls.
- The AI, ML, agent, notification, admin, and knowledge-base workspaces are not operational integrations in this version.

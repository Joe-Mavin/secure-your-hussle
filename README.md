# Safe Accross

Safe Accross is a privacy-first Android MVP built with React Native and a Node.js API. It focuses on aliases, temporary location sharing, end-to-end encrypted chat payloads, trusted-contact SOS flows, M-Pesa payments, and privacy-controlled premium live sessions.

The implementation is intentionally modular: UI screens present state, services hold business rules, repositories abstract data access, and APIs only perform requests.

## Architecture

```mermaid
flowchart LR
  Mobile[React Native Android App] -->|JWT + HTTPS| Api[Node.js Express API]
  Mobile -->|WebSocket encrypted payloads| Realtime[Realtime Gateway]
  Api --> Db[(PostgreSQL)]
  Api --> Cache[(Redis optional)]
  Api --> Mpesa[Safaricom Daraja M-Pesa]
  Api --> Logs[Security Audit Logs]
  Realtime --> Db
  Realtime --> Stream[Streaming Provider Adapter]
```

## Workspace

```text
apps/
  mobile/   React Native Android app
  api/      Express API, WebSocket gateway, M-Pesa integration
packages/
  shared/   Shared API response and domain types
docs/       Architecture, database, API, security, deployment, testing
db/         PostgreSQL schema and retention policies
```

## Quick Start

```bash
npm install
npm run typecheck
npm run lint
npm test
npm run test:coverage --workspaces --if-present
```

Mobile:

```bash
cd apps/mobile
npm run android
```

API:

```bash
cd apps/api
cp .env.example .env
npm run dev
```

## Security Posture

- Alias-only accounts with no real names required.
- Passwords are hashed with Argon2 on the API.
- Access tokens are short-lived JWTs; refresh tokens are stored hashed.
- Sensitive local values are stored through encrypted secure storage.
- Location routes use scoped expiring tokens instead of permanent location records.
- Chat message bodies are encrypted on-device before they reach the API.
- M-Pesa credentials live only on the backend environment.
- Payment callbacks are correlated to pending checkout records before state changes.
- Expired messages, route tokens, payment attempts, live sessions, and SOS data have database retention policies.

## Documentation

- [Architecture](docs/architecture.md)
- [API Contracts](docs/api-contracts.md)
- [OpenAPI Spec](docs/openapi.yaml)
- [Database Schema](docs/database-schema.md)
- [Environment Guide](docs/environment.md)
- [Security Model](docs/security.md)
- [Testing Strategy](docs/testing.md)
- [Deployment Guide](docs/deployment.md)
- [MVP Roadmap](docs/roadmap.md)

## Current Scope

This repository is a production-shaped MVP scaffold. The app has navigable screens and module boundaries; the API has secure route contracts, validation, DI, M-Pesa adapter boundaries, and retention jobs. Real production launch still requires Daraja production credentials, HTTPS callback registration, streaming provider credentials, Android release signing, external security review, and compliance review.

# Architecture

## System Diagram

```mermaid
flowchart TD
  subgraph Device[Android Device]
    RN[React Native UI]
    Stores[Zustand Local State]
    Query[TanStack Query Cache]
    SecureStore[Encrypted Secure Storage]
    E2EE[On-device E2EE Service]
  end

  subgraph API[Node.js API]
    Express[Express Routes]
    Validation[Zod Validation]
    Services[Domain Services]
    Repos[Repository Interfaces]
    Jobs[Retention Workers]
    WS[WebSocket Gateway]
  end

  RN --> Stores
  RN --> Query
  Stores --> SecureStore
  RN --> E2EE
  Query -->|HTTPS JWT| Express
  RN -->|Encrypted payloads| WS
  Express --> Validation
  Validation --> Services
  Services --> Repos
  Repos --> Postgres[(PostgreSQL)]
  Jobs --> Postgres
  Services --> Daraja[Daraja M-Pesa API]
  WS --> Services
```

## State Flow

```mermaid
sequenceDiagram
  participant Screen
  participant Hook
  participant Store
  participant Query
  participant Repository
  participant API

  Screen->>Hook: user action
  Hook->>Store: update local UI/session state
  Hook->>Query: mutate or fetch remote state
  Query->>Repository: call domain repository
  Repository->>API: typed request
  API-->>Repository: ApiResponse<T>
  Repository-->>Query: domain model
  Query-->>Hook: cached result
  Hook-->>Screen: presentation props
```

Rules:

- Screens render data and call hooks only.
- Hooks coordinate UI state and server-state mutations.
- Zustand stores hold local/session state and never call network APIs directly.
- Repositories call API clients and convert transport models to domain models.
- Services enforce business rules and depend on interfaces.

## Dependency Map

```mermaid
flowchart LR
  Screens --> Hooks
  Components --> Hooks
  Hooks --> Services
  Hooks --> Stores
  Services --> Repositories
  Repositories --> ApiClients
  ApiClients --> HttpClient
  Services --> SecurityInterfaces
  SecurityInterfaces --> SecureStorage
  SecurityInterfaces --> CryptoProvider
```

## Backend Dependency Map

```mermaid
flowchart LR
  Routes --> Controllers
  Controllers --> Services
  Services --> RepositoryInterfaces
  Services --> ProviderInterfaces
  RepositoryInterfaces --> PostgresRepositories
  ProviderInterfaces --> MpesaClient
  ProviderInterfaces --> JwtService
  ProviderInterfaces --> EncryptionService
```

## Privacy Boundaries

- Frontend never receives M-Pesa API keys.
- API never sees decrypted chat content.
- Location payloads are encrypted and scoped to expiring route tokens.
- Audit logs store hashes and event metadata, not raw personal data.
- Evidence for verification is encrypted and retention-limited.


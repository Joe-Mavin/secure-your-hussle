# Testing Strategy

Target: 80% coverage minimum.

## Layers

- Unit tests: services, validation, token generation, crypto wrappers.
- Integration tests: API route behavior with test containers or isolated test database.
- API tests: success and structured error contracts.
- Component tests: React Native screens and reusable components.
- E2E tests: Detox Android flows for auth, SOS, payment initiation, and chat.

## Commands

```bash
npm run test
npm run test:coverage --workspaces --if-present
npm run typecheck
npm run lint
```

## Coverage Gates

Each app has Jest coverage thresholds set to 80% for branches, functions, lines, and statements.

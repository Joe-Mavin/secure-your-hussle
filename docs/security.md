# Security Model

## Security Flow

```mermaid
sequenceDiagram
  participant User
  participant Mobile
  participant API
  participant DB
  participant Daraja

  User->>Mobile: alias + password
  Mobile->>API: HTTPS register/login
  API->>DB: argon2 password hash + alias
  API-->>Mobile: short JWT + refresh token
  Mobile->>Mobile: secure storage
  User->>Mobile: chat message
  Mobile->>Mobile: encrypt message
  Mobile->>API: encrypted envelope
  API->>DB: ciphertext only
  User->>Mobile: pay premium session
  Mobile->>API: payment intent
  API->>Daraja: STK push with backend credentials
  Daraja-->>API: callback
  API->>DB: validated payment status
```

## Controls

- Helmet security headers.
- Rate limiting on auth, payment, route token, and SOS endpoints.
- Zod request validation.
- Input sanitization.
- Centralized API error envelopes.
- JWT session expiration and refresh-token rotation.
- Argon2 password hashing.
- Encrypted records for sensitive fields.
- Security audit event logging.
- Payment callback correlation before payment state changes.
- No plaintext passwords or frontend API keys.

## Notes

End-to-end encryption is applied to chat message content and route payloads. The API still sees routing metadata such as room IDs, sender IDs, and timestamps, so this is an MVP privacy model rather than anonymity against all network-level adversaries.


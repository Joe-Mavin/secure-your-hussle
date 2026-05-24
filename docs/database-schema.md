# Database Schema

PostgreSQL is used for the MVP because it supports relational integrity, JSONB metadata, partial indexes, encrypted byte fields, and predictable retention jobs.

The executable schema is in [schema.sql](../db/schema.sql). Retention cleanup policies are in [retention.sql](../db/retention.sql).

## Essential Tables

- `users`: alias identity, password hash, reputation, verification level.
- `profiles`: avatar and encrypted optional profile details.
- `refresh_sessions`: hashed refresh token records with expiry and revocation.
- `trusted_contacts`: encrypted trusted contact channels.
- `location_routes`: encrypted route payloads and owner.
- `location_tokens`: hashed access tokens with expiration and revocation.
- `chat_rooms`, `chat_participants`, `messages`: encrypted message envelopes only.
- `payments`: M-Pesa checkout state and encrypted provider payload.
- `live_sessions`: premium one-on-one session metadata and privacy mode.
- `sos_events`: temporary encrypted SOS location snapshots.
- `verification_claims`: encrypted verification evidence with retention.
- `audit_events`: security events with hashed IP/device metadata.

## Retention Policy

Expired rows are removed by a scheduled worker:

- Expired messages: delete after `expires_at`.
- Route tokens: delete after expiry or revocation grace.
- SOS events: delete after resolution and retention window.
- Payment callbacks: keep minimal reconciliation metadata; encrypted raw payload expires.
- Verification evidence: delete after decision or retention deadline.


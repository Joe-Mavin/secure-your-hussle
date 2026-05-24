# Deployment Guide

## API

1. Provision PostgreSQL.
2. Configure API environment variables.
3. Run `db/schema.sql` and schedule `db/retention.sql`.
4. Register HTTPS M-Pesa callback URL in Daraja.
5. Deploy API behind TLS.
6. Configure rate limiting and request logs.

## Mobile Android

1. Configure `EXPO_PUBLIC_API_BASE_URL` and `EXPO_PUBLIC_WS_BASE_URL`.
2. Build Android release with EAS or React Native Gradle pipeline.
3. Sign the Android artifact with release keys.
4. Validate secure storage and network security config on physical devices.

## Production Readiness

- External penetration test.
- Data protection impact assessment.
- Incident response runbook.
- Key rotation plan.
- Payment reconciliation job and manual review dashboard.


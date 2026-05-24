# Environment Guide

Copy `.env.example` files before running apps.

## API

Required:

- `DATABASE_URL`
- `JWT_ACCESS_SECRET`
- `JWT_REFRESH_SECRET`
- `FIELD_ENCRYPTION_KEY`
- `MPESA_CONSUMER_KEY`
- `MPESA_CONSUMER_SECRET`
- `MPESA_SHORT_CODE`
- `MPESA_PASSKEY`
- `MPESA_CALLBACK_URL`

Do not put M-Pesa credentials, database credentials, JWT secrets, or encryption keys in the mobile app.

## Mobile

Required:

- `EXPO_PUBLIC_API_BASE_URL`
- `EXPO_PUBLIC_WS_BASE_URL`

Only public, non-secret configuration belongs in mobile `.env` files.


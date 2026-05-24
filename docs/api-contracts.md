# API Contracts

All responses use the shared envelope:

```json
{
  "success": false,
  "error": {
    "code": "PAYMENT_FAILED",
    "message": "Unable to process request"
  }
}
```

## Auth

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/v1/auth/register` | Create alias-only account |
| POST | `/api/v1/auth/login` | Authenticate and receive tokens |
| POST | `/api/v1/auth/refresh` | Rotate refresh token |
| POST | `/api/v1/auth/logout` | Revoke current session |
| GET | `/api/v1/auth/session` | Get current session summary |

## Profile

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/v1/profile/me` | Current anonymous profile |
| PUT | `/api/v1/profile/me` | Update alias bio/avatar/preferences |
| POST | `/api/v1/profile/avatar-intent` | Request no-face avatar upload URL |
| POST | `/api/v1/profile/verification` | Submit encrypted verification claim |

## Discovery

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/v1/discovery/users` | Browse verified/reputable aliases |
| GET | `/api/v1/discovery/users/:id` | View public-safe profile |

## Messaging

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/v1/messages/rooms` | Create encrypted chat room |
| GET | `/api/v1/messages/rooms` | List rooms |
| GET | `/api/v1/messages/rooms/:roomId/messages` | Paginated encrypted message envelopes |
| POST | `/api/v1/messages/rooms/:roomId/messages` | Store encrypted ephemeral message |
| DELETE | `/api/v1/messages/rooms/:roomId/messages/:messageId` | Delete own message envelope |

WebSocket channel: `/realtime/chat?token=<jwt>`.

## Secure Navigation

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/v1/navigation/routes` | Create encrypted route share |
| POST | `/api/v1/navigation/routes/:routeId/tokens` | Generate expiring access token |
| GET | `/api/v1/navigation/tokens/:token` | Resolve token if valid |
| DELETE | `/api/v1/navigation/tokens/:token` | Revoke token |

## Payments

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/v1/payments/mpesa/stk` | Initiate backend-only STK push |
| POST | `/api/v1/payments/mpesa/callback` | Daraja callback receiver |
| GET | `/api/v1/payments/:paymentId` | Payment status |

## Streaming

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/v1/streaming/sessions` | Create premium one-on-one session |
| POST | `/api/v1/streaming/sessions/:id/join` | Issue privacy-scoped join token |
| POST | `/api/v1/streaming/sessions/:id/end` | End session and purge temporary tokens |

## Safety

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/v1/safety/sos` | Trigger SOS |
| POST | `/api/v1/safety/sos/:id/resolve` | Resolve SOS |
| GET | `/api/v1/safety/trusted-contacts` | List trusted contacts |
| POST | `/api/v1/safety/trusted-contacts` | Add encrypted trusted contact |

## Settings

| Method | Path | Purpose |
| --- | --- | --- |
| GET | `/api/v1/settings/privacy` | Privacy controls |
| PUT | `/api/v1/settings/privacy` | Update privacy controls |
| DELETE | `/api/v1/settings/account` | Start account deletion |


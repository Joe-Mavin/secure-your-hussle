import 'dotenv/config';

import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().min(1).default('postgres://postgres:postgres@localhost:5432/safe_accross'),
  JWT_ACCESS_SECRET: z.string().min(16).default('development-access-secret'),
  JWT_REFRESH_SECRET: z.string().min(16).default('development-refresh-secret'),
  JWT_ACCESS_TTL_SECONDS: z.coerce.number().int().positive().default(900),
  JWT_REFRESH_TTL_SECONDS: z.coerce.number().int().positive().default(2_592_000),
  FIELD_ENCRYPTION_KEY: z.string().min(16).default('development-field-encryption-key-32'),
  MPESA_ENV: z.enum(['sandbox', 'production']).default('sandbox'),
  MPESA_CONSUMER_KEY: z.string().default(''),
  MPESA_CONSUMER_SECRET: z.string().default(''),
  MPESA_SHORT_CODE: z.string().default('174379'),
  MPESA_PASSKEY: z.string().default(''),
  MPESA_CALLBACK_URL: z.string().url().default('https://example.com/api/v1/payments/mpesa/callback'),
  ALLOWED_ORIGINS: z.string().default('http://localhost:8081'),
  LOG_LEVEL: z.string().default('info'),
});

const parsed = envSchema.parse(process.env);

export const env = {
  nodeEnv: parsed.NODE_ENV,
  port: parsed.PORT,
  databaseUrl: parsed.DATABASE_URL,
  allowedOrigins: parsed.ALLOWED_ORIGINS.split(',').map((origin) => origin.trim()),
  logLevel: parsed.LOG_LEVEL,
  fieldEncryptionKey: parsed.FIELD_ENCRYPTION_KEY,
  jwt: {
    accessSecret: parsed.JWT_ACCESS_SECRET,
    refreshSecret: parsed.JWT_REFRESH_SECRET,
    accessTtlSeconds: parsed.JWT_ACCESS_TTL_SECONDS,
    refreshTtlSeconds: parsed.JWT_REFRESH_TTL_SECONDS,
  },
  mpesa: {
    environment: parsed.MPESA_ENV,
    consumerKey: parsed.MPESA_CONSUMER_KEY,
    consumerSecret: parsed.MPESA_CONSUMER_SECRET,
    shortCode: parsed.MPESA_SHORT_CODE,
    passkey: parsed.MPESA_PASSKEY,
    callbackUrl: parsed.MPESA_CALLBACK_URL,
  },
} as const;


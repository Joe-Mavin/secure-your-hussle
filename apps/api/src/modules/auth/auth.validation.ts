import { z } from 'zod';

const aliasSchema = z
  .string()
  .trim()
  .min(3)
  .max(24)
  .regex(/^[a-zA-Z0-9_]+$/);

const passwordSchema = z.string().min(12).max(200);

export const registerSchema = z.object({
  alias: aliasSchema,
  password: passwordSchema,
  acceptedPrivacyPolicy: z.literal(true),
});

export const loginSchema = z.object({
  alias: aliasSchema,
  password: passwordSchema,
});


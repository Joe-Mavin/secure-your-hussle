import { z } from 'zod';

export const aliasSchema = z
  .string()
  .trim()
  .min(3, 'Alias must be at least 3 characters')
  .max(24, 'Alias must be 24 characters or less')
  .regex(/^[a-zA-Z0-9_]+$/, 'Use letters, numbers, and underscores only');

export const passwordSchema = z.string().min(12, 'Use at least 12 characters');

export const loginSchema = z.object({
  alias: aliasSchema,
  password: passwordSchema,
});

export const registerSchema = loginSchema.extend({
  acceptedPrivacyPolicy: z.literal(true),
});


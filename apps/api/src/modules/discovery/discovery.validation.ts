import { z } from 'zod';

export const discoveryQuerySchema = z.object({
  verifiedOnly: z.coerce.boolean().default(true),
  minReputation: z.coerce.number().int().min(0).max(100).default(0),
});


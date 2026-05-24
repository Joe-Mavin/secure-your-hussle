import { z } from 'zod';

export const discoveryFiltersSchema = z.object({
  verifiedOnly: z.boolean(),
  minReputation: z.number().int().min(0).max(100),
});


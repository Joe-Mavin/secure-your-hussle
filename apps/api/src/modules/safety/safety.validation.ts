import { z } from 'zod';

export const triggerSosSchema = z.object({
  message: z.string().max(280),
  includeLocation: z.boolean(),
});


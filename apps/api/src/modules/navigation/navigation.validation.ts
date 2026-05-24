import { z } from 'zod';

export const createRouteSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  precisionMeters: z.number().int().min(50).max(2000),
  expiresInMinutes: z.number().int().min(5).max(60),
  routeCiphertext: z.string().min(20),
  nonce: z.string().min(10),
});


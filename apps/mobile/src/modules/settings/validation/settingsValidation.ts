import { z } from 'zod';

export const privacySettingsSchema = z.object({
  darkMode: z.boolean(),
  hideDiscoveryDistance: z.boolean(),
  allowScreenshots: z.boolean(),
  defaultMessageTtlMinutes: z.number().int().min(5).max(1440),
});


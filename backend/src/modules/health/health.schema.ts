import { z } from 'zod';

export const healthCheckSchema = {
  query: z.object({
    verbose: z
      .string()
      .optional()
      .transform((val) => val === 'true'),
  }),
};

export type HealthCheckQueryInput = z.infer<typeof healthCheckSchema.query>;

import { z } from 'zod';

import { requiredString } from '@repo/validation';

export const loginSchema = z.object({
  server: requiredString(),

  username: requiredString(),

  password: requiredString(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

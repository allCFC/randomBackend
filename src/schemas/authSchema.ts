import { z } from 'zod';

export const registerSchema = z.object({
  email: z.email('Not valid email'),
  password: z.string().min(8, { message: 'Password has to have at least 8 characters' }),
  name: z.string().min(2, { message: 'Name has to be at least 2 character long' }).max(50),
});

// Tip, ki ga lahko uporabiš v controllerju
export type RegisterInput = z.infer<typeof registerSchema>;
import { z } from 'zod';

const nameSchema = z
  .string()
  .trim()
  .min(2, 'Must be at least 2 characters long.')
  .max(50, 'Must be 50 characters or less.');

export const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters long.'),
});

export const signupSchema = z.object({
  firstName: nameSchema,
  lastName: nameSchema,
  email: z.string().trim().email('Enter a valid email address.'),
  password: z.string().min(8, 'Password must be at least 8 characters long.'),
});

export const mapZodErrors = (error) => {
  const fieldErrors = error.flatten().fieldErrors;
  return Object.fromEntries(
    Object.entries(fieldErrors).map(([field, messages]) => [field, messages?.[0] || ''])
  );
};
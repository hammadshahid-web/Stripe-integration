import { z } from "zod";

const serverEnvSchema = z.object({
  CLERK_SECRET_KEY: z.string().trim().min(1),
});

const parsed = serverEnvSchema.safeParse({
  CLERK_SECRET_KEY: process.env.CLERK_SECRET_KEY,
});

if (!parsed.success) {
  const issues = parsed.error.issues
    .map((issue) => `${String(issue.path[0])}: ${issue.message}`)
    .join("; ");
  throw new Error(
    `Invalid server environment configuration. Set the required frontend server variables: ${issues}`,
  );
}

export const serverEnv = parsed.data;

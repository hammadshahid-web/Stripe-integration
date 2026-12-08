import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url("must be a valid URL"),
  NEXT_PUBLIC_SITE_URL: z.string().url("must be a valid URL"),
});

const parsedEnv = envSchema.safeParse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
});

if (!parsedEnv.success) {
  const issues = parsedEnv.error.issues
    .map((issue) => `${String(issue.path[0])}: ${issue.message}`)
    .join("; ");
  throw new Error(`Invalid environment configuration. Set the required frontend variables in .env.local: ${issues}`);
}

export const env = parsedEnv.data;

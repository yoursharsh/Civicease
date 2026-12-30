import 'dotenv/config';
import { z } from 'zod';

const WEAK_SECRET_PATTERNS = [
  'replace-with',
  'changeme',
  'dev-secret',
  'default',
  'secret-key',
  'example',
];

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  JWT_SECRET: z.string().min(16, 'JWT_SECRET must be at least 16 characters'),
  CLIENT_ORIGIN: z.string().default('http://localhost:5173,http://127.0.0.1:5173'),
  COOKIE_SAME_SITE: z.enum(['lax', 'strict', 'none']).optional(),
});

const parsed = envSchema.safeParse(process.env);
if (!parsed.success) {
  console.error('Invalid environment configuration:', parsed.error.flatten().fieldErrors);
  process.exit(1);
}

export const env = parsed.data;
export const isProd = env.NODE_ENV === 'production';

if (isProd) {
  const lowerSecret = env.JWT_SECRET.toLowerCase();
  if (
    env.JWT_SECRET.length < 32 ||
    WEAK_SECRET_PATTERNS.some((pattern) => lowerSecret.includes(pattern))
  ) {
    throw new Error(
      'FATAL: JWT_SECRET in production must be a strong random string of at least 32 characters.',
    );
  }

  const origins = env.CLIENT_ORIGIN.split(',')
    .map((o) => o.trim())
    .filter(Boolean);
  if (origins.length === 0 || origins.includes('*')) {
    throw new Error(
      'FATAL: CLIENT_ORIGIN in production must specify explicit frontend origin(s) and never "*".',
    );
  }
  for (const origin of origins) {
    try {
      const parsedOrigin = new URL(origin);
      if (parsedOrigin.protocol !== 'http:' && parsedOrigin.protocol !== 'https:') {
        throw new Error('invalid protocol');
      }
    } catch {
      throw new Error(
        'FATAL: CLIENT_ORIGIN in production must contain valid http:// or https:// origin URL(s).',
      );
    }
  }
  if (!/^postgres(ql)?:\/\//i.test(env.DATABASE_URL.trim())) {
    throw new Error(
      'FATAL: DATABASE_URL in production must be a valid postgresql:// or postgres:// connection URI.',
    );
  }
}

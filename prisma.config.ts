import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

// prisma.config.ts → Prisma CLI (migrate, studio) এর জন্য DIRECT_URL ব্যবহার করে
// src/lib/prisma.ts → Runtime এ DATABASE_URL (pooled) ব্যবহার করে
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
    seed: 'tsx prisma/seed.ts',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});

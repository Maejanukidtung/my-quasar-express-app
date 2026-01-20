import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

console.log('DEBUG: prisma.config.ts loaded');

export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    // อ่านค่า DATABASE_URL จาก .env
    url: env('DATABASE_URL'),
  },
});

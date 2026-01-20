// src/prisma.ts
import 'dotenv/config'; // โหลด .env ให้ process.env ใช้งานได้
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

import { Pool } from 'pg';

// ใช้ DATABASE_URL จาก .env
const pool = new Pool({ connectionString: process.env.DATABASE_URL! });
const adapter = new PrismaPg(pool);

// ทำ global singleton ป้องกัน new PrismaClient บ่อย ๆ ตอน dev (nodemon reload)
const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    adapter, // 👈 สำคัญสำหรับ Prisma 7 + Postgres
    log: ['query', 'info', 'warn', 'error'],
  });

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma;
}

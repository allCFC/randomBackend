import { PrismaClient } from './generated/prisma/client';   // ← prilagodi pot!
import { PrismaPg } from '@prisma/adapter-pg';
import 'dotenv/config'; 

console.log('DATABASE_URL iz env:', process.env.DATABASE_URL);
console.log('Tip:', typeof process.env.DATABASE_URL);

const connectionString = process.env.DATABASE_URL!;
const adapter = new PrismaPg({ connectionString });

export const prisma = new PrismaClient({ adapter });
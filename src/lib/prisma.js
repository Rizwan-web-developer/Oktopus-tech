import { PrismaClient } from '../../prisma/generated/client';

const globalForPrisma = global;

// Prisma 7 standard: Jab real URL lagana ho toh constructor ko bilkul khali chhod dete hain
export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
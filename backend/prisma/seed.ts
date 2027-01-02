import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';
import { createHash } from 'crypto';
import { Pool } from 'pg';

const connectionString =
 process.env.DATABASE_URL ??
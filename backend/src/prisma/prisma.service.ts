import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    const url = process.env.DATABASE_URL;
    if (!url) throw new Error('Укажите DATABASE_URL в backend/.env или окружении.');
    // В обычном запуске используется public; тесты получают свою временную схему.
    const schema = new URL(url).searchParams.get('schema') ?? 'public';
    const adapter = new PrismaPg({ connectionString: url, connectionTimeoutMillis: 5000 }, { schema });
    super({ adapter });
  }

  async onModuleInit() {
    await this.$connect();
  }

  async onModuleDestroy() {
    await this.$disconnect();
  }
}

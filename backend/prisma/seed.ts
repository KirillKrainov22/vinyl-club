import 'reflect-metadata';
import 'dotenv/config';
import { PrismaService } from '../src/prisma/prisma.service';
import { seedDatabase } from './seed-database';

const prisma = new PrismaService();
async function main() {
  try {
    const added = await seedDatabase(prisma);
    console.log(added ? 'Добавлены 24 пластинки, 10 исполнителей и 6 лейблов.'
      : 'В базе уже есть записи. Демоданные не добавлены, правки сохранены.');
  } finally {
    await prisma.$disconnect();
  }
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });

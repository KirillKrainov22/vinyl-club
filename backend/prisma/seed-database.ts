import type { Artist, Label } from '../src/generated/prisma/client';
import type { PrismaService } from '../src/prisma/prisma.service';
import { seedArtists, seedLabels, seedVinyls } from './seed-data';

export async function seedDatabase(prisma: PrismaService): Promise<boolean> {
  return prisma.$transaction(async (db) => {
    // Повторный запуск никогда не перезаписывает правки редактора.
    const count = await db.artist.count() + await db.label.count() + await db.vinyl.count();
    if (count > 0) return false;

    const artists: Artist[] = [];
    const labels: Label[] = [];
    for (const data of seedArtists) artists.push(await db.artist.create({ data }));
    for (const data of seedLabels) labels.push(await db.label.create({ data }));

    for (const row of seedVinyls) {
      // Номера в демоданных — позиции в массивах, а реальные id выдаёт PostgreSQL.
      const { artistId, labelId, ...data } = row;
      await db.vinyl.create({
        data: { ...data, artistId: artists[artistId - 1].id, labelId: labels[labelId - 1].id },
      });
    }
    return true;
  }, { timeout: 30000 });
}

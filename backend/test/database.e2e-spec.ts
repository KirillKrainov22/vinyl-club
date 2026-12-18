import 'reflect-metadata';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaModule } from '../src/prisma/prisma.module';
import { PrismaService } from '../src/prisma/prisma.service';
import { seedDatabase } from '../prisma/seed-database';

describe('PostgreSQL и PrismaService', () => {
  let module: TestingModule;
  let prisma: PrismaService;

  beforeAll(async () => {
    module = await Test.createTestingModule({ imports: [PrismaModule] }).compile();
    await module.init();
    prisma = module.get(PrismaService);
  });
  afterAll(async () => { await module?.close(); });

  it('сохраняет, читает и изменяет связанные записи', async () => {
    const artist = await prisma.artist.create({ data: {
      name: 'Тестовый исполнитель', country: 'Россия', biography: 'Биография для теста.', startedYear: 2000,
    } });
    const label = await prisma.label.create({ data: {
      name: 'Тестовый лейбл', country: 'Россия', foundedYear: 2000, description: 'Описание для теста.',
    } });
    const vinyl = await prisma.vinyl.create({ data: {
      title: 'Тестовая пластинка', year: 2020, genre: 'Jazz', description: 'Описание альбома.',
      trackCount: 8, duration: 40, artistId: artist.id, labelId: label.id,
    } });
    expect(vinyl.cover).toBeNull();
    expect(vinyl.vinylColor).toBe('#202020');

    await prisma.artist.update({ where: { id: artist.id }, data: { name: 'Новое имя' } });
    await prisma.label.update({ where: { id: label.id }, data: { description: 'Новое описание.' } });
    await prisma.vinyl.update({ where: { id: vinyl.id }, data: { title: 'Новое название', vinylColor: '#123456' } });
    // Новое подключение читает данные из PostgreSQL, а не из памяти процесса.
    await prisma.$disconnect();
    await prisma.$connect();
    const saved = await prisma.vinyl.findUniqueOrThrow({
      where: { id: vinyl.id }, include: { artist: true, label: true },
    });
    expect(saved.title).toBe('Новое название');
    expect(saved.vinylColor).toBe('#123456');
    expect(saved.artist.name).toBe('Новое имя');
    expect(saved.label.description).toBe('Новое описание.');

    await expect(prisma.label.create({ data: {
      name: label.name, country: 'Россия', foundedYear: 2000, description: 'Дубликат названия.',
    } })).rejects.toMatchObject({ code: 'P2002' });
    await expect(prisma.vinyl.update({
      where: { id: vinyl.id }, data: { artistId: 2147483647 },
    })).rejects.toMatchObject({ code: 'P2003' });
    await expect(prisma.vinyl.update({
      where: { id: vinyl.id }, data: { labelId: 2147483647 },
    })).rejects.toMatchObject({ code: 'P2003' });
    expect((await prisma.vinyl.findUniqueOrThrow({ where: { id: vinyl.id } })).artistId).toBe(artist.id);
    await expect(prisma.artist.delete({ where: { id: artist.id } })).rejects.toMatchObject({ code: 'P2003' });

    // Удаляем только записи этого теста, чтобы следующий тест начинался с пустой схемы.
    await prisma.vinyl.delete({ where: { id: vinyl.id } });
    await prisma.artist.delete({ where: { id: artist.id } });
    await prisma.label.delete({ where: { id: label.id } });
  });

  it('заполняет пустую базу и при повторном seed сохраняет правки', async () => {
    expect(await seedDatabase(prisma)).toBe(true);
    expect(await prisma.artist.count()).toBe(10);
    expect(await prisma.label.count()).toBe(6);
    expect(await prisma.vinyl.count()).toBe(24);
    const vinyls = await prisma.vinyl.findMany({ include: { artist: true, label: true } });
    expect(vinyls.every((vinyl) => vinyl.artist && vinyl.label)).toBe(true);
    const first = vinyls[0];
    await prisma.vinyl.update({ where: { id: first.id }, data: { description: 'Правка редактора.' } });
    expect(await seedDatabase(prisma)).toBe(false);
    expect(await prisma.vinyl.count()).toBe(24);
    expect((await prisma.vinyl.findUniqueOrThrow({ where: { id: first.id } })).description).toBe('Правка редактора.');
  });
});

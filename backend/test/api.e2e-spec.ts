import 'reflect-metadata';
import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { configureApp } from '../src/configure-app';

// Этот набор требует маршрутов участника №3. Отсутствие API — ошибка, а не зелёный skip.
describe('Контракт API с настоящей PostgreSQL', () => {
  let app: INestApplication;
  beforeAll(async () => {
    const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = module.createNestApplication();
    configureApp(app);
    await app.init();
  });
  afterAll(async () => { await app?.close(); });

  it('проверяет все 12 маршрутов, связи и серверную валидацию', async () => {
    const api = request(app.getHttpServer());
    const initial = await api.get('/api/vinyls');
    if (initial.status === 404) {
      throw new Error('Маршруты участника №3 ещё не подключены. Сначала реализуйте API, затем повторите npm run test:e2e.');
    }
    expect(initial.status).toBe(200);
    expect(initial.body).toEqual([]);
    const artistData = { name: 'API исполнитель', photo: null, country: 'Россия', biography: 'Биография для теста.', startedYear: 2000 };
    const labelData = { name: 'API лейбл', logo: null, country: 'Россия', foundedYear: 2000, description: 'Описание лейбла.' };
    const artist = (await api.post('/api/artists').send(artistData).expect(201)).body;
    const label = (await api.post('/api/labels').send(labelData).expect(201)).body;
    const secondLabel = (await api.post('/api/labels').send({ ...labelData, name: 'Другой лейбл' }).expect(201)).body;
    const vinylData = { title: 'API альбом', cover: null, year: 2020, genre: 'Jazz', description: 'Описание альбома.', trackCount: 8, duration: 40, artistId: artist.id, labelId: label.id };
    const vinyl = (await api.post('/api/vinyls').send(vinylData).expect(201)).body;
    expect(vinyl.artist.id).toBe(artist.id);
    expect(vinyl.label.id).toBe(label.id);
    expect(vinyl.vinylColor).toBe('#202020');

    await api.patch(`/api/artists/${artist.id}`).send({ name: 'Новое имя' }).expect(200);
    await api.patch(`/api/labels/${label.id}`).send({ description: 'Новое описание.' }).expect(200);
    const changed = (await api.patch(`/api/vinyls/${vinyl.id}`).send({ description: 'Правка редактора.', labelId: secondLabel.id, vinylColor: '#123456' }).expect(200)).body;
    expect(changed.label.id).toBe(secondLabel.id);
    await api.patch(`/api/vinyls/${vinyl.id}`).send({ title: 'Новое название' }).expect(200);
    const saved = (await api.get(`/api/vinyls/${vinyl.id}`).expect(200)).body;
    expect(saved.description).toBe('Правка редактора.');
    expect(saved.title).toBe('Новое название');
    expect(saved.vinylColor).toBe('#123456');
    expect(saved.artist.name).toBe('Новое имя');
    for (const [resource, id] of [['vinyls', vinyl.id], ['artists', artist.id], ['labels', label.id]]) {
      const list = (await api.get(`/api/${resource}`).expect(200)).body;
      expect(list.some((row: { id: number }) => row.id === id)).toBe(true);
      await api.get(`/api/${resource}/${id}`).expect(200);
      await api.get(`/api/${resource}/2147483647`).expect(404);
      await api.get(`/api/${resource}/invalid`).expect(400);
      await api.post(`/api/${resource}`).send({}).expect(400);
      await api.patch(`/api/${resource}/${id}`).send({}).expect(400);
      await api.patch(`/api/${resource}/${id}`).send({ id: 1 }).expect(400);
    }
    const artistDetails = (await api.get(`/api/artists/${artist.id}`).expect(200)).body;
    expect(artistDetails.vinyls[0].id).toBe(vinyl.id);
    const labelDetails = (await api.get(`/api/labels/${secondLabel.id}`).expect(200)).body;
    expect(labelDetails.vinyls[0].artist.id).toBe(artist.id);
    await api.patch(`/api/vinyls/${vinyl.id}`).send({ title: null }).expect(400);
    await api.patch(`/api/vinyls/${vinyl.id}`).send({ year: '2020' }).expect(400);
    await api.patch(`/api/vinyls/${vinyl.id}`).send({ duration: -1 }).expect(400);
    await api.patch(`/api/vinyls/${vinyl.id}`).send({ vinylColor: 'red' }).expect(400);
    await api.patch(`/api/vinyls/${vinyl.id}`).send({ artistId: 2147483647 }).expect(400);
    await api.patch(`/api/vinyls/${vinyl.id}`).send({ labelId: 2147483647 }).expect(400);
    await api.post('/api/labels').send(labelData).expect(409);
    const afterFailure = (await api.get(`/api/vinyls/${vinyl.id}`).expect(200)).body;
    expect(afterFailure.artistId).toBe(artist.id);
    expect(afterFailure.labelId).toBe(secondLabel.id);
  });
});

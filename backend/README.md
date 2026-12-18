# Vinyl Club API

Запускайте команды из backend на Node.js 22.12+ или 24 LTS. При первой установке выполните `npm install`, добавьте полученный package-lock.json в Git. Далее используйте `npm ci`.

- `npm run start:dev` запускает сервер с перезапуском при изменении TypeScript.
- `npm run typecheck` проверяет типы. `npm run build` собирает сервер, `npm start` запускает dist/main.js.
- `npm run test:e2e` запускает Jest последовательно для test/*.e2e-spec.ts. Для тестов создайте приложение через Test.createTestingModule с AppModule и вызовите configureApp(app) перед app.init(). Используйте отдельную тестовую БД. До добавления тестов Jest сообщит, что файлы не найдены.

Переменные берутся из окружения или backend/.env. PORT по умолчанию 3001. FRONTEND_URL по умолчанию http://localhost:3000 без завершающего слеша. DATABASE_URL задаёт подключение к PostgreSQL для Prisma. Не добавляйте .env в Git.

Swagger доступен на http://localhost:3001/docs, схема на /docs-json. Префикс API — /api. В первом PR список маршрутов пуст до подключения модулей каталога.

## Интеграция с Prisma 7

Предлагаемый формат — CommonJS, generator prisma-client с moduleFormat = "cjs" и output = "../src/generated/prisma" относительно prisma/schema.prisma. Участник №4 добавляет зависимости, адаптер PostgreSQL, генерацию клиента до сборки, миграции и seed. В src/prisma/prisma.module.ts нужен PrismaModule, экспортирующий PrismaService из src/prisma/prisma.service.ts. Сервис предоставляет делегаты vinyl, artist и label. У Vinyl связи artist и label, обратные коллекции называются vinyls. Название Label уникально в БД.

После подключения базы выполните генерацию клиента, миграции и заполнение базы по инструкции участника №4, затем typecheck, build и test:e2e.

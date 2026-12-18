# Vinyl Club API

Запускайте команды из backend на Node.js 22.12+ или 24 LTS. Установите зависимости командой `npm ci` через разрешённый в вашем окружении реестр; lock-файл уже включён в Git.

- `npm run start:dev` запускает сервер с перезапуском при изменении TypeScript.
- `npm run typecheck` проверяет типы. `npm run build` собирает сервер, `npm start` запускает dist/main.js.
- `npm run test:db` проверяет PostgreSQL и Prisma. `npm run test:e2e` проверяет API после реализации маршрутов №3. Runner создаёт отдельную схему, применяет миграции и удаляет только эту схему после проверки.

Переменные берутся из окружения или backend/.env. PORT по умолчанию 3001. FRONTEND_URL по умолчанию http://localhost:3000 без завершающего слеша. DATABASE_URL задаёт подключение к PostgreSQL для Prisma. Не добавляйте .env в Git.

Swagger доступен на http://localhost:3001/docs, схема на /docs-json. Префикс API — /api. В первом PR список маршрутов пуст до подключения модулей каталога.

## Интеграция с Prisma 7

Используется формат CommonJS, generator prisma-client с moduleFormat = "cjs" и output = "../src/generated/prisma" относительно prisma/schema.prisma. Зависимости, адаптер PostgreSQL, генерация клиента до сборки, миграции и seed уже добавлены. PrismaModule в src/prisma/prisma.module.ts экспортирует PrismaService из src/prisma/prisma.service.ts. Сервис предоставляет делегаты vinyl, artist и label. У Vinyl связи artist и label, обратные коллекции называются vinyls. Название Label уникально в БД.

После подключения базы выполните генерацию клиента, миграции и заполнение базы по инструкции участника №4, затем typecheck, build и test:e2e.

## База, миграции и тесты

Реализация части №4 находится в [docs/DATABASE.md](../docs/DATABASE.md): там пошаговый запуск,
контракт PrismaService, Docker и объяснение кода для защиты. Перед запуском скопируйте
`.env.example` в `.env` и проверьте DATABASE_URL и TEST_DATABASE_URL.

- `npm run prisma:generate` создаёт TypeScript-клиент, который не хранится в Git.
- `npm run prisma:migrate` применяет сохранённые миграции.
- `npm run prisma:seed` заполняет только пустую базу и сохраняет правки при повторе.
- `npm run test:db` проверяет Prisma и PostgreSQL в отдельной временной схеме.
- `npm run test:e2e` проверяет 12 маршрутов API после их реализации участником №3.

PrismaModule уже подключён к AppModule. Подключайте его также в модулях сущностей,
где PrismaService передаётся сервисам через constructor. Формат и поля из README сохранены.

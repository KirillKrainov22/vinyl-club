import 'dotenv/config';
import { randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { Client } from 'pg';

// Для тестов создаётся новая схема. Данные public не очищаются.
async function main() {
  const baseUrl = process.env.TEST_DATABASE_URL;
  if (!baseUrl) throw new Error('Укажите TEST_DATABASE_URL для тестовой PostgreSQL.');
  const schema = `vinyl_test_${randomBytes(8).toString('hex')}`;
  const url = new URL(baseUrl);
  url.searchParams.set('schema', schema);
  const env = { ...process.env, DATABASE_URL: url.toString() };
  const suite = process.argv[2];
  if (suite !== 'database' && suite !== 'api') throw new Error('Неизвестный набор тестов.');
  const client = new Client({ connectionString: baseUrl, connectionTimeoutMillis: 5000 });
  await client.connect();
  try {
    await client.query(`CREATE SCHEMA "${schema}"`);
    // Run the local CLI through Node so Windows does not need a prisma.cmd shell.
    const migrate = spawnSync(process.execPath, ['node_modules/prisma/build/index.js', 'migrate', 'deploy'], { env, stdio: 'inherit' });
    if (migrate.error) throw migrate.error;
    if (migrate.status !== 0) throw new Error('Не удалось подготовить тестовую схему.');
    // Prisma 7 загружает WASM через dynamic import; Jest нужен VM-флаг Node.
    const tests = spawnSync(process.execPath, ['--experimental-vm-modules', 'node_modules/jest/bin/jest.js', '--config', 'test/jest.config.cjs', '--runInBand',
      '--runTestsByPath', `test/${suite}.e2e-spec.ts`], { env, stdio: 'inherit' });
    if (tests.error) throw tests.error;
    process.exitCode = tests.status ?? 1;
  } finally {
    // schema состоит только из фиксированного префикса и сгенерированных HEX-символов.
    await client.query(`DROP SCHEMA IF EXISTS "${schema}" CASCADE`);
    await client.end();
  }
}
main().catch((error: unknown) => { console.error(error); process.exitCode = 1; });

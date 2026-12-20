# Инженерный регламент разработки mit3.ru

## 1. Золотое правило Git и Pull Request

- Прямой `push` в ветку `main` заблокирован правилами репозитория.
- Любая задача начинается с создания новой ветки от свежего `main`:
  - `feature/<название>` — новая функциональность
  - `fix/<описание>` — исправление бага
  - `docs/<описание>` — обновление документации
- После слияния Pull Request (**Squash and merge**) рабочая ветка удаляется и локально, и на GitHub.

```bash
git checkout main && git pull origin main
git checkout -b feature/my-new-feature
```

## 2. Обязательные локальные ворота перед PR

Перед каждым `git push` необходимо локально пройти все проверки, идентичные `.github/workflows/ci-check.yml`:

```bash
npx tsc --noEmit && npm run lint && npm test && npm run build
```

Production workflow additionally validates Prisma (`npx prisma validate`) before build.

## 3. База данных (Prisma) и справочники

- Скрипт `prisma/seed.ts` должен оставаться **идемпотентным** (использовать только `upsert`), так как он автоматически запускается при каждом деплое на VPS.
- Во всех динамических маршрутах и API-эндпоинтах, обращающихся к БД (`/llms.txt`, `/sitemap.xml`, страницы каталога), обязательно указывать `export const dynamic = "force-dynamic"`, чтобы сборка в CI не падала без доступа к продакшн-БД.
- Production schema changes must use reviewed, additive Prisma migrations via `prisma migrate deploy`; `prisma db push` and destructive migrations are prohibited. Deploy stops the application, creates and verifies a PostgreSQL custom-format backup, and only then applies migrations. A failed backup blocks migration.
- VPS deploy requires `pg_dump`, `pg_restore`, and `psql`; backups are stored under `/var/backups/pwa-app/database/`. The deployment account must be able to write there, and the database account must have the privileges needed to create/drop a database for a full restore.
- `docker compose` requires `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_DB` from the process environment or an untracked local `.env`; there are no credential defaults.

### One-time Prisma baseline adoption for an existing VPS

- This procedure is only for adopting `20261220204212_baseline` on the already-populated VPS. First create and verify a fresh backup: `node scripts/backup-postgres.mjs`. The preflight requires its protected `latest.txt` backup to be readable by `pg_restore` and no more than one hour old.
- Before adoption, run `node scripts/check-prisma-baseline.mjs` from the application checkout. It compares the live database schema with the current `prisma/schema.prisma` using read-only `prisma migrate diff`, and refuses adoption if there is any schema drift, any row in `_prisma_migrations`, or if the backup check fails. The script does not print `DATABASE_URL` or other secrets and makes no database changes.
- Confirm the target database and backup with the operator's normal production controls. `_prisma_migrations` must be absent or empty; if it contains any previous migration history, stop and reconcile that history explicitly. If the preflight detects drift, stop and review the diff before changing the database; never bypass the check with a blind resolve.
- Only after all checks pass, run this exact command once against the existing VPS database:

  ```bash
  npx prisma migrate resolve --applied 20261220204212_baseline
  ```

- `migrate resolve --applied` only records that migration as applied in Prisma's migration history; it does not execute the baseline SQL or change the database schema. Do not use this command for an empty/new database (use `prisma migrate deploy` there), and do not run it if the preflight is blocked. Future additive migrations continue through the normal backed-up deployment process.

### VPS deployment recovery

- Keep all production application secrets in `/var/www/pwa-app/.env`; the workflow checks required names and values without printing values. GitHub Actions requires `VPS_HOST`, `VPS_USER`, `VPS_SSH_KEY`, and `DATABASE_URL` (needed for the DB-backed Next.js build).
- An application health-check failure restores the previous `.next` build and its package lock while retaining the migrated database. This rollback is safe only while migrations are backward-compatible; use expand/contract releases for schema changes.
- If `prisma migrate deploy` fails, the app remains stopped and the release is marked as requiring database recovery. Stop every writer to the database, then restore the verified pre-migration backup:

  ```bash
  cd /var/www/pwa-app
  CONFIRM_DATABASE_RESTORE=YES node scripts/restore-postgres-backup.mjs
  rm /var/backups/pwa-app/releases/<DEPLOY_SHA>/migration-in-progress
  node scripts/rollback-vps-app.mjs <DEPLOY_SHA>
  ```

- The restore replaces the target database. Do not run it if writes after the backup must be preserved. If restore fails, leave the application stopped and investigate before retrying or restarting it.

## 4. Стандарты интерфейса (Apple HIG v2.0)

- **Touch-зоны:** минимальный размер кликабельных элементов — `44×44 px`.
- **Поля ввода:** размер шрифта не менее `16px` (`text-base`), чтобы избежать авто-зума в iOS Safari.
- **Шторки и модальные окна:** использовать только адаптивный компонент `ResponsiveSheet`.
- **Темы оформления:** проверять контрастность как в светлой теме, так и в Elevated Dark Mode (`#000000` / `#1C1C1E`).

## 5. Продакшн-деплой и контроль здоровья

- После слияния PR в `main` `.github/workflows/deploy.yml` выполняет typecheck, lint, tests, Prisma validation и build; затем проверяет production env на VPS, делает верифицированный backup, запускает `prisma migrate deploy` и seed, перезапускает PM2 (`pwa-app`) и проверяет `/api/health`.
- Production workflow сериализует деплои. При неуспешном smoke-тесте он восстанавливает предыдущую сборку; при неуспешном backup миграции не запускаются.

# Gatekeeper review — спринт «Пилот baltexx.ru / правовой контур»

## Вердикт

**REJECTED — Attempt 1/2.** Обнаружены два P1-блокера: запись метрик доступна при активной impersonation-сессии, а линия графика может отображать пропуски временного ряда не на тех датах. P2-находка по выбору рабочего пространства описана ниже.

Счётчик Circuit Breaker в `.agents/CURRENT_TASK.md` оставлен без изменений: **0 / 2**. Исходный код не редактировался. `PROJECT_BRIEF.md` локально не найден.

## Обязательные команды

| Команда | Результат | Exit code |
|---|---|---:|
| `npm run typecheck` | PASS | 0 |
| `npm run lint` | PASS, ESLint без предупреждений/ошибок; Next сообщил, что `next lint` устарел | 0 |
| `npm run test:domain` | PASS — 32/32, 0 failed | 0 |
| `npm test` | PASS — 2/2, 1 test file passed | 0 |

Дополнительная локальная проверка baseline: генерация через `prisma migrate diff --from-empty --to-schema-datamodel prisma/schema.prisma --script` в точности совпала с `prisma/migrations/20261220204212_baseline/migration.sql`; найдено **0** DROP-операций (exit code 0).

## Находки

### P1 — Блокер: ручная запись метрик не блокируется во время impersonation

- `src/server/api/routers/controlPlane.ts:186-188` подключает `upsertMetricSnapshot` непосредственно к `controlPlaneProcedure`; в обработчике `:189-199` проверяется существование workspace и дата, но нет проверки impersonation.
- `src/server/api/trpc.ts:113-122` блокирует мутации при impersonation только в `createWorkspaceProcedure`. `controlPlaneProcedure` (`src/server/api/trpc.ts:193-215`) проверяет SUPERADMIN и CP step-up cookie, но не запрещает активную impersonation-сессию.
- Поэтому SUPERADMIN с действующей CP-сессией может вызвать запись snapshot, пока активен режим impersonation; маршрут обходится без общего workspace mutation guard. Это нарушает требование Read-Only и позволяет менять данные из режима просмотра.

**Требуемое устранение до повторного Gatekeeper review:** серверный запрет мутации при активной impersonation для этой процедуры/роутера, независимо от UI.

### P1 — Блокер: график смещает точки при неполных сериях

- В `src/components/workspace/PilotMetricsPanel.tsx:149-164` `makePath` отбрасывает точки, где значение текущей серии `null`, затем рассчитывает `x` по индексу уже сжатого массива.
- Маркеры ниже (`:224-241`) располагаются по исходному индексу `points`. При ручном вводе с пропусками линия и маркер могут оказаться на разных датах, а интервалы между датами — визуально искажаться.

**Требуемое устранение до повторного Gatekeeper review:** рассчитывать координаты серии по исходному временному индексу или дате; не сжимать пропуски при позиционировании.

### P2 — Workspace в форме не представлен как понятный выбор

- `src/app/workspace/cp/page.tsx:138-147` показывает только один статический option «Выбранное рабочее пространство» и пустой обработчик `onChange`.
- `workspaceId` берётся из query-параметра `ws` (`:247`), поэтому пользователь не видит фактическое название выбранного workspace и не может проверить выбор по человекочитаемому имени. Backend проверяет существование ID (`src/server/api/routers/controlPlane.ts:189-196`), но UI-критерий select с понятным названием не подтверждён.

Это снижает надёжность ручного ввода для пилота; проверить и устранить до приёмки формы.

## Проверки критериев без блокирующих замечаний

- **Авторизация и данные:** mutation защищена `controlPlaneProcedure`, которая требует глобальную роль `SUPERADMIN` и валидную CP step-up cookie (`src/server/api/trpc.ts:193-215`). Схема проверяет CUID, конечное неотрицательное число и границы позиций/GEO (`src/server/api/schemas.ts:34-77`). Сервер назначает `sourceTag: "manual_cp"`, записывает snapshot и audit log в одной транзакции (`src/server/api/routers/controlPlane.ts:206-234`). Workspace existence проверяется сервером.
- **Dashboard edit-доступ:** `canEditMetrics` требует одновременно SUPERADMIN, роль workspace OWNER и отсутствие impersonation (`src/server/api/routers/workspace.ts:97-100`); обычный OWNER не получает edit-доступ. Dashboard и серия читаются через `ctx.workspace.id` (`src/server/api/routers/workspace.ts:54-66, 131-137`).
- **Deployment / Prisma:** в `.github/workflows/deploy.yml:100-114` нет `db push --accept-data-loss`; deploy сначала проверяет production env и выполняет backup, затем `migrate deploy`. Baseline полностью совпал с генерацией из текущей schema и не содержит DROP.
- **Baseline preflight:** `scripts/check-prisma-baseline.mjs:43-77` требует свежий непустой backup в защищённом каталоге и проверяет его через `pg_restore --list`; `:101-120` блокирует непустую migration history и сбой запросов; `:127-155` трактует schema drift/ошибку diff как блокировку и сообщает только обобщённый результат. URL и значения секретов не выводятся. Скрипт не запускался.
- **UI:** метрики и кнопки в новом блоке используют frozen token-классы; под 768px сетки остаются одноколоночными, целевые формы/кнопки имеют минимум 44px. Для метрик предусмотрены Loading/Empty/Live/Error, технические ключи в пользовательских подписях не используются. В проверенных целевых TSX-файлах `any` не найден; названия метрик соответствуют `docs/legal/dashboard-glossary.md`.
- **Правовые страницы:** `/legal/privacy` и `/legal/offer` имеют `robots: { index: false, follow: false }` (`src/app/legal/privacy/page.tsx:155-158`, `src/app/legal/offer/page.tsx:182-185`); общий shell показывает явное предупреждение о проекте (`src/components/legal/LegalDocumentPage.tsx:66-70`). Placeholder-реквизиты сохранены, поэтому документы не выдаются за финально утверждённые.
- **Закрытые маршруты:** middleware задаёт `X-Robots-Tag: noindex, nofollow` для `/workspace/*` и `/r/*` (`src/middleware.ts:51-74`).

## Ограничения проверки и оставшиеся production gates

- Не подключался к реальной/production БД; не запускались backup, `migrate resolve`, `migrate deploy` или production preflight. Preflight обязан быть запущен оператором на VPS с проверенным свежим backup до production adoption; при schema drift или существующей migration history — остановка и ручное расследование.
- Заполнить юридические реквизиты, сроки хранения и прочие placeholders; провести юридическую проверку и активировать соответствующие `LegalDocVersion` до публикации как действующих документов. Сейчас версия и текст задаются статическими config-константами, а не загружаются из активной записи `LegalDocVersion`.
- После устранения P1/P2 и повторного Gatekeeper review выполнить VPS preflight, backup/restore-доказательство и production smoke test.

---

## Attempt 2/2 — повторная проверка после первой corrective-итерации

### Вердикт

**APPROVED — Attempt 2/2.** Два P1-блокера Attempt 1 устранены. Предыдущая находка P2 о статическом workspace picker также устранена. Счётчик Circuit Breaker обновлён до **1 / 2**: использована одна corrective-итерация. Исходный код в ходе этого аудита не редактировался.

### Проверка находок Attempt 1

- **Impersonation — PASS:** общий `controlPlaneProcedure` теперь запрещает все CP mutations при любом непустом `ctx.impersonatedWorkspaceId` (`src/server/api/trpc.ts:193-204`). `cp.upsertMetricSnapshot` использует этот middleware (`src/server/api/routers/controlPlane.ts:205-207`), как и остальные CP mutations. Методы чтения не запрещаются этим условием.
- **UI edit-доступ — PASS:** `getDayConsole` выставляет `canEditMetrics: false` при impersonation (`src/server/api/routers/controlPlane.ts:55-56`), форма и запрос списка workspace отображаются/запускаются только при `canEditMetrics === true` (`src/app/workspace/cp/page.tsx:278-280, 433-463`). Dashboard edit-доступ также требует отсутствия impersonation (`src/server/api/routers/workspace.ts:97-100`).
- **Workspace picker — PASS:** `listMetricWorkspaces` возвращает `id`, `companyName`, `slug` через `controlPlaneProcedure` (`src/server/api/routers/controlPlane.ts:16-21`); форма строит варианты из результата и показывает название компании либо slug (`src/app/workspace/cp/page.tsx:24-32, 158-176`). Выбор обязателен, кнопка выключена без выбранного workspace (`:117-127, 257-263`).
- **Временной ряд — PASS:** x-координата вычисляется от исходного индекса в полном `data.series` (`src/components/workspace/PilotMetricsPanel.tsx:148-165`); маркеры используют ту же функцию и индекс исходного ряда (`:221-245`). Null-значения больше не сдвигают точки к соседним датам.

### Повторные проверки и результаты

| Команда | Результат | Exit code |
|---|---|---:|
| `npm run typecheck` | PASS | 0 |
| `npm run lint` | PASS, ESLint без предупреждений/ошибок; Next сообщил о deprecated `next lint` | 0 |
| `npm run test:domain` | PASS — 32/32, 0 failed | 0 |
| `npm test` | PASS — 2/2, 1 test file passed | 0 |
| `npx prettier --check src/server/api/trpc.ts src/server/api/routers/controlPlane.ts src/server/api/routers/workspace.ts src/app/workspace/cp/page.tsx src/components/workspace/PilotMetricsPanel.tsx` | PASS — все файлы соответствуют Prettier | 0 |

`rg '\bany\b'` по проверенным UI TSX-файлам не обнаружил совпадений. В форме и панели метрик использованы замороженные `surface-*`, `text-*`, `accent-*`, `status-*` токены; сетки остаются одноколоночными ниже 768px; поля, кнопки и повторы запросов имеют touch-target не менее 44px. Loading/Empty/Live/Error и понятные подписи метрик сохранены.

### Оставшиеся production gates

- Юридические документы всё ещё содержат placeholders и предупреждение о проекте; заполнить реквизиты/сроки хранения, получить юридическую проверку и активировать актуальные документы/`LegalDocVersion` до публикации как действующих.
- До production оператору требуется выполнить проверенный baseline preflight на VPS с подтверждённым свежим backup; при drift или существующей migration history остановиться и расследовать. Также требуются backup/restore-доказательство и smoke test.
- Реальная БД/VPS не использовались; backup, preflight, `migrate resolve` и `migrate deploy` не запускались.

## SEO/AEO/GEO Gatekeeper — Attempt 1/2

### Вердикт

**REJECTED — Attempt 1/2.** SEO/AEO части LLM URL, robots/sitemap и SSR Schema прошли проверки. Drip-Feed/IndexNow остаётся заблокирован двумя P1-находками и одной P2-находкой. Использована одна corrective-итерация из двух; исходники во время аудита не менялись.

### Обязательные команды

| Команда | Результат | Exit code |
|---|---|---:|
| `npm run typecheck` | PASS | 0 |
| `npm run lint` | PASS; `next lint` deprecation notice, lint errors/warnings отсутствуют | 0 |
| `npm test` | PASS — 2/2 | 0 |
| `npm run test:domain` | PASS — 36/36 | 0 |

### Проверки маршрутов и SSR

- Production build smoke через локальный `next start`: `/robots.txt`, `/llms.txt`, `/llms-full.txt`, `/sitemap.xml`, `/services`, `/solutions/ai-sales-system` вернули HTTP 200.
- В обоих LLM manifests не обнаружены `{}`-шаблоны и закрытые пути; все Markdown URL абсолютные `https://`.
- `/robots.txt` содержит запреты для `/workspace`, `/admin`, `/r`, `/api` и их подмаршрутов. Sitemap включает `/services` и `/solutions`, не содержит `/industries/` и закрытых путей. Перечисленные static routes существуют в App Router; динамические solution URL разрешаются существующим `/solutions/[slug]` handler.
- SSR HTML `/services` и `/solutions/ai-sales-system` содержит `#direct-answer-box`, JSON-LD типы `Service` и `FAQPage`, а также соответствующий canonical URL.
- Дополнительно проверены HTTP `X-Robots-Tag`: `/workspace/dashboard` — redirect 307 с `noindex, nofollow`; `/admin` — 404 с `noindex, nofollow`; `/r/not-a-real-report` — 404 с `noindex, nofollow`; `/api/health` — 200 с `noindex, nofollow`.
- Неавторизованный POST `/api/cron/drip-feed` вернул 401 с `CRON_SECRET_INVALID`. Активный DB-backed cron и live IndexNow submission не запускались.

### Находки

#### P1 — Cron может дважды опубликовать одну запись при конкурентных вызовах

- `src/app/api/cron/drip-feed/route.ts:53-55` загружает общие записи со статусом `QUEUED`.
- `src/app/api/cron/drip-feed/route.ts:108-117` выполняет unconditional update до `PUBLISHED` и добавляет URL к отправке без атомарного claim/проверки текущего статуса. Два авторизованных overlapping запуска могут выбрать одни записи и повторно отправить их в IndexNow.
- **Требуется:** атомарно захватывать запись условным обновлением/транзакцией и публиковать/отправлять URL только если текущий запуск действительно перевёл её из `QUEUED`.

#### P1 — IndexNow получает bundle URL вместо публичного URL проверенной niche-записи

- `src/app/api/cron/drip-feed/route.ts:108-117` переводит `NicheSolutionPage` в `PUBLISHED`, но строит URL через `candidate.bundle.slug`; `candidate.fullSlug` не используется как canonical destination.
- Существующий `src/app/solutions/[slug]/page.tsx:40-54` ищет `ServiceBundle` по `slug` и рендерит содержимое bundle; он не загружает niche-запись по `fullSlug`. Поэтому Quality Gate проверяет одно содержание, а отправляемая индексатору страница содержит другое. PUBLISHED-состояние для niche-контента сейчас не подтверждается реально доступной страницей.
- **Требуется:** не публиковать/не отправлять niche-запись, пока её проверенное содержимое не отображается на реальном public handler с соответствующим canonical URL. Не создавать ссылку на удалённый handler.

#### P2 — Quality Gate принимает пустые FAQ

- `src/app/api/cron/drip-feed/route.ts:73-87` фильтрует q/a только по типу `string`; `""` и whitespace остаются валидными элементами.
- `src/server/domain/seo-geo.ts:151-153` проверяет только `faqList.length >= 3`. Три пустых FAQ тем самым проходят Quality Gate, хотя затем могут попасть в `FAQPage` JSON-LD.
- **Требуется:** проверять `trim()` для каждого q/a и отправлять malformed/empty FAQ в `GUARDRAIL_HOLD`.

### Итог и ограничения

Пункты URL/robots/sitemap, базовых SSR-блоков, auth/schedule gate и ограниченного retry helper подтверждены тестами и локальным HTTP smoke. Текущие domain tests покрывают pure retry decision, но не конкурентный запуск cron, его DB transitions либо фактический IndexNow HTTP submit/retry. После исправления трёх находок требуется повторный Gatekeeper review; production DB/VPS/IndexNow не проверялись.

## Gatekeeper review — SEO/AEO/GEO corrective iteration, Attempt 2/2

**Вердикт: APPROVED.** Все три находки Attempt 1 закрыты в исходниках и покрыты целевыми тестами. Выполнена одна corrective-итерация из разрешённых двух. Изменения исходного кода в ходе независимого аудита не вносились.

### Закрытие находок

1. **Атомарная публикация QUEUED-записей — PASS.** В `src/app/api/cron/drip-feed/route.ts:93-117` обновление и в `GUARDRAIL_HOLD`, и в `PUBLISHED` выполняется через `updateMany` с условием `id + dripStatus: "QUEUED"`. Непрошедшая проверку запись отправляется на hold только при `count === 1`; URL для IndexNow добавляется только после успешного перехода в `PUBLISHED` с `count === 1`. Тест `tests/drip-feed-publication.test.ts:131-186` синхронизирует два конкурентных cron-запроса, подтверждает ровно один переход/публикацию, один URL и один вызов IndexNow.
2. **Единый niche URL, sitemap и SSR-контент/FAQ — PASS.** `src/server/domain/seo-geo.ts:28-65` задаёт обратимое отображение `fullSlug` ↔ route segment и общий path `/solutions/{industry~bundle}`. Cron использует этот path для canonical URL (`src/app/api/cron/drip-feed/route.ts:115`), sitemap использует тот же helper только для `PUBLISHED`-записей (`src/app/sitemap.ts:15-17,72-88`), а `src/app/solutions/[slug]/page.tsx:85-130` разрешает segment обратно в `fullSlug`, загружает запись и повторно проверяет статус, активность bundle и Quality Gate. SSR выдаёт H1, DirectAnswer, видимый FAQ из `faqEntries` (`:164-211`) и JSON-LD FAQ из тех же q/a (`:128-151`). Целевой тест извлекает slug из URL, возвращённого cron, рендерит страницу и проверяет загруженный `fullSlug`, содержимое, JSON-LD `Service`/`FAQPage` и canonical URL (`tests/drip-feed-publication.test.ts:160-186`).
3. **Непустые FAQ после trim — PASS.** `getValidFaqEntries` отбрасывает элементы с нестроковыми, пустыми или whitespace-only q/a (`src/server/domain/seo-geo.ts:74-87`); Quality Gate сравнивает число валидных элементов с исходным массивом и выдаёт `QUALITY_INVALID_FAQ_ENTRY` (`:218-234`). Domain-тест проверяет пустой вопрос и пробельный ответ, ожидая `GUARDRAIL_HOLD` (`src/server/domain/seo-geo.test.ts:62-77`).

### Проверки

| Команда | Результат |
|---|---|
| `npm run typecheck` | PASS |
| `npm run lint` | PASS; только предупреждение Next.js о deprecation `next lint` |
| `npm test` | PASS — 3/3 |
| `npm run test:domain` | PASS — 38/38 |

`npm run build` и локальный SSR/HTTP smoke также отмечены как PASS в реализации corrective-итерации; в этом аудите production DB, VPS и реальная отправка IndexNow не запускались. APPROVED относится к локальному коду и тестам, не является разрешением на production deploy.

## Gatekeeper review — CI build-check PostgreSQL, 2026-12-21

**Вердикт: APPROVED.** Проверен failure log GitHub Actions для run `50683189749` / job `156393212103`: статические проверки и тесты прошли, а Next.js prerender завершился ошибкой подключения к `localhost:5432` при чтении `ServiceBundle` и `IndustryNode`.

В `.github/workflows/ci-check.yml` job `build-check` теперь поднимает изолированный `pgvector/pgvector:pg16` service с healthcheck и локальным CI `DATABASE_URL`. Workflow больше не использует `secrets.DATABASE_URL` для миграций/seed, чтобы исключить запись в общую или production БД. После статических ворот последовательно запускаются `prisma migrate deploy`, `prisma db seed` и отдельный `next build`.

### Проверки

| Проверка                                            | Результат                                                      |
| --------------------------------------------------- | -------------------------------------------------------------- |
| Локальный `npm run typecheck`                       | PASS                                                           |
| Локальный `npm test`                                | PASS — 5/5                                                     |
| Локальный `npm run test:domain`                     | PASS — 38/38                                                   |
| Локальный `npx prisma validate`                     | PASS                                                           |
| Prettier и `git diff --check`                       | PASS                                                           |
| GitHub Actions run `50683653299`, job `build-check` | PASS — static gates, PostgreSQL migration/seed и Next.js build |

Проверка относится к PR CI на ephemeral PostgreSQL; production DB/VPS не затрагивались.

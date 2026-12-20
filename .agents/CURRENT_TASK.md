# CURRENT_TASK: Этап 2/3 — Правовой контур, пилот baltexx.ru и подготовка VPS РФ

**Статус:** IN_PROGRESS — технические блокеры закрыты локально; production deploy ожидает безопасного baseline adoption на VPS
**Этап роадмапа:** Этап 3 правовой минимум + Этап 2 удержание/пилот
**Счётчик попыток (Circuit Breaker):** 1 / 2
**Активный тикет:** SEO/AEO/GEO remediation — `APPROVED` (Gatekeeper Attempt 2/2)
**Счётчик попыток активного тикета:** 1 / 2
**Подключённые скилы:**

- `.agents/skills/skill-152fz-rf-compliance.md`
- `.agents/skills/skill-ultramarine-frozen-ui.md`
- `.agents/skills/skill-finops-zero-burn.md`
- `.agents/skills/skill-geo-aeo-dripfeed.md`
- `.agents/skills/skill-metrics-pilot-baltexx.md`

## [SPEC & CONTRACTS] (AGENT_ARCHITECT)

### Цель

Закрыть спринт для пилота `baltexx.ru`:

1. Опубликовать `/legal/privacy` и `/legal/offer` в правовом контуре РФ.
2. Расширить использование `MetricSnapshot`: вводить вручную из `/workspace/cp`, читать в `/workspace/dashboard`, отдавать 4 KPI Метрики, график «Визиты + Заявки» и таблицу позиций Яндекс/Google/GEO.
3. Подготовить проверяемый чеклист деплоя на VPS РФ для `@AGENT_DEVOPS_SRE` без изменения архитектуры и без включения Heavy-Burn ресурсов.

### Протокольная проверка команды

Текущих ролей достаточно для покрываемого спринта. Фактическая матрица покрытия:

- `@AGENT_ARCHITECT` — контракты, тикет, декомпозиция.
- `@AGENT_CONTENT_PLG` — юридический текст `/legal/privacy`, `/legal/offer`, ст. 437 ГК РФ, понятные заголовки dashboard.
- `@AGENT_UX_UI` + `@AGENT_FRONTEND` — замороженная дизайн-система, adaptive/mobile, 4 KPI, график, таблица позиций.
- `@AGENT_DB_AUTH` — LegalDocVersion/ConsentLog, MetricSnapshot, tRPC/RBAC, webhook secrets.
- `@AGENT_CLIENT_OPS` — набор полей пилота baltexx.ru, T2/T3-контекст и качества данных.
- `@AGENT_DEVOPS_SRE` — Docker, миграции, CI/CD, secrets, healthcheck, backup и мониторинг VPS РФ.
- `@AGENT_GATEKEEPER` — независимый release/security/UI verdict.
- `@AGENT_SEO_GEO` — исключить `/workspace/*`, `/admin/*` и правовые маршруты по принятому SEO-правилу из sitemap/llms там, где это требуется.
- `@AGENT_AI_OPS` остаётся владельцем FinOps, но для этого спринта подключается только для проверки лимитов VPS/env/алертинга, не для live GEO-функций.

Пробел: для этого спринта нужен узкий скил `.agents/skills/skill-metrics-pilot-baltexx.md`, который фиксирует ключи и типы новых/расширяемых метрик, источник `manual_cp`/`n8n_webhook`, окна записи и правила графика/таблицы. Переводит клиента с сырых `metricKey/metricValue` на понятные KPI. `AGENT_DEVOPS_SRE` уже покрыт обязательными skills 152-ФЗ и FinOps по своему роли-файлу.

### Аудит Prisma

Используется существующая brownfield-модель без destructive migration.

- `MetricSnapshot` уже содержит `workspaceId`, `metricKey`, `metricValue`, `sourceTag`, `recordedAt` и индекс `(workspaceId, metricKey, recordedAt DESC)`.
- Расширять нужно семантику ключей, а не схему:
  - `visits` — визиты Яндекс Метрики;
  - `applications` — заявки/конверсии;
  - `yandex_position` — средняя позиция Яндекс;
  - `google_position` — средняя позиция Google;
  - `geo_visibility` — доля/индекс GEO-цитирования;
  - существующие seed-ключи `geo_index`, `qualified_leads`, `cpl_rub`, `dialogs_count`, `avg_response_sec` сохраняются backward-compatible.
- `sourceTag` для ручного ввода = `manual_cp`; для n8n webhook = `n8n_webhook`.
- `ClientWorkspace` привязывает workspace к пилоту, а `getDashboardState` уже читает до 60 последних `MetricSnapshot`.
- `LegalDocVersion` поддерживает типы `PRIVACY_POLICY_152FZ` и `PUBLIC_OFFER_NPD`/`PUBLIC_OFFER_IP`; активные версии нужны для форм согласия и оферты.
- `ConsentLog` уже хранит user, subject hash, docVersion, IP, userAgent и acceptedAt. Новой миграции для страницы согласия нет.
- `MIGRATION_APPROVED` требуется только при изменении Prisma-схемы. В этом спринте предпочтительны zero-schema-изменения.

### Текущие роуты

- `/workspace/dashboard` существует: middleware закрывает workspace от авторизации и `X-Robots-Tag`, query `workspace.getDashboardState` читает workspace, milestones, metrics, knowledge и invoices.
- `/workspace/cp` существует и защищён step-up/owner control-plane; консоль может устанавливать settings и dry-run цены.
- В pульт `/workspace/cp` отсутствует mutation записи `MetricSnapshot`; требуется добавить `cp.upsertMetricSnapshot` или эквивалентную процедуру в существующем controlPlane router.
- `/workspace/dashboard` не имеет графика «Визиты + Заявки» и полноценной таблицы позиций: есть только карточки первых 4 записей с raw `metricKey`.
- `/api/webhooks/metrics` отсутствует; Zero-Burn не требует тяжёлого коннектора, ручной ввод через `/workspace/cp` является допустимой приёмочной альтернативой.
- `/legal/privacy` и `/legal/offer` отсутствуют.
- `Docker`, `docker-compose`, CI deploy workflows уже существуют. Деплой требует hardening: убрать accept-data-loss, добавить migration strategy, explicit production env и backup/smoke/rollback.

### Zod-контракты

В `src/server/api/schemas.ts` добавить только необходимые контракты без миграции Prisma:

```ts
export const PilotMetricKeySchema = z.enum([
  "visits",
  "applications",
  "yandex_position",
  "google_position",
  "geo_visibility",
  "qualified_leads",
  "cpl_rub",
  "geo_index",
  "dialogs_count",
  "avg_response_sec",
]);

export const UpsertMetricSnapshotInputSchema = z.object({
  workspaceId: z.string().cuid(),
  metricKey: PilotMetricKeySchema,
  metricValue: z.number().finite().nonnegative(),
  recordedAt: z.date().optional(),
});

export const MetricSnapshotSeriesInputSchema = z.object({
  workspaceId: z.string().cuid(),
  metricKeys: z.array(PilotMetricKeySchema).min(1).max(10),
  from: z.date().optional(),
  to: z.date().optional(),
});

export const SaveConsentDocLinkSchema = z.object({
  docVersionId: z.string().cuid(),
  acceptedPrivacyPolicy: z.literal(true),
});
```

Правила контрактов:

- Серверный `sourceTag` назначает только enum `manual_cp` или `n8n_webhook`; клиент не отправляет произвольный source.
- `recordedAt` не может быть будущим больше чем на 5 минут относительно server-time.
- Для суммы/количества ключей metricValue не может быть отрицательным.
- Позиции Яндекс/Google ограничить диапазоном `1..100` для пилотного ввода.
- GEO-индекс ограничить диапазоном `0..100`.
- Для серии dashboard сервер группирует по `recordedAt` и возвращает только данные указанного workspace.

### Публичные legal-контракты

Статические страницы без API-контрактов или без `body`-mutation:

- `/legal/privacy`: идентификатор оператора, реквизиты/контакты, цели обработки ПДн, категории ПДн, правовые основания 152-ФЗ, срок хранения, права субъекта, Cookie/analytics, порядок отзыва согласия.
- `/legal/offer`: ст. 437 ГК РФ, предмет, порядок расчёта сметы, цена/Сроки только после подтверждения, акцепт, условия оплаты/возврата/ответственности, реквизиты исполнителя.
- Оба документа должны иметь активную `LegalDocVersion` перед go-live; номер/версию документа отобразить на странице.
- В формах используются непредзаполненные согласия и ссылки на актуальные `/legal/privacy` и `/legal/offer`.
- Частная информация/IP не должна попадать в public snapshot или публичный HTML отчёта.

### План спринта

1. `@AGENT_CONTENT_PLG`: подготовить точные тексты privacy/offer без маркетинговых преувеличений; разметить версию документа, реквизиты и дату вступления в силу.
2. `@AGENT_DB_AUTH`: добавить Zod-схемы и control-plane mutation для ручных MetricSnapshot; добавить RBAC/tenant checks и валидацию ключей/диапазонов; добавить нетяжёлый metrics webhook только если не нарушает Zero-Burn. Не менять Prisma-схему без MIGRATION_APPROVED.
3. `@AGENT_CLIENT_OPS`: утвердить набор пилотных KPI baltexx.ru и единицы измерения; фиксировать timezone, периодичность и owner ручного ввода.
4. `@AGENT_UX_UI`: сохранить замороженные токены; проектировать 4 KPI и график «Визиты + Заявки» в состоянии loading/empty/live/error, а таблицу позиций Я/G/GEO в mobile-режиме.
5. `@AGENT_FRONTEND`: реализовать форму ручного ввода в `/workspace/cp` и виджеты в `/workspace/dashboard`; не создавать отдельные CSS-токены или новую UI-библиотеку.
6. `@AGENT_SEO_GEO`: проверить noindex для workspace/legal по принятой SEO-политике, исключения из sitemap и llms.
7. `@AGENT_DEVOPS_SRE`: подготовить deployment checklist и hardening; не запускать тяжелые очереди, S3 или PDF-RAG.
8. `@AGENT_GATEKEEPER`: запустить независимую проверку и verdict; при REJECTED исправить максимум две итерации.

### Чеклист деплоя на VPS РФ

- Production env: обязательные `DATABASE_URL`, `AUTH_SECRET`, `CP_SESSION_SECRET`, `OWNER_TELEGRAM_ID`, `OWNER_EMAIL`, `BOT_TOKEN`, `FOUNDER_TELEGRAM_CHAT_ID`, `CRON_SECRET`, `PAYMENT_WEBHOOK_SECRET`, `S3_PUBLIC_ENDPOINT` только если включён разрешённый сервис.
- PostgreSQL/pgvector развёрнуты в РФ; port PostgreSQL не публикуется наружу; резервная копия БД и restore-доказательство подготовлены.
- Prisma: `prisma validate`/`prisma generate`; без `db push --accept-data-loss`; миграции применяются явно до старта или после преднастроенного backup и one-service/zero-downtime strategy.
- Сборка: Node 20, `npm ci`, typecheck, lint, tests, build и `npm run db:generate`.
- Secrets: не в git, не в action logs и не в deploy script/echo. CI получает только GitHub Secrets.
- Next.js/PM2: healthcheck `/api/health`, rollback previous `.next`, smoke после деплоя и остановка нового процесса при failure.
- Telegram: только production BOT_TOKEN/chat env, explicit network error handling, no PII in alert text.
- HTTPS/DNS: mit3.ru, WWW policy, TLS, firewall, SSH key-only, Nginx reverse proxy, HSTS как релизная policy.
- Мониторинг: `/api/health`, PostgreSQL, disk, memory, PM2/process, 5xx, Telegram/LLM kill-switch; backup alert.
- Private routes: `/workspace/*`, `/admin/*`, `/r/*` noindex + X-Robots-Tag + no sitemap/llms.
- Финальный smoke: `/`, `/constructor`, `/tools/geo-radar`, `/legal/privacy`, `/legal/offer`, `/workspace/dashboard`, `/workspace/cp`, `/api/health`.

### Критерии приёмки спринта

- `/legal/privacy` и `/legal/offer` доступны с актуальными версиями в БД и верным 152-ФЗ/ст. 437 ГК РФ контентом.
- Ввод consent не отправляется без активной PrivacyDoc; server journal сохраняет IP, UA, subject hash и acceptedAt.
- Пульт `/workspace/cp` позволяет owner вручную записать наборы MetricSnapshot для workspace без произвольного sourceTag.
- Dashboard для baltexx.ru показывает 4 KPI Метрики, график «Визиты + Заявки» и таблицу позиций Яндекс/Google/GEO в live/empty/error/loading состояниях.
- KPI, график и таблица используют замороженные Ultramarine-токены, tabular-nums и touch-target ≥44px.
- Нет destructive Prisma-migration или отклонений от existing 27 models/6 domain modules.
- VPS checklist проходит gatekeeper: секреты fail-closed, миграции не destructive, backup/rollback/healthcheck готовы.
- `npm run typecheck`, lint и тесты 27/27; при наличии новых tests total ≥27.
- `@AGENT_GATEKEEPER` выдаёт APPROVED или REJECTED с конкретными файлами/строками.

## [UI_SPEC_STATUS] (AGENT_UX_UI)

- Статус: DONE (спецификация)
- Задачи: legal pages, dashboard 4 KPI, chart, positions table, cp metrics form.
- Обновлён `.agents/UI_SPEC.md`: добавлена спецификация legal, dashboard и cp без изменения существующей P0-спецификации и замороженной палитры.

## [CONTENT_PLG_STATUS] (AGENT_CONTENT_PLG)

- Статус: DONE (актуальные редакции от 21.12.2026 подготовлены)
- Политика и оферта используют заполненные реквизиты НПД; неизвестные телефон, точный адрес и платёжные данные не выдумывались, а индивидуальные условия заказа отнесены к согласованной смете.
- Единые тексты и версии страниц/LegalDocVersion вынесены в `src/lib/legal-documents.ts`; предупреждения о черновике и placeholders удалены из опубликованных страниц.
- Создан `docs/legal/dashboard-glossary.md` с понятными предпринимателю названиями метрик; тексты не объявляются финально проверенными.

## [CLIENT_OPS_STATUS] (AGENT_CLIENT_OPS)

- Статус: DONE (проект данных и трек)
- Создан `docs/pilots/baltexx-pilot-operations.md`: синтетический payload для ручного ввода, правила верификации данных и трек роста T2–T3.
- Синтетические значения не являются фактическими данными baltexx.ru и запрещены к загрузке до сверки с источником.

## [BACKEND_AI_STATUS] (AGENT_DB_AUTH / AGENT_DEVOPS_SRE)

- Статус: PARTIAL — локальные тестовый и migration-baseline блокеры закрыты; production adoption ещё не выполнен
- DB/Auth: добавлены Zod-контракты, `cp.upsertMetricSnapshot` с серверным `manual_cp`, audit log и workspace authorization; dashboard отдаёт KPI, 30-дневную серию и позиции Яндекс/Google/GEO. Prisma-схема не менялась; baseline-миграция создана отдельно по запросу в DevOps-блоке.
- `tests/health.test.ts` обновлён под актуальный `/api/health`; полный `npm test` — 2/2 PASS. `npm run test:domain` — 32/32 PASS; `npm run typecheck` — PASS.
- Создана `prisma/migrations/20261220204212_baseline/migration.sql` из текущей Prisma-схемы; SQL совпадает с повторной генерацией и не содержит DROP-операций. `migration_lock.toml` использует PostgreSQL; `npx prisma validate` — PASS.
- `scripts/check-prisma-baseline.mjs` выполняет preflight: требует свежий верифицированный backup, проверяет отсутствие schema drift и конфликтующей записи в `_prisma_migrations`; после успешной проверки печатает точную однократную команду `npx prisma migrate resolve --applied 20261220204212_baseline`. Инструкция записана в `CONTRIBUTING.md`. Скрипт не запускался против рабочей/production-БД; `migrate resolve` и `migrate deploy` не выполнялись.
- VPS adoption остаётся операторским gate: если на VPS есть старая migration history (включая запись для удалённой из рабочего дерева `20261218151807_add_taxonomy_and_bundles`) или schema drift, preflight должен остановить процедуру; историю нельзя обходить blind resolve.
- DevOps: deploy workflow требует production env/secrets, backup до `migrate deploy`, сериализует выкладки и содержит rollback. Backup/restore и smoke test на VPS не выполнялись.
- Seed активирует `PRIVACY_POLICY_152FZ` версии `v1.1-152fz-2026-12-21`, синхронизирует `contentMd` с опубликованной страницей и деактивирует прежние версии того же типа. Seed не запускался против рабочей/production-БД; применить редакцию там ещё предстоит.
- Остальные пункты backend из спринта, включая webhook readiness, требуют отдельного выполнения/проверки.

## [FRONTEND_SEO_STATUS] (AGENT_FRONTEND / AGENT_SEO_GEO)

- Статус: PARTIAL — UI реализован; актуальные legal-редакции и реквизиты подготовлены, обновление действующей БД ожидает seed
- `/legal/privacy` и `/legal/offer` показывают редакции от 21.12.2026 с единым источником текста и реквизитов; placeholders и предупреждение о черновике удалены. Страницы сохраняют `noindex, nofollow` и исключение из sitemap/llms.
- Версия политики согласия в коде/seed — `v1.1-152fz-2026-12-21`; после применения seed server-side проверка согласия будет ссылаться на эту активную версию. Production DB не изменялась.
- Dashboard показывает 4 KPI, график визитов/заявок, таблицу Яндекс/Google/GEO и состояния Loading/Empty/Live/Error; на ширине `<768px` сетки остаются одноколоночными. Технические ключи не отображаются.
- Форма `/workspace/cp` подключена к `cp.upsertMetricSnapshot`, не отправляет `sourceTag`, валидирует диапазоны и дату, показывает pending/success/error и обновляет dashboard после записи.
- В `workspace.getDashboardState` добавлен серверный `canEditMetrics`; ссылка и форма доступны только SUPERADMIN-владельцу вне impersonation, согласно существующему control-plane gate.
- Проверки: `npm run typecheck`, Prettier check и `git diff --check` PASS; `any` в изменённых TSX не найден. Тесты UI не добавлялись — подходящего frontend test pattern нет.
- До production остаются обязательными: заполнить реквизиты/сроки хранения и активировать соответствующие `LegalDocVersion`; текущие legal-страницы намеренно показывают предупреждение о статусе черновика.

## [GATEKEEPER_VERDICT: PREVIOUS SPRINT] (AGENT_GATEKEEPER)

- Вердикт: APPROVED — Attempt 2/2; P1/P2-находки Attempt 1 закрыты.
- Circuit Breaker: 1 / 2 corrective-итераций использована.
- До production обязательно заполнить и активировать legal-документы, выполнить проверенный baseline preflight на VPS с backup/restore-доказательством и пройти production smoke test.
- Повторные команды, находки Attempt 1 и результаты Attempt 2: `.agents/REVIEW_REPORT.md`.

## [SEO_AEO_GEO_AUDIT_STATUS] (AGENT_SEO_GEO)

- Дата: 2026-12-20; вердикт: **BLOCKED** для предрелизного допуска.
- Только аудит исходников и безопасные pure-domain tests: production/local БД, HTTP endpoints, build и deploy не запускались. Tagged `PROJECT_BRIEF.md` прочитан при подготовке активного тикета: `../../#1 Описание проекта/1. Бриф/PROJECT_BRIEF.md`.
- `/llms.txt` и `/llms-full.txt` задают `text/plain; charset=utf-8`, `s-maxage=3600`, `stale-while-revalidate=86400` и `revalidate=3600` (`src/app/llms.txt/route.ts:5-27`, `src/app/llms-full.txt/route.ts:5-34`). HTTP-фактические заголовки/контент не проверялись, т.к. handlers читают БД. Ссылки формируются с буквальными `{...}` вместо интерполяции: `src/server/domain/seo-geo.ts:148-158`, `src/app/llms-full.txt/route.ts:24-25`; в `llms-full` ссылки на catalog/tools/cases также ведут на корень (`seo-geo.ts:139-143`). Это блокирует достоверность манифестов. Закрытые и legal URLs кодом не добавляются; privacy/offer имеют `noindex,nofollow` и отсутствуют в статическом sitemap/генераторе llms (`src/app/legal/privacy/page.tsx:155-158`, `src/app/legal/offer/page.tsx:182-185`).
- `src/app/robots.ts` и `src/app/robots.txt` отсутствуют: нет явной robots policy или sitemap declaration. `src/app/sitemap.ts:13-26` включает только `/`, `/constructor`, `/tools/geo-radar` и DB-страницы `PUBLISHED`; `/services` и `/solutions` пропущены. Sitemap формирует `/industries/${fullSlug}` (`:19-23`), однако `src/app/industries/[niche]/[solution]/page.tsx` отсутствует в текущем дереве (удалён в рабочей копии), поэтому эти URL не имеют локального page-handler.
- `/workspace/*` и `/r/*` middleware обычно маркирует `X-Robots-Tag: noindex, nofollow`; `/r/*` дополнительно `private, no-store` (`src/middleware.ts:51-76`, matcher `:82-84`), а report metadata также noindex (`src/app/r/[hash]/page.tsx:9-13`). Но `/admin/*` отсутствует в matcher, robots.txt нет; неавторизованный `/workspace` redirect уходит без X-Robots-Tag (`middleware.ts:61-65`). Поэтому гарантия исключения всего периметра не выполнена. Legal policy по текущему заданию соблюдена для страниц metadata/llms/sitemap.
- `DirectAnswerBox` — client component (`src/components/seo/DirectAnswerBox.tsx:1,17-27`); при стандартном Next SSR начальный HTML может содержать ответ, но компонент нигде не подключён к app pages (поиск по `src/app`, `src/components`). `/services` — только каталог (`src/app/services/page.tsx:7-11,33-80`); `/solutions/[slug]` не включает answer block или metadata/structured data (`src/app/solutions/[slug]/page.tsx:12-45`). Для pSEO page-handler отсутствует. Наличие 48 записей в БД не проверялось.
- `buildNichePageJsonLd` формирует объект `Service` + `FAQPage`, но не сериализует/встраивает его в страницу (`src/server/domain/seo-geo.ts:79-127`). `JsonLdGraph` сериализует безопасно и сам не client-only, но нигде не используется; canonical URL ошибочно содержит буквальное `{bundle.slug}` (`src/components/seo/JsonLdGraph.tsx:9-10,48-55`) и его graph не содержит FAQPage (`:12-46`). На текущих целевых страницах Schema.org не выводится; активных дублей не обнаружено, поскольку интеграций нет. Тест проверяет форму объекта, но не SSR HTML (`src/server/domain/seo-geo.test.ts:45-58`).
- Drip-Feed — частично scaffolded: есть `rolloutBatch`/статусы/причина hold в Prisma (`prisma/schema.prisma:318-337`), seed размечает batch по 15 и чувствительные ниши как HOLD (`prisma/seed.ts:167-187`), pure validator проверяет длину ответа, минимум 3 FAQ, чувствительные отрасли и stop-claims (`src/server/domain/seo-geo.ts:20-76`). Однако seed создаёт только один FAQ (`seed.ts:183-184`), а cron не вызывает validator и берёт любые `QUEUED`, публикуя до 15 за вызов без расписания/quality/compliance gate (`src/app/api/cron/drip-feed/route.ts:19-54`). Отсутствующий setting трактуется как enabled (`:22-24`), т.е. fail-open; в production незаданный `CRON_SECRET` возвращает 503 (`:7-16`). Реальный запуск cron не проверялся.
- IndexNow не подключён к публикации: имеется только GET `/api/indexnow-key`, отдающий `INDEXNOW_KEY` (`src/app/api/indexnow-key/route.ts:3-14`); нет вызова отправки URL, стандартного корневого key-file route, retry/error workflow или интеграции с cron. Production env validator не требует `INDEXNOW_KEY` (`scripts/lib/production-env.mjs:3-15`). Queue policy для SEO присутствует только как декларация (`src/server/workers/queues.ts:5,48-55`); worker/send/retry не реализованы. Не включать heavy queue в рамках Zero-Burn.
- Проверка: `npm run test:domain` — **32/32 PASS**; это unit tests pure functions, не подтверждение HTTP/SSR/DB/publishing. `npm test`, typecheck, lint, build и DB-команды не запускались.
- Production gates: исправить llms URL и добавить проверки приватных/legal путей; восстановить/проверить pSEO handler и sitemap destinations; добавить robots policy и гарантированное `/admin` noindex; подключить SSR DirectAnswer + валидируемый Service/FAQ JSON-LD и page metadata без дублей; fail-closed Drip-Feed с quality/compliance gate, явным расписанием/enablement, затем безопасной публикацией; настроить стандартную IndexNow key verification и URL submission с обработкой/retry; пройти HTTP/SSR smoke и отдельную DB-backed проверку после разрешённого deployment gate.

## [ACTIVE_TICKET: SEO_AEO_GEO_REMEDIATION] (APPROVED)

- Попытки этого тикета: **1 / 2**. Исторический Gatekeeper verdict предыдущего спринта выше не меняется.
- Командное покрытие: достаточно текущих ролей. `@AGENT_SEO_GEO` ведёт манифесты, robots/sitemap и SEO-контракты; `@AGENT_FRONTEND` — SSR страниц и JSON-LD; `@AGENT_AI_OPS` + `@AGENT_DB_AUTH` — Drip-Feed, persistence и IndexNow; `@AGENT_DEVOPS_SRE` — production env/cron конфигурация; `@AGENT_GATEKEEPER` — независимая проверка. Новый скил не нужен: `.agents/skills/skill-geo-aeo-dripfeed.md` напрямую покрывает SEO/AEO/GEO, QualityGate, Drip-Feed и IndexNow.
- Инварианты: соблюдать Zero-Burn — не подключать `pg-boss`, тяжёлые очереди или новые инфраструктурные сервисы; не возвращать отсутствующий `/industries/[niche]/[solution]` handler; не добавлять публичные URL, не имеющие реальных page handlers; приватные маршруты должны сохранять `X-Robots-Tag: noindex, nofollow` независимо от redirect/error/auth state.

### Объём реализации и контракты

1. **LLM-манифесты:** заменить все буквальные `{...}` и ссылки на корень на корректные абсолютные URL, собранные из единого доверенного canonical origin и актуальных slug-ов. В `/llms.txt` и `/llms-full.txt` перечислять только реальные публичные страницы; не включать `/workspace/*`, `/admin/*`, `/r/*`, legal и несуществующие pSEO destinations. Добавить domain-тесты на корректный URL, отсутствие `{`/`}` и исключение закрытых маршрутов.
2. **Robots + sitemap:** создать `src/app/robots.ts` с явными правилами crawl и ссылкой на canonical sitemap; расширить middleware matcher и noindex coverage для `/admin/*`, сохранив защиту `/workspace/*` и `/r/*`. В `src/app/sitemap.ts` включить реальные `/services` и `/solutions`, а dynamic solution URL формировать только из записей, разрешаемых существующим `/solutions/[slug]` handler. Удалить генерацию ссылок на отсутствующий industries/pSEO handler. Sitemap не является механизмом контроля доступа: для приватных маршрутов отдельно проверить response headers/metadata.
3. **SSR/AEO/Schema.org:** подключить ответный блок к реальным публичным страницам `/services` и `/solutions/[slug]` так, чтобы текст присутствовал в initial server-rendered HTML. На соответствующих страницах вывести валидный JSON-LD `Service` и `FAQPage`, с корректным canonical URL, фактическими вопросами/ответами и без дублей/неподтверждённых claims. Переиспользовать существующие SEO helpers/components, исправив некорректную интерполяцию URL; не создавать отдельный несуществующий pSEO маршрут.
4. **Fail-closed Drip-Feed + IndexNow:** публикация разрешена только при явно включённом enable flag, валидном cron secret, due schedule и успешном Quality/Compliance Gate. Отсутствующая конфигурация, ошибка проверки или невалидный контент должны оставить запись непубликованной с безопасным статусом/reason; использовать существующий validator и привести eligible seed FAQs в соответствие его требованиям. После успешной публикации отправлять только canonical публичный URL через IndexNow с проверяемым key location. Ошибки сети/неуспешный ответ должны быть явно зафиксированы и повторены ограниченно с backoff через durable state/cron; не терять статус ошибки и не добавлять тяжёлую очередь. При отсутствии валидного `INDEXNOW_KEY` не заявлять об успешной отправке.

### Приёмка и проверки

- Unit/domain tests покрывают URL/приватные исключения, robots/sitemap destination shaping, gate fail-closed (включая отсутствующие env/setting и невалидные данные), due schedule и IndexNow success/failure/retry.
- SSR/HTTP smoke подтверждает `robots.txt`, разрешимые URL sitemap, отсутствие закрытых путей в sitemap/LLM manifests, `X-Robots-Tag` на `/workspace/*`, `/admin/*`, `/r/*`, наличие DirectAnswer текста и JSON-LD `Service`/`FAQPage` в HTML публичных страниц.
- Проверить retry идемпотентность и отсутствие повторной публикации; production DB/deploy проверки выполнять только через отдельно разрешённый deployment gate.
- Выполнить целевые тесты, `npm run typecheck`, lint и относящиеся к изменению HTTP/SSR проверки; записать реальные команды и результаты перед Gatekeeper review. Готовность или локальная реализация не являются разрешением на production deploy.

## [SEO_AEO_GEO_IMPLEMENTATION_STATUS] (AGENT_SEO_GEO + AGENT_DB_AUTH)

- Статус: **CORRECTIVE_ITERATION_1_DONE; Gatekeeper Attempt 2 APPROVED**.
- `/llms.txt` и `/llms-full.txt` используют абсолютные canonical URLs без буквальных `{...}`; приватные/legal пути и отсутствующий industries handler не публикуются.
- Добавлены `src/app/robots.ts`, расширены sitemap для реальных `/services`, `/solutions` и активных bundle slugs, удалена генерация URL отсутствующего pSEO handler. Middleware ставит `X-Robots-Tag` и закрывает `/workspace`, `/admin`, `/r`, `/api`.
- Drip-Feed fail-closed: проверка CRON_SECRET/authorization выполняется до обращения к БД; публикация требует явного enabled setting, наступившего расписания, активного bundle и успешного Quality/Compliance Gate. Seed FAQ приведён к минимальному gate-контракту.
- IndexNow подключён после публикации, ключ проверяется и доступен стандартным `/{key}.txt` route. Сетевые/HTTP ошибки сохраняются в `WebhookEventLog`; retry ограничен пятью попытками с durable backoff state, без тяжёлой очереди. Prisma schema/migrations не менялись.
- Атомарный compare-and-set использует `updateMany` с `id + dripStatus: QUEUED`; в обработку и IndexNow попадают только строки с `count === 1`.
- Niche URL строится из `fullSlug` как однозначный сегмент `/solutions/{industry~bundle}`. Существующий `/solutions/[slug]` handler рендерит только `PUBLISHED`-запись после повторной проверки Quality Gate; опубликованные niche URL включены в sitemap.
- Валидатор принимает FAQ как `unknown`, проверяет структуру и отклоняет пустые/whitespace-вопросы и ответы после `trim()`.

## [FRONTEND_SEO_AEO_STATUS] (AGENT_FRONTEND)

- Статус: **CORRECTIVE_ITERATION_1_DONE; niche SSR-контент привязан к URL публикации, Gatekeeper Attempt 2 APPROVED**.
- На `/services` и `/solutions/[slug]` добавлены SSR `DirectAnswerBox`, canonical metadata и JSON-LD `WebPage`, `Service`, `FAQPage`; `JsonLdGraph` сериализует данные с защитой от выхода из script-контекста. Компоненты используют существующие frozen design tokens, `any` не добавлен.
- Frontend agent сообщил SSR smoke PASS: `/services` и `/solutions/ai-sales-system` вернули HTTP 200 с DirectAnswer, Service/FAQ JSON-LD и canonical URL. Production DB/IndexNow отправка не запускались.

### Проверки активного тикета

- `npm run typecheck` — **PASS**.
- `npm test` — **PASS, 3/3**.
- `npm run test:domain` — **PASS, 38/38**.
- `npm run lint` — **PASS** (Next.js сообщает о deprecation `next lint`, без lint errors/warnings).
- `npm run build` — **PASS**; build включает `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`, `/services` и `/solutions/[slug]`.
- `git diff --check` — **PASS**.
- Добавлены тесты CAS-конкуренции + SSR содержания отправленного URL в `tests/drip-feed-publication.test.ts`; обновлены проверки пустых FAQ и построения niche URL в `src/server/domain/seo-geo.test.ts`.
- Gatekeeper Attempt 2/2 подтвердил закрытие трёх находок Attempt 1: PASS. Отдельный разрешённый production/DB smoke остаётся отдельным gate; живые вызовы IndexNow не выполнялись.

## [GATEKEEPER_VERDICT: SEO_AEO_GEO — Attempt 1] (AGENT_GATEKEEPER)

- Вердикт: **REJECTED — Attempt 1/2**. Два P1 и один P2 блокируют приёмку; использована 1 из 2 corrective-итераций текущего тикета. Исходный код во время аудита не редактировался.
- **P1 — Неатомарная публикация кандидатов:** `src/app/api/cron/drip-feed/route.ts:53-55` выбирает `QUEUED` записи, а `:108-117` без compare-and-set обновляет их до `PUBLISHED` и добавляет URL к отправке. Два одновременно авторизованных cron запроса могут обработать одни записи и отправить дубли. Требуется атомарный claim/conditional update и отправка только для записей, успешно захваченных этим запуском.
- **P1 — Публикуемый URL не соответствует niche-досье:** `src/app/api/cron/drip-feed/route.ts:108-117` помечает `NicheSolutionPage` как `PUBLISHED`, но отправляет `/solutions/${bundle.slug}`; существующий `src/app/solutions/[slug]/page.tsx:40-54` загружает только `ServiceBundle` и не рендерит niche-запись по `fullSlug`. В результате в IndexNow уходит существующий, но не соответствующий проверенному Quality Gate контенту URL. До появления реального handler/рендеринга niche-содержимого такие записи нельзя считать опубликованными или отправлять; если публикация связывается с bundle route, содержимое должно соответствовать именно этой странице.
- **P2 — Quality Gate пропускает пустые FAQ:** `src/app/api/cron/drip-feed/route.ts:73-87` проверяет типы q/a, но принимает пустые и whitespace-строки; `src/server/domain/seo-geo.ts:151-153` проверяет только количество FAQ. Три пустых элемента проходят gate и могут попасть в FAQPage JSON-LD. Требуется проверять trim/non-empty для каждого вопроса и ответа и отправлять невалидные данные в hold.
- Логику URL/robots/sitemap, SSR DirectAnswer/JSON-LD, auth/schedule/quality gate и retry/backoff необходимо повторно проверить после исправлений. Подробный отчёт и результаты проверок — `.agents/REVIEW_REPORT.md`.

## [GATEKEEPER_VERDICT: SEO_AEO_GEO — Attempt 2] (AGENT_GATEKEEPER)

- Вердикт: **APPROVED**. Все три находки Attempt 1 закрыты; одна corrective-итерация из двух использована.
- CAS на `id + dripStatus: QUEUED` допускает только один успешный переход и отправку URL; параллельный cron-тест подтверждает одну публикацию и один вызов IndexNow.
- Canonical niche URL одинаков в cron, sitemap и существующем `/solutions/[slug]` handler; handler SSR-рендерит проверенные DirectAnswer/FAQ и JSON-LD для той же записи.
- Quality Gate отклоняет FAQ с пустым/whitespace вопросом или ответом после `trim()` и переводит запись в `GUARDRAIL_HOLD`.
- Проверки: `npm run typecheck` — PASS; `npm run lint` — PASS (предупреждение о deprecation `next lint`); `npm test` — PASS 3/3; `npm run test:domain` — PASS 38/38.
- Production DB, VPS и live IndexNow submission не проверялись. Вердикт относится к исходникам/локальным тестам и не разрешает production deployment.

## [CI_BUILD_CHECK_STATUS] (AGENT_DEVOPS_SRE)

- CI fix в `.github/workflows/ci-check.yml` committed и pushed в `release/mvp-v1.0`: `4c9cf90`.
- `build-check` использует ephemeral `pgvector/pgvector:pg16` и фиксированный CI-only `DATABASE_URL`; секрет БД не применяется.
- До `next build` job выполняет `prisma migrate deploy` и `prisma db seed`, чтобы prerender получал реальные таблицы и seed-данные.
- Локально: typecheck PASS, `npm test` 5/5, `npm run test:domain` 38/38, Prisma validate и Prettier PASS.
- GitHub Actions run `50683653299` / job `build-check` — **PASS**, включая миграцию, seed и `next build`.

## [GATEKEEPER_VERDICT: CI_BUILD_CHECK] (AGENT_GATEKEEPER)

- Вердикт: **APPROVED**. Ошибка CI воспроизведена по логу; инфраструктура сборки привязана к отдельной PostgreSQL 16 с pgvector, не к внешнему `DATABASE_URL`.
- Порядок `migrate deploy` → `db seed` → `next build` подтверждён успешным GitHub Actions job `50683653299`.
- Ветка `release/mvp-v1.0`, commit `4c9cf90`; production DB/VPS не затрагивались.

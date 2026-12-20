# MIT3.RU — AI-КОМАНДА РАЗРАБОТКИ И РОСТА (v1.0)
**Режим проекта:** Brownfield Production Stabilization (Этапы 1–3 Роадмапа от 20.12.2026)
**Стек:** Next.js 15 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui, Zustand, tRPC v11, Prisma v6, PostgreSQL 16 + pgvector.

## НЕРУШИМЫЕ ИНВАРИАНТЫ ПРОЕКТА (READ FIRST)
1. **Дизайн-система v4.2/v4.3 ЗАМОРОЖЕНА:** Палитра «Ультрамарин», WCAG 2.2 AA/AAA, Apple HIG. Запрещено придумывать новые темы, цвета или переделывать UI-кит.
2. **Zero-Burn Policy:** Тяжёлые очереди (`pg-boss`), S3 и векторный парсинг PDF заблокированы до Этапа 4. Данные Метрики/Вебмастера на текущем этапе идут через форму в `/workspace/cp` или вебхук `/api/webhooks/metrics`.
3. **Фокус релиза (Этапы 1–3):**
   - Лидогенерация: `/tools/geo-radar` -> `/r/[hash]` -> алерт в Telegram (`BOT_TOKEN`) + `/constructor` (подсказка бандла >= 70%).
   - Удержание: `/workspace/dashboard` + быстрый пульт `/workspace/cp` под пилот `baltexx.ru`.
   - Периметр РФ: `/legal/privacy`, `/legal/offer`, логирование согласий 152-ФЗ, ноль dev-фолбэков секретов.
4. **Предохранитель (Circuit Breaker):** Максимум 2 итерации исправлений после `REJECTED` от `AGENT_GATEKEEPER`. При повторном провале — стоп и запись в `.agents/BLOCKERS.md`.

## КАК ВЫЗЫВАТЬ АГЕНТОВ
Обращайся по тегу `@AGENT_<NAME>`. Перед работой агент обязан прочитать свой файл в `.agents/roles/`, `.agents/CURRENT_TASK.md` и указанные там `.agents/skills/*.md`.

- `@AGENT_ARCHITECT` — Декомпозиция, схемы данных, Zod/TS-контракты (`docs/*`, `src/contracts/*`, `.agents/CURRENT_TASK.md`)
- `@AGENT_UX_UI` — Компоновка экранов из готовых токенов и UX-копирайтинг (`.agents/UI_SPEC.md`)
- `@AGENT_FRONTEND` — Верстка Next.js 15 / React 19 / Tailwind v4 / Zustand (`src/app/*`, `src/components/*`, `src/stores/*`)
- `@AGENT_DB_AUTH` — Prisma, tRPC, Auth, 152-ФЗ, вебхуки, защита секретов (`prisma/*`, `src/server/trpc/*`, `src/middleware.ts`, `src/app/api/*`)
- `@AGENT_AI_OPS` — GEO-Радар, FinOps-лимиты LLM, Telegram-уведомления, n8n (`src/server/services/ai/*`, `src/server/services/geo-radar/*`, `n8n/*`)
- `@AGENT_SEO_GEO` — `/llms.txt`, JSON-LD, `DirectAnswerBox`, `sitemap.ts`, `Drip-Feed` (`src/app/sitemap.ts`, `src/app/llms.txt/*`, `src/lib/seo/*`)
- `@AGENT_GATEKEEPER` — Аудит кода, безопасности, тестов (23/23) и `UI_SPEC.md` (Read-Only + `.agents/REVIEW_REPORT.md`)
- `@AGENT_CONTENT_PLG` — Тексты `/legal/*`, перевод техно-жаргона на язык бизнеса, кейс `baltexx.ru`
- `@AGENT_CLIENT_OPS` — Данные пилота `baltexx.ru`, трек роста T2–T3, скрипты отработки лидов из Telegram

- @AGENT_DEVOPS_SRE — Деплой на VPS РФ, Docker, CI/CD, бэкапы БД и мониторинг (Dockerfile*, docker-compose*, scripts/*, .github/workflows/*)

## ПРАВИЛО ПРОВЕРКИ КОМАНДЫ
Перед запуском любого тикета @AGENT_ARCHITECT проверяет, покрыты ли все затрагиваемые файлы и компетенции текущими 10 агентами и скилами. Если есть пробел — предлагает добавить узкий скил или роль до начала разработки.

# Полная Информационная Архитектура платформы mit3.ru (v4.1 — Палитра Ультрамарин)

**Контекст:** Next.js 15.5 App Router, React 19, TypeScript (strict), Tailwind CSS v4, Prisma 6, PostgreSQL 16 + pgvector, Zustand | **Дизайн-система:** v4.3 (Apple HIG iOS 26 / macOS Tahoe 26 + Палитра Ультрамарин `#071039` — `#E6EDFD`).

---

## 1. Трёхконтурная концепция и Визуальная система Ультрамарин
1. **Контур А — Открытая трафиковая и PLG-витрина (`/`):** Светлая тема по умолчанию строится на воздушном ультрамариновом холсте `#F4F7FE` с чистыми белыми карточками `#FFFFFF`, глубокой типографикой `#071039` и акцентными кнопками брендового ультрамарина `#2E5DE6`. Плавающие панели iOS 26 (`FloatingPillTabBar`, `SearchIsland`, `ScrollEdgeHeader`) используют материал `liquid-glass` на базе ледяного ультрамарина `rgba(230, 237, 253, 0.78)`.
2. **Контур Б — Закрытый кабинет клиента (`/workspace/*`):** Переключатель `Mode Switcher` (`[ Каталог ] <-> [ Кабинет ]`) в левом стеклянном сайдбаре (`72px <-> 240px`). Матрица состояний `LEAD_PRE_SALE` -> `ACTIVE_DELIVERY` -> `LIVE_ANALYTICS`, выставление счёта НПД/ИП (`workspace.createProjectAndInvoice`), симулятор оплаты и загрузка PDF-прайсов в `pgvector`.
3. **Контур В — Скрытый Пульт владельца (`/workspace/cp/*`):** Стелс-периметр `HTTP 404` без редиректа при отсутствии Step-Up cookie (код из Telegram-бота `BOT_TOKEN`). Режим `Management by Exception` (`<= 30–60 мин/день`): шкала лимита НПД `2 400 000 ₽` (отсечка `80%` = `1 920 000 ₽`), контроль дневного лимита LLM `1 500 ₽/сутки` и тумблер `НПД <-> ИП` с превью `Dry-Run Diff`.

---

## 2. Карта разделов 3 контуров (Сводка маршрутов)
- **Контур А (Публичный):** `/` (Главная витрина с UX-квалификатором `T1–T4` / `I0–I3`), `/solutions` и `/solutions/[slug]` (8 пакетов `bnd_001–008`), `/services` и `/constructor` (105 юнитов L1–L4 с дедупликацией и `Upgrade Credit` 50%), `/industries` и `/industries/[industry]/[solution]` (pSEO + `Compliance Guardrail` 38-ФЗ), `/tools/geo-radar` (чекер видимости в Алисе/Яндекс Нейро/ChatGPT), `/media` (кейсы с графиками `#AFC5F8` -> `#2E5DE6`), `/r/[hash]` (публичный снимок сметы без ПДн).
- **Контур Б (Кабинет клиента):** `/workspace/dashboard` (KPI, счета и симулятор оплаты), `/workspace/roadmap` (рост `T1->T4` и апселл), `/workspace/projects` (этапы SLA и артефакты), `/workspace/knowledge` (загрузка PDF в RAG `pgvector`), `/workspace/billing` (счета НПД 4%/6% или ИП УПД), `/workspace/settings` (профиль и роли `OWNER | MARKETER | ACCOUNTANT`).
- **Контур В (Мастер-панель владельца):** `/workspace/cp/dashboard` (Пульт дня), `/workspace/cp/orders` (лиды с `PrivacyMaskedPhone` и `Undo Toast`), `/workspace/cp/projects` (`Read-Only Impersonation`), `/workspace/cp/seo-engine` (`Drip-Feed`, IndexNow, модерация 38-ФЗ), `/workspace/cp/catalog` (табличный редактор цен с `Dry-Run Diff`), `/workspace/cp/ai-ops` (чанкинг PDF, промпты и `Kill-Switches`), `/workspace/cp/billing` (финансы, вебхуки ЮKassa/СБП, налоговый тумблер).

---

## 3. Спецификация обновлений в Документах 1–4 под палитру Ультрамарин (v4.3)
- **Ссылки на цвета в компонентах:** Все упоминания старых цветов (`#0066CC`, `#2997FF`, `#0E0E11`, `#F5F5F7`) заменены на ультрамариновую палитру (`#2E5DE6` в Light, `#6E92F2` в Dark/OLED, холст `#F4F7FE` в Light и `#071039` в Dark, плавающие капсулы `#E6EDFD` в Light и `#0F2270` в Dark).
- **Алиасы Tailwind v4:** Доступны прямые утилиты шкалы `bg-ultramarine-900`, `text-ultramarine-600`, `border-ultramarine-200`, но в продуктовом коде по-прежнему используются семантические токены (`bg-surface-card`, `text-text-primary`, `bg-accent-primary`, `liquid-glass`).
- **Проверка синхронизации:** Скрипт `src/styles/design-tokens.css` полностью синхронизирован со стандартом `mit3_design_system_ux_standard_v4_3.md` и архитектурой `mit3_full_information_architecture_v4_1.md`.

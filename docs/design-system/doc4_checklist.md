
---

# ДОКУМЕНТ 4. КОНТРОЛЬНЫЙ ЧЕК-ЛИСТ ВНЕДРЕНИЯ И ПОРЯДОК СБОРКИ

## Этап 1. Базовый слой и Навигация (Контуры А, Б, В)
- [ ] Проверить подключение `src/styles/design-tokens.css`, `src/types/design-system.ts`, `ThemeBootScript` в `src/app/layout.tsx` и правил ESLint в `eslint.config.js`.
- [ ] Реализовать `ThemeSwitcher` и проверить отсутствие FOUC в режимах `light`, `dark`, `oled` и `system`.
- [ ] Собрать `AppShell`, `FloatingPillTabBar` + `SearchIsland`, `NavigationRail`, `ScrollEdgeHeader` и `CommandPalette` (`Cmd+K`), проверив `CLS = 0` и отсутствие `useMediaQuery` в критическом DOM.
- [ ] Подключить глобальный слушатель `window.visualViewport` для обновления `--ds-vv-offset-bottom` и рендер `SystemNotificationStack`.

## Этап 2. Витрина и Конструктор смет (Контур А)
- [ ] Реализовать `QualifierPills` (перевод `T1–T4` и `I0–I3`) и `CategoryNavL1L2` с `horizontal-scroll-safe` и горизонтальным скроллом колесом мыши на десктопе.
- [ ] Реализовать `ServiceUnitCard` со всеми 4 статусами (`available`, `selected`, `included-in-bundle`, `auto-prerequisite` для CRM `itm_00007`) и `BundleRecommendationBanner` (`>= 70%`).
- [ ] Реализовать `EstimateSummaryDrawer` (адаптация для 5 классов экранов + `@media print`), `LeadCheckoutSheet` (152-ФЗ, нормализация `+7`) и `AiDemoSandbox`.
- [ ] Подключить маршруты `/`, `/solutions`, `/solutions/[slug]`, `/services`, `/constructor`, `/tools/geo-radar`, `/r/[hash]`.

## Этап 3. Кабинет клиента и Пульт владельца (Контуры Б и В)
- [ ] Собрать `DashboardStateMatrix` в `/workspace/dashboard` (`LEAD_PRE_SALE` -> `ACTIVE_DELIVERY` -> `LIVE_ANALYTICS`).
- [ ] Реализовать `InvoiceAndPaymentSimulatorCard` (вызов `workspace.createProjectAndInvoice` и кнопка симуляции оплаты для триггера ACID-провижининга).
- [ ] Реализовать `RagKnowledgeUploader` для загрузки PDF-прайсов и отслеживания чанкинга в `pgvector`.
- [ ] Собрать экран `/workspace/cp`: `NpdLimitGauge`, `TaxModeSwitchWithDryRun` (с таблицей `Dry-Run Diff`), `ActionQueueCard` и `KillSwitchPanel`.

## Этап 4. Финальная верификация перед коммитом
- [ ] Прогнать сборку и проверки: `npx tsc --noEmit && npm run lint && npm test && npm run build`.
- [ ] Проверить закрытый стенд `/styleguide` во всех 3 темах и режиме `@media print`.

# PRODUCTION ARCHITECTURE & ENGINEERING STANDARD
## Дизайн-система и Кроссплатформенный UX-стандарт (v4.3 — Apple HIG iOS 26 / macOS Tahoe 26 + Палитра Ультрамарин) — mit3.ru

**Репозиторий:** Spectr1962/mit3 | **Дата:** 19 декабря 2026 г. | **Стек:** Next.js 15.5 (App Router), React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui, Zustand, Serwist PWA

> **Single Source of Truth (v4.3):** Полная инженерная спецификация PWA-платформы **mit3.ru**, переведённая на фирменную 7-ступенчатую палитру **«Ультрамарин»** (`#071039`, `#0F2270`, `#1A3BB0`, `#2E5DE6`, `#6E92F2`, `#AFC5F8`, `#E6EDFD`) с сохранением языка **Apple HIG (iOS 26 / macOS Tahoe 26 Liquid Glass)**, разделения слоёв (`No Glass-on-Content`) и контрастности **WCAG 2.2 AA/AAA**.

---

## РАЗДЕЛ 1. ПАЛИТРА «УЛЬТРАМАРИН», ВИЗУАЛЬНАЯ ДНК LIQUID GLASS И ТОКЕНЫ

### 1.1. Фирменная шкала оттенков «Ультрамарин» (7 тонов)
- **ultramarine-900 (`#071039`):** Глубокий ночной индиго — холст `surface-base` в Dark Mode, карточки `surface-card` в Pure OLED, основной текст `text-primary` и заголовки в Light Mode (контраст на `#E6EDFD` = `15.67:1`, WCAG AAA).
- **ultramarine-800 (`#0F2270`):** Королевский тёмно-синий — приподнятые слои `surface-elevated` и основа плавающих капсул `liquid-glass` в Dark/OLED.
- **ultramarine-700 (`#1A3BB0`):** Глубокий ультрамарин — состояние наведения `accent-hover`, вторичный текст `text-secondary` в Light Mode, серия `chart-before` в Dark/OLED.
- **ultramarine-600 (`#2E5DE6`):** Основной брендовый ультрамарин — главные кнопки `accent-primary`, активные вкладки и чипсы в Light Mode (контраст белого текста = `5.49:1`, WCAG AA), серия `chart-after` в Light.
- **ultramarine-400 (`#6E92F2`):** Светящийся ультрамарин — основной акцент `accent-primary` в Dark/OLED (контраст на `#071039` = `6.18:1`, WCAG AA) и интерактивные рамки `border-strong`.
- **ultramarine-200 (`#AFC5F8`):** Небесно-ультрамариновый — вторичный текст `text-secondary` в Dark/OLED (контраст = `10.65:1`, WCAG AAA), зеркальный блик `glass-specular` и серия `chart-before` в Light.
- **ultramarine-50 (`#E6EDFD`):** Ледяной ультрамарин — приподнятые плашки `surface-elevated` и подложка `liquid-glass` в Light Mode, основной текст `text-primary` в Dark Mode.

### 1.2. Система тем и Elevation Surface Ladder (v4.3)
Поддерживаются **3 экранные темы** (`Light`, `Elevated Dark`, `Pure OLED Black`), системный фолбэк (`prefers-color-scheme: dark`), режим пониженной прозрачности (`prefers-reduced-transparency`), режим высокой контрастности (`forced-colors: active`) и печатный режим (`Print Light`):

| Уровень слоя | Назначение в UI | Light Mode | Elevated Dark | Pure OLED Black |
| :--- | :--- | :--- | :--- | :--- |
| **Level 0 (`surface-base`)** | Холст страницы (`<body>`, контентный слой) | `#F4F7FE` | `#071039` | `#000000` |
| **Level 1 (`surface-card`)** | Непрозрачные карточки юнитов L4, бандлов | `#FFFFFF` | `#0C184D` | `#071039` |
| **Level 2 (`surface-elevated`)** | Активные табы, степперы, инпуты | `#E6EDFD` | `#0F2270` | `#0F2270` |
| **Level 3 (`surface-overlay`)** | `ResponsiveSheet`, `Popover`, `Cmd+K` | `#FFFFFF` | `#142B8A` | `#1A3BB0` |
| **Level 4 (`surface-glass`)** | Материал **Liquid Glass** (строго навигация) | `rgba(230,237,253,0.78)` | `rgba(15,34,112,0.78)` | `rgba(7,16,57,0.84)` |
| **Glass Specular Rim** | Зеркальный блик кромки Liquid Glass (`1px`) | `rgba(255,255,255,0.90)` | `rgba(175,197,248,0.28)` | `rgba(175,197,248,0.32)` |
| **Accent Primary** | Главные кнопки CTA, активные чипсы | `#2E5DE6` | `#6E92F2` | `#6E92F2` |
| **Accent Hover** | Состояние наведения и фокуса CTA | `#1A3BB0` | `#AFC5F8` | `#AFC5F8` |

### 1.3. Правила Liquid Glass, Концентричности и Типографики
- **Liquid Glass Layer Separation:** Материал `liquid-glass` (`backdrop-filter: blur(24px) saturate(190%)`) разрешён **исключительно** для плавающей навигации (`FloatingPillTabBar`, `SearchIsland`, `ScrollEdgeHeader`, `FloatingSummaryBar`, `NavigationRail`). Карточки списков (до 105 юнитов L4) рендерятся на непрозрачном `bg-surface-card` с `content-visibility: auto`. Запрещён `No Glass-on-Glass`.
- **Концентричность и капсулы:** Плавающие панели используют `rounded-full` (`9999px`). Карточки подчиняются формуле $R_{\text{outer}} (22\text{px}) = R_{\text{inner}} (10\text{px}) + \text{Padding} (12\text{px})$.
- **Типографика и Haptics:** Базовый текст `1rem` (`16px`), цифры цен и KPI — строго `tabular-price`, длинные слова в капсульном Tab Bar («Конструктор») — `text-[0.6875rem] tracking-[-0.01em]`. Иконки `Lucide Icons` с единым `strokeWidth={1.75}`.

---

## РАЗДЕЛ 2. SSR, СЛОИ, МУЛЬТИПЛАТФОРМЕННАЯ МАТРИЦА И КОМПЛАЕНС

### 2.1. Zero-FOUC, Z-Index и Клавиатура iOS 26
- **Anti-FOUC (`ThemeBootScript`):** Синхронный скрипт в `<head>` с `try/catch` (защита от `SecurityError` в приватном режиме Safari) резолвит `light` / `dark` / `oled` / `system` до гидратации React 19. Переключение вёрстки — строго CSS-брейкпоинтами Tailwind (вызов `useMediaQuery` в критическом DOM запрещён правилом ESLint).
- **Шкала Z-Index:** `--z-base: 0`, `--z-sticky: 20`, `--z-navigation: 40`, `--z-floating: 45`, `--z-sheet-backdrop: 60`, `--z-sheet-content: 65`, `--z-popover: 75`, `--z-command: 85`, `--z-toast: 95`.
- **Виртуальная клавиатура:** Слушатель `window.visualViewport` обновляет `--ds-vv-offset-bottom`, поднимая `.ds-toast-viewport` над открытой клавиатурой и скрывая `FloatingPillTabBar` при фокусе в `<input>`.

### 2.2. Матрица 5 классов экранов × 4 режимов плотности
- **5 классов экранов:**
  1. `Smartphones Portrait (360–430px)`: `FloatingPillTabBar` + круглый `SearchIsland` + сворачиваемый `FloatingSummaryBar` + `Bottom Sheet` (`50% / 92%`).
  2. `Smartphones Landscape (568–932px, h < 450px)`: Ужатая капсула навигации `40px` + сумма сметы в шапке.
  3. `Foldables & Small Tablets (600–767px)`: Центрированная капсула Tab Bar `max-w-lg mx-auto` + 2 колонки карточек.
  4. `Tablets iPadOS 26 (768–1024px)`: Левый стеклянный `NavigationRail` (`72px / 220px`) + `Master-Detail` (`60% / 40%`).
  5. `Desktop & Wide 4K macOS Tahoe 26 (1280–1920px+)`: Контейнер `max-w-[1440px]`, прозрачный `ScrollEdgeHeader`, `Cmd+K` и трёхзонный Конструктор с горизонтальным скроллом ленты L2 колесом мыши.
- **4 режима плотности:** `storefront` (витрина `/`, `/solutions`), `editorial` (статьи `/media` с графиками `--ds-chart-before: #AFC5F8` -> `--ds-chart-after: #2E5DE6`), `compact` (реестры `/workspace/cp/orders` с `PrivacyMaskedPhone` и 5-секундным `Undo Toast`), `print` (`@media print` на белом листе `#FFFFFF` с текстом `#071039` и QR-кодом).

### 2.3. Доменные правила и Governance
- **Дедупликация и Зависимости:** При добавлении пакета входящие юниты L4 получают `included-in-bundle` (`wasSelectedBeforeBundle` сохраняется для отката). При `I0_Zero` автодобавляется CRM (`itm_00007`) с иконкой `Lock` и тогглом «У меня уже есть CRM».
- **Комплаенс РФ:** 152-ФЗ (раздельные чекбоксы ПДн/рассылка, очистка `/r/[hash]`), 38-ФЗ (фильтр медицины/права), ст. 437 ГК РФ, налоговый контур НПД (4%/6%, лимит `2 400 000 ₽`, порог `80%` = `1 920 000 ₽`) и тумблер на ИП + УПД через `Dry-Run Diff`.
- **Верификация перед коммитом:** `npx tsc --noEmit && npm run lint && npm test && npm run build`.

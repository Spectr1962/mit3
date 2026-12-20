# ДОКУМЕНТ 1. РЕЕСТР ПЕРЕИСПОЛЬЗУЕМЫХ UI-КОМПОНЕНТОВ (UI KIT & COMPONENT API) — mit3.ru

**Стандарт:** Design System v4.2 (Apple HIG iOS 26 / macOS Tahoe 26)
**Стек:** Next.js 15.5, React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui, Lucide Icons (strokeWidth=1.75), Zustand.

---

## БЛОК 1. НАВИГАЦИОННЫЙ КАРКАС (LIQUID GLASS LAYER)

### 1.1. AppShell
- **Назначение:** Сквозной каркас приложения для Контуров А (витрина), Б (кабинет клиента) и В (пульт владельца) с жёстким резервированием высоты панелей (CLS = 0) и управлением режимом плотности (DensityMode).
- **TypeScript API:**

```ts
import type { ReactNode } from "react";
import type { DensityMode } from "@/types/design-system";

export type AppContour = "public-storefront" | "client-workspace" | "owner-cp";

export interface AppShellProps {
  readonly contour: AppContour;
  readonly density?: DensityMode;
  readonly children: ReactNode;
  readonly rightPanel?: ReactNode;
  readonly hasActiveEstimate?: boolean;
}
```

- **Визуальная анатомия и токены:**
  - Холст: `bg-surface-base text-text-primary min-h-dvh`. Атрибут `data-density={density}` на `<main>`.
  - Нижний отступ контента на мобильных: `pb-[calc(var(--ds-tab-bar-h)+var(--ds-summary-bar-h)+1.5rem+env(safe-area-inset-bottom))]` при `hasActiveEstimate === true`.
  - Контейнер десктопа: `max-w-[1440px] mx-auto px-4 md:px-6 xl:px-8`.
- **Поведение на 5 классах экранов (строго CSS-брейкпоинты):**
  - `360–430px` (Portrait): Верхний `ScrollEdgeHeader` (`md:hidden`) + нижний `FloatingPillTabBar` (`md:hidden`).
  - `568–932px` (Landscape, `max-h-[450px]`): Ужатая капсула навигации `h-10`.
  - `600–767px` (Foldables): Центрированная капсула Tab Bar `max-w-lg mx-auto`.
  - `768–1024px` (iPadOS): Скрытие нижнего Tab Bar (`md:hidden`), показ левого `NavigationRail` (`hidden md:flex lg:hidden`) + двухколоночный `Master-Detail` (`60% / 40%`).
  - `1280–1920px+` (macOS Tahoe): Верхний `ScrollEdgeHeader` (`hidden lg:flex`) с `CommandPalette` (`Cmd+K`) и 3-зонная сетка.
- **Haptic & A11y:** Ссылка быстрого перехода `<a href="#main-content" className="sr-only focus:not-sr-only">` первой в DOM.

### 1.2. FloatingPillTabBar + SearchIsland
- **Назначение:** Плавающая капсульная навигация iOS 26 с отделённым круглым островом поиска для смартфонов.
- **TypeScript API:**

```ts
export interface NavTabItem {
  readonly id: "showcase" | "solutions" | "constructor" | "media" | "cabinet";
  readonly label: string;
  readonly href: string;
  readonly iconName: "Sparkles" | "Layers" | "SlidersHorizontal" | "BookOpen" | "User";
  readonly badgeCount?: number;
}

export interface FloatingPillTabBarProps {
  readonly items: readonly NavTabItem[];
  readonly activeTabId: NavTabItem["id"];
  readonly isCollapsedOnScroll: boolean;
  readonly isKeyboardOpen: boolean;
  readonly onOpenSearch: () => void;
}
```

- **Визуальная анатомия и токены:**
  - Слой: `fixed bottom-[calc(0.5rem+env(safe-area-inset-bottom))] inset-x-4 z-(--z-navigation) flex items-center gap-2.5 md:hidden`.
  - Обе капсулы используют `@utility liquid-glass` (`rounded-full`).
  - Левая капсула (вкладки): `flex-1 min-h-(--ds-tab-bar-h) px-2 flex items-center justify-around`. Активный пилл внутри: `bg-surface-elevated text-accent-primary rounded-full` (строго без повторного `backdrop-filter` — правило `No Glass-on-Glass`). Текст вкладок: `text-[0.6875rem] tracking-[-0.01em] truncate`.
  - Правый остров поиска (`SearchIsland`): круглая кнопка `size-(--ds-tab-bar-h) shrink-0 rounded-full liquid-glass flex items-center justify-center touch-target` с иконкой `Search` (`20px`).
- **Поведение на экранах:** При скролле вниз левая капсула сжимается до компактной пилюли с активной вкладкой; при открытии виртуальной клавиатуры скрывается через `translate-y-24 opacity-0 pointer-events-none`.
- **Haptic & A11y:** `useHaptic("light")` при переключении вкладки; `<nav aria-label="Основная навигация">`, активная ссылка помечена `aria-current="page"`.

### 1.3. NavigationRail, ScrollEdgeHeader и CommandPalette
- **Назначение:** Адаптивная навигация для iPadOS 26 (`NavigationRail`) и macOS Tahoe 26 (`ScrollEdgeHeader` + `Cmd+K`).
- **TypeScript API:**

```ts
export interface CommandPaletteItem {
  readonly id: string;
  readonly group: "services" | "bundles" | "industries" | "actions";
  readonly title: string;
  readonly subtitle?: string;
  readonly priceLabel?: string;
  readonly href?: string;
  readonly onSelect?: () => void;
}

export interface DesktopNavigationProps {
  readonly items: readonly NavTabItem[];
  readonly activePath: string;
  readonly commandItems: readonly CommandPaletteItem[];
  readonly estimateTotalRub: number;
  readonly estimateCount: number;
}
```

- **Визуальная анатомия и токены:**
  - `NavigationRail` (`hidden md:flex lg:hidden`): `fixed left-3 inset-y-3 w-[4.5rem] xl:w-[13.75rem] rounded-(--radius-sheet) liquid-glass z-(--z-navigation) p-3 flex-col justify-between`.
  - `ScrollEdgeHeader` (`sticky top-0 z-(--z-navigation) h-(--ds-top-bar-h) liquid-glass border-b border-border-hairline`): логотип `mit3`, капсульный переключатель разделов (`bg-surface-elevated/70 p-1 rounded-full`), триггер `Spotlight` (`Cmd+K`) и `ThemeSwitcher`.
  - `CommandPalette`: рендерится поверх `z-(--z-command)` с подложкой `bg-surface-overlay rounded-(--radius-sheet) border border-border-hairline max-w-xl w-full`.
- **Haptic & A11y:** Перехват `Meta+K` / `Ctrl+K`, ловушка фокуса (`Focus Trap`), навигация стрелками и `Enter`.

### 1.4. ThemeSwitcher
- **Назначение:** Переключение тем `light`, `dark`, `oled`, `system` с синхронным обновлением `document.documentElement.dataset.theme` и `localStorage` без FOUC.
- **TypeScript API:**

```ts
import type { ThemePreference } from "@/types/design-system";

export interface ThemeSwitcherProps {
  readonly value: ThemePreference;
  readonly onChange: (next: ThemePreference) => void;
  readonly compact?: boolean;
}
```

- **Визуальная анатомия:** Сегментированный переключатель `bg-surface-elevated p-1 rounded-full border border-border-hairline`. Активный сегмент: `bg-surface-card text-text-primary shadow-card-light rounded-full min-h-[2.25rem] px-3 touch-target`. Иконки (`16px`): `Sun`, `Moon`, `Contrast`, `Laptop`.
- **Haptic & A11y:** `useHaptic("light")`, `role="radiogroup"`, кнопки с `role="radio"` и `aria-checked`.

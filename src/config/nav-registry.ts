import {
  CircleDot,
  Layers,
  Shapes,
  SlidersHorizontal,
  Radar,
  CirclePlay,
  CircleUserRound,
  Settings,
  Palette,
  Bell,
  Eye,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

export interface NavLevel3Item {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly badge?: string;
}

export interface NavLevel2Item {
  readonly id: string;
  readonly label: string;
  readonly href: string;
  readonly icon: LucideIcon;
  readonly badge?: string;
  readonly children?: readonly NavLevel3Item[];
}

export interface NavLevel1Item {
  readonly id: string;
  readonly label: string;
  readonly mobileLabel: string;
  readonly href: string;
  readonly icon: LucideIcon;
  readonly zone: "middle" | "bottom";
  readonly dividerBefore?: boolean;
  readonly showInMobilePill?: boolean;
  readonly children?: readonly NavLevel2Item[];
}

export const NAV_REGISTRY: readonly NavLevel1Item[] = [
  {
    id: "services",
    label: "Услуги",
    mobileLabel: "Витрина",
    href: "/",
    icon: CircleDot,
    zone: "middle",
    showInMobilePill: true,
    children: [
      { id: "srv-home", label: "Витрина решений", href: "/", icon: CircleDot },
      {
        id: "srv-bundles",
        label: "Пакеты под ключ",
        href: "/solutions",
        icon: Layers,
        badge: "8",
        children: [
          { id: "bnd-all", label: "Все 8 пакетов", href: "/solutions" },
          { id: "bnd-start", label: "Экспресс-диагностика", href: "/solutions/ekspress-diagnostika-sprosa", badge: "Hit" },
          { id: "bnd-leads", label: "Быстрый старт лидов", href: "/solutions/bystryi-start-lidogeneratsii" },
          { id: "bnd-geo", label: "Аудит AI-видимости", href: "/solutions/audit-vidimosti-v-neirosetyakh" },
        ],
      },
      { id: "srv-catalog", label: "Каталог модулей", href: "/services", icon: Shapes },
    ],
  },
  {
    id: "tools",
    label: "Инструменты",
    mobileLabel: "Смета",
    href: "/constructor",
    icon: SlidersHorizontal,
    zone: "middle",
    dividerBefore: true,
    showInMobilePill: true,
    children: [
      {
        id: "tool-calc",
        label: "Калькулятор смет",
        href: "/constructor",
        icon: SlidersHorizontal,
        children: [
          { id: "calc-open", label: "Собрать смету онлайн", href: "/constructor" },
          { id: "calc-bundles", label: "Готовые комплекты", href: "/solutions" },
        ],
      },
      {
        id: "tool-radar",
        label: "GEO-Радар сайта",
        href: "/tools/geo-radar",
        icon: Radar,
        badge: "AI",
        children: [
          { id: "radar-scan", label: "Проверить домен", href: "/tools/geo-radar", badge: "Free" },
          { id: "radar-llms", label: "Индекс /llms.txt", href: "/llms.txt" },
        ],
      },
    ],
  },
  {
    id: "media",
    label: "Медиацентр",
    mobileLabel: "Медиа",
    href: "/media",
    icon: CirclePlay,
    zone: "middle",
    dividerBefore: true,
    showInMobilePill: false,
    children: [
      {
        id: "med-cases",
        label: "Кейсы и разборы",
        href: "/media",
        icon: CirclePlay,
        children: [
          { id: "med-all", label: "Все кейсы Было / Стало", href: "/media" },
          { id: "med-ai", label: "Внедрение AI-агентов", href: "/media?tag=ai" },
        ],
      },
    ],
  },
  {
    id: "workspace",
    label: "Личный кабинет",
    mobileLabel: "Кабинет",
    href: "/workspace/dashboard",
    icon: CircleUserRound,
    zone: "bottom",
    showInMobilePill: true,
  },
  {
    id: "settings",
    label: "Настройки",
    mobileLabel: "Настройки",
    href: "/settings",
    icon: Settings,
    zone: "bottom",
    showInMobilePill: true,
    children: [
      {
        id: "set-appearance",
        label: "Внешний вид",
        href: "/settings?tab=appearance",
        icon: Palette,
        children: [
          { id: "app-themes", label: "Микс, Авто, День и Ночь", href: "/settings?tab=appearance" },
        ],
      },
      {
        id: "set-notifications",
        label: "Уведомления",
        href: "/settings?tab=notifications",
        icon: Bell,
        children: [
          { id: "not-channels", label: "Каналы и приоритеты", href: "/settings?tab=notifications" },
          { id: "not-quiet", label: "Тихие часы", href: "/settings?tab=notifications" },
        ],
      },
      { id: "set-accessibility", label: "Доступность", href: "/settings?tab=accessibility", icon: Eye },
      { id: "set-privacy", label: "Приватность 152-ФЗ", href: "/settings?tab=privacy", icon: ShieldCheck },
    ],
  },
];

import {
  Compass,
  Layers,
  Grid,
  Calculator,
  Radar,
  BookOpen,
  LayoutDashboard,
  Settings,
  type LucideIcon,
} from "lucide-react";

export interface NavLinkItem {
  readonly key: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly href: string;
  readonly icon: LucideIcon;
  readonly group: "services" | "tools" | "media" | "account";
}

export const SERVICE_NAV_ITEMS: readonly NavLinkItem[] = [
  { key: "home", label: "Витрина", shortLabel: "Главная", href: "/", icon: Compass, group: "services" },
  { key: "solutions", label: "Решения", shortLabel: "Решения", href: "/solutions", icon: Layers, group: "services" },
  { key: "services", label: "Каталог услуг", shortLabel: "Услуги", href: "/services", icon: Grid, group: "services" },
];

export const TOOL_NAV_ITEMS: readonly NavLinkItem[] = [
  { key: "constructor", label: "Калькулятор смет", shortLabel: "Смета", href: "/constructor", icon: Calculator, group: "tools" },
  { key: "radar", label: "GEO-Радар сайта", shortLabel: "Радар", href: "/tools/geo-radar", icon: Radar, group: "tools" },
];

export const MEDIA_NAV_ITEMS: readonly NavLinkItem[] = [
  { key: "media", label: "Статьи и разборы", shortLabel: "Медиа", href: "/media", icon: BookOpen, group: "media" },
];

export const ACCOUNT_NAV_ITEMS: readonly NavLinkItem[] = [
  { key: "dashboard", label: "Личный кабинет", shortLabel: "Кабинет", href: "/workspace/dashboard", icon: LayoutDashboard, group: "account" },
  { key: "settings", label: "Настройки", shortLabel: "Настройки", href: "/settings", icon: Settings, group: "account" },
];

export const MOBILE_PILL_ITEMS: readonly NavLinkItem[] = [
  SERVICE_NAV_ITEMS[0]!,
  TOOL_NAV_ITEMS[0]!,
  TOOL_NAV_ITEMS[1]!,
  ACCOUNT_NAV_ITEMS[0]!,
  ACCOUNT_NAV_ITEMS[1]!,
];

export function isNavItemActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

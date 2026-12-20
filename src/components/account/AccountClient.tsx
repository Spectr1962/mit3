"use client";

import * as React from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import {
  Smartphone,
  Sun,
  Moon,
  Laptop,
  ChevronRight,
  ExternalLink,
  History,
  SlidersHorizontal,
  Share,
  PlusSquare,
} from "lucide-react";
import { useClientContextStore } from "~/store/use-client-context-store";
import { ResponsiveSheet } from "~/components/hig/ResponsiveSheet";
import { useHaptic } from "~/hooks/use-haptic";

export function AccountClient() {
  const { theme, setTheme } = useTheme();
  const haptic = useHaptic();
  const { recentSlugs, selectedServices, scaleTier } = useClientContextStore();

  const [mounted, setMounted] = React.useState(false);
  const [isStandalone, setIsStandalone] = React.useState(false);
  const [installSheetOpen, setInstallSheetOpen] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
    const nav = window.navigator as Navigator & { standalone?: boolean };
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      nav.standalone === true;
    setIsStandalone(standalone);
  }, []);

  const selectedCount = Object.keys(selectedServices).length;

  return (
    <div className="mx-auto max-w-2xl space-y-6 px-4 pt-[calc(16px+env(safe-area-inset-top))] pb-12 md:px-8 md:pt-8">
      <h1 className="text-[2.125rem] leading-[2.5625rem] font-bold tracking-[-0.022em]">
        Кабинет
      </h1>

      <div className="flex items-center gap-4 rounded-2xl bg-surface-card p-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xl font-bold text-primary">
          M3
        </div>
        <div>
          <p className="text-[17px] font-bold">Профиль клиента MIT3</p>
          <p className="mt-0.5 text-[13px] text-text-secondary">
            Текущий масштаб: <span className="font-semibold text-foreground">{scaleTier}</span>
          </p>
        </div>
      </div>

      <section>
        <h2 className="mb-2 px-1 text-xs font-semibold tracking-wide text-text-secondary uppercase">
          Мои проекты и сметы
        </h2>
        <div className="divide-y divide-border/50 overflow-hidden rounded-2xl bg-surface-card shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
          <Link
            href="/builder"
            className="flex min-h-[56px] items-center justify-between px-4 py-3 hover:bg-secondary/40"
          >
            <div className="flex items-center gap-3">
              <SlidersHorizontal className="h-5 w-5 text-primary" />
              <div>
                <p className="text-[15px] font-medium">Сохранённая сборка в Конструкторе</p>
                <p className="text-xs text-text-secondary">
                  {selectedCount > 0
                    ? `Выбрано модулей: ${selectedCount}`
                    : "Пока пусто — выберите услуги"}
                </p>
              </div>
            </div>
            <ChevronRight className="h-5 w-5 text-text-secondary/70" />
          </Link>

          <div className="px-4 py-3">
            <div className="flex items-center gap-3">
              <History className="h-5 w-5 text-primary" />
              <p className="text-[15px] font-medium">Недавно просмотренные решения</p>
            </div>
            {recentSlugs.length > 0 ? (
              <div className="mt-2.5 flex flex-wrap gap-2 pl-8">
                {recentSlugs.map((slug) => (
                  <Link
                    key={slug}
                    href={`/solutions/${slug}`}
                    className="rounded-lg bg-secondary px-2.5 py-1 text-xs font-medium text-foreground hover:text-primary"
                  >
                    {slug}
                  </Link>
                ))}
              </div>
            ) : (
              <p className="mt-1 pl-8 text-xs text-text-secondary">
                Вы ещё не открывали карточки пакетных решений.
              </p>
            )}
          </div>
        </div>
      </section>
      <section>
        <h2 className="mb-2 px-1 text-xs font-semibold tracking-wide text-text-secondary uppercase">
          Приложение и внешний вид
        </h2>
        <div className="divide-y divide-border/50 overflow-hidden rounded-2xl bg-surface-card shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
          <div className="p-4">
            <p className="mb-2.5 text-[15px] font-medium">Тема оформления</p>
            {mounted && (
              <div className="grid h-9 grid-cols-3 rounded-[10px] bg-secondary/80 p-1">
                {(
                  [
                    { id: "light", label: "Светлая", icon: Sun },
                    { id: "dark", label: "Тёмная", icon: Moon },
                    { id: "system", label: "Авто", icon: Laptop },
                  ] as const
                ).map((item) => {
                  const Icon = item.icon;
                  const active = theme === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        haptic("selection");
                        setTheme(item.id);
                      }}
                      className={`inline-flex items-center justify-center gap-1.5 rounded-[8px] text-[13px] transition-all ${
                        active
                          ? "bg-surface-card font-semibold text-foreground shadow-xs dark:bg-surface-elevated"
                          : "font-medium text-text-secondary"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {!isStandalone && (
            <button
              type="button"
              onClick={() => {
                haptic("light");
                setInstallSheetOpen(true);
              }}
              className="flex min-h-[56px] w-full items-center justify-between px-4 py-3 text-left hover:bg-secondary/40"
            >
              <div className="flex items-center gap-3">
                <Smartphone className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-[15px] font-medium">Установить на экран «Домой»</p>
                  <p className="text-xs text-text-secondary">
                    Быстрый доступ без браузерной строки и офлайн-режим
                  </p>
                </div>
              </div>
              <ChevronRight className="h-5 w-5 text-text-secondary/70" />
            </button>
          )}
        </div>
      </section>
      <section>
        <h2 className="mb-2 px-1 text-xs font-semibold tracking-wide text-text-secondary uppercase">
          Поддержка и связь
        </h2>
        <div className="overflow-hidden rounded-2xl bg-surface-card shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
          <a
            href="https://t.me"
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[56px] items-center justify-between px-4 py-3 hover:bg-secondary/40"
          >
            <div>
              <p className="text-[15px] font-medium">Написать менеджеру в Telegram</p>
              <p className="text-xs text-text-secondary">
                Оперативный разбор задачи и консультация по запуску
              </p>
            </div>
            <ExternalLink className="h-4 w-4 text-primary" />
          </a>
        </div>
      </section>

      <ResponsiveSheet
        open={installSheetOpen}
        onOpenChange={setInstallSheetOpen}
        title="Установка PWA на смартфон"
        description="Работает на iPhone (Safari) и Android (Chrome)"
      >
        <ol className="space-y-4 pt-2 text-[14px]">
          <li className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
              1
            </span>
            <div>
              <p className="font-semibold">Нажмите кнопку «Поделиться» (Share)</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-text-secondary">
                Иконка <Share className="inline h-3.5 w-3.5 text-primary" /> в нижней панели
                Safari или меню браузера.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
              2
            </span>
            <div>
              <p className="font-semibold">Выберите «На экран «Домой»»</p>
              <p className="mt-0.5 flex items-center gap-1 text-xs text-text-secondary">
                Пункт со значком <PlusSquare className="inline h-3.5 w-3.5 text-primary" /> в
                списке действий.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
              3
            </span>
            <div>
              <p className="font-semibold">Нажмите «Добавить» в правом верхнем углу</p>
              <p className="mt-0.5 text-xs text-text-secondary">
                Иконка mit3 появится на рабочем столе как нативное приложение.
              </p>
            </div>
          </li>
        </ol>
      </ResponsiveSheet>
    </div>
  );
}

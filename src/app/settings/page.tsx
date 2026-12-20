"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Check,
  GripVertical,
  Send,
  Mail,
  MessageSquare,
  MoreHorizontal,
  Sun,
  Moon,
  Smartphone,
} from "lucide-react";
import type { ResolvedTheme, ThemePreference } from "~/types/design-system";

type SettingsTab = "appearance" | "notifications" | "accessibility" | "privacy";

function SettingsContent() {
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab") as SettingsTab | null;
  const [activeTab, setActiveTab] = useState<SettingsTab>(tabParam ?? "notifications");
  const [themePref, setThemePref] = useState<ThemePreference>("mix");
  const [searchQuery, setSearchQuery] = useState("");

  const [emailChips, setEmailChips] = useState<Record<string, boolean>>({
    radar: true,
    estimates: false,
    cases: false,
  });
  const [freqEnabled, setFreqEnabled] = useState(true);
  const [frequency, setFrequency] = useState("5 мин");
  const [priorityEnabled, setPriorityEnabled] = useState(true);
  const [activeChannel, setActiveChannel] = useState("telegram");
  const [quietHours, setQuietHours] = useState(true);
  const [quietDays, setQuietDays] = useState<"workdays" | "weekends">("workdays");
  const [customSound, setCustomSound] = useState(true);
  const [bannerStyle, setBannerStyle] = useState("По умолчанию");

  useEffect(() => {
    if (tabParam && ["appearance", "notifications", "accessibility", "privacy"].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, [tabParam]);

  useEffect(() => {
    try {
      const saved = (localStorage.getItem("mit3-theme") as ThemePreference | null) ?? "mix";
      setThemePref(saved);
    } catch {}
  }, []);

  const switchTheme = (next: ThemePreference) => {
    setThemePref(next);
    let resolved: ResolvedTheme = "mix";
    if (next === "auto") {
      resolved = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    } else {
      resolved = next;
    }
    document.documentElement.dataset.theme = resolved;
    try {
      localStorage.setItem("mit3-theme", next);
    } catch {}
  };

  const toggleChip = (key: string) => {
    setEmailChips((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <main
      data-density="storefront"
      className="min-h-screen bg-surface-base px-4 py-6 text-text-primary transition-colors duration-300 sm:px-8 sm:py-8"
    >
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Поиск по параметрам..."
              className="min-h-[2.75rem] w-full rounded-full border border-border-hairline bg-surface-elevated pl-11 pr-4 text-sm text-text-primary placeholder:text-text-muted outline-none transition focus:border-border-focus"
            />
          </div>

          <div className="inline-flex items-center gap-1 rounded-full border border-border-hairline bg-surface-card p-1">
            {(["mix", "auto", "light", "dark"] as ThemePreference[]).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => switchTheme(t)}
                className={`min-h-[2.25rem] rounded-full px-3 text-xs font-semibold transition-all duration-200 ${
                  themePref === t ? "bg-accent-primary text-text-inverse" : "text-text-secondary hover:text-text-primary"
                }`}
              >
                {t === "mix" ? "Микс" : t === "auto" ? "Авто" : t === "light" ? "День" : "Ночь"}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between border-b border-border-hairline pb-4">
          <h1 className="text-[length:var(--text-h1)] font-bold text-text-primary">
            {activeTab === "notifications" && "Настройка уведомлений"}
            {activeTab === "appearance" && "Внешний вид и палитра"}
            {activeTab === "accessibility" && "Доступность и анимация"}
            {activeTab === "privacy" && "Приватность и 152-ФЗ"}
          </h1>
          <button
            type="button"
            aria-label="Дополнительные действия"
            onClick={() => setSearchQuery("")}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border-hairline bg-surface-elevated text-text-secondary transition hover:text-text-primary"
          >
            <MoreHorizontal className="h-5 w-5" />
          </button>
        </div>
        <div
          key={activeTab}
          className="space-y-6 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        >
          {activeTab === "notifications" && (
            <>
              <section className="space-y-3 border-b border-border-hairline pb-6">
                <div>
                  <h2 className="text-base font-bold text-text-primary">Email и дайджесты</h2>
                  <p className="text-xs text-text-secondary">
                    Выберите категории событий, по которым формировать сводки на почту
                  </p>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {[
                    { key: "radar", label: "Отчёты GEO-Радара" },
                    { key: "estimates", label: "Расчёты смет" },
                    { key: "cases", label: "Разборы AI-кейсов" },
                  ].map((chip) => {
                    const active = Boolean(emailChips[chip.key]);
                    return (
                      <button
                        key={chip.key}
                        type="button"
                        onClick={() => toggleChip(chip.key)}
                        className={`inline-flex min-h-[2.75rem] items-center gap-2 rounded-full px-4 text-xs font-semibold transition-all duration-200 active:scale-95 ${
                          active
                            ? "bg-surface-elevated text-text-primary ring-1 ring-border-strong"
                            : "bg-surface-card text-text-secondary hover:bg-surface-elevated"
                        }`}
                      >
                        {active && <Check className="h-3.5 w-3.5 text-accent-primary" />}
                        <span>{chip.label}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              <section className="flex flex-wrap items-center justify-between gap-4 border-b border-border-hairline pb-6">
                <div className="flex items-start gap-4">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={freqEnabled}
                    onClick={() => setFreqEnabled(!freqEnabled)}
                    className={`mt-0.5 h-7 w-12 shrink-0 rounded-full p-1 transition-colors duration-300 ${
                      freqEnabled ? "bg-accent-primary" : "bg-surface-elevated"
                    }`}
                  >
                    <span
                      className={`block h-5 w-5 rounded-full bg-text-inverse transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                        freqEnabled ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                  <div>
                    <div className="text-sm font-bold text-text-primary">Частота уведомлений</div>
                    <p className="max-w-md text-xs text-text-secondary">
                      Интервал группировки оповещений, чтобы не отвлекаться на каждое событие
                    </p>
                  </div>
                </div>
                <select
                  value={frequency}
                  onChange={(e) => setFrequency(e.target.value)}
                  className="min-h-[2.75rem] rounded-full border border-border-hairline bg-surface-card px-4 text-xs font-semibold text-text-primary outline-none focus:border-border-focus"
                >
                  <option value="Мгновенно">Мгновенно</option>
                  <option value="5 мин">5 мин</option>
                  <option value="1 час">1 час</option>
                </select>
              </section>

              <section className="space-y-4 border-b border-border-hairline pb-6">
                <div className="flex items-start gap-4">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={priorityEnabled}
                    onClick={() => setPriorityEnabled(!priorityEnabled)}
                    className={`mt-0.5 h-7 w-12 shrink-0 rounded-full p-1 transition-colors duration-300 ${
                      priorityEnabled ? "bg-accent-primary" : "bg-surface-elevated"
                    }`}
                  >
                    <span
                      className={`block h-5 w-5 rounded-full bg-text-inverse transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                        priorityEnabled ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                  <div>
                    <div className="text-sm font-bold text-text-primary">Приоритетные каналы доставки</div>
                    <p className="text-xs text-text-secondary">
                      Выберите основной мессенджер для мгновенной отправки готовых отчётов
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 pl-0 sm:pl-16">
                  {[
                    { id: "telegram", label: "Telegram", icon: Send },
                    { id: "max", label: "Мессенджер Max", icon: MessageSquare },
                    { id: "email", label: "Рабочий Email", icon: Mail },
                  ].map((ch) => {
                    const ChIcon = ch.icon;
                    const selected = activeChannel === ch.id;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setActiveChannel(ch.id)}
                        className={`flex min-h-[2.75rem] w-full items-center justify-between rounded-[var(--radius-elevated)] px-4 py-2.5 text-left transition-all duration-200 ${
                          selected
                            ? "bg-surface-elevated text-text-primary shadow-xs"
                            : "text-text-secondary hover:bg-surface-card hover:text-text-primary"
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <GripVertical className="h-4 w-4 text-text-muted" />
                          <span className="text-sm font-semibold">{ch.label}</span>
                        </span>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-soft text-accent-primary">
                          <ChIcon className="h-3.5 w-3.5" />
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
              <section className="space-y-4 border-b border-border-hairline pb-6">
                <div className="flex items-start gap-4">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={quietHours}
                    onClick={() => setQuietHours(!quietHours)}
                    className={`mt-0.5 h-7 w-12 shrink-0 rounded-full p-1 transition-colors duration-300 ${
                      quietHours ? "bg-accent-primary" : "bg-surface-elevated"
                    }`}
                  >
                    <span
                      className={`block h-5 w-5 rounded-full bg-text-inverse transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                        quietHours ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                  <div>
                    <div className="text-sm font-bold text-text-primary">Тихие часы (Quiet Hours)</div>
                    <p className="text-xs text-text-secondary">
                      Отключение несрочных оповещений в нерабочее время
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pl-0 sm:pl-16">
                  <span className="inline-flex min-h-[2.75rem] items-center rounded-full bg-surface-elevated px-4 text-xs font-semibold text-text-primary">
                    С 21:00
                  </span>
                  <span className="inline-flex min-h-[2.75rem] items-center rounded-full bg-surface-elevated px-4 text-xs font-semibold text-text-primary">
                    До 09:00
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuietDays("workdays")}
                    className={`inline-flex min-h-[2.75rem] items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition ${
                      quietDays === "workdays"
                        ? "bg-surface-elevated text-text-primary ring-1 ring-border-strong"
                        : "bg-surface-card text-text-secondary"
                    }`}
                  >
                    {quietDays === "workdays" && <Check className="h-3.5 w-3.5 text-accent-primary" />}
                    <span>Рабочие дни</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setQuietDays("weekends")}
                    className={`inline-flex min-h-[2.75rem] items-center gap-1.5 rounded-full px-4 text-xs font-semibold transition ${
                      quietDays === "weekends"
                        ? "bg-surface-elevated text-text-primary ring-1 ring-border-strong"
                        : "bg-surface-card text-text-secondary"
                    }`}
                  >
                    {quietDays === "weekends" && <Check className="h-3.5 w-3.5 text-accent-primary" />}
                    <span>Выходные</span>
                  </button>
                </div>
              </section>

              <section className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={customSound}
                    onClick={() => setCustomSound(!customSound)}
                    className={`mt-0.5 h-7 w-12 shrink-0 rounded-full p-1 transition-colors duration-300 ${
                      customSound ? "bg-accent-primary" : "bg-surface-elevated"
                    }`}
                  >
                    <span
                      className={`block h-5 w-5 rounded-full bg-text-inverse transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                        customSound ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                  <div>
                    <div className="text-sm font-bold text-text-primary">Стиль всплывающих баннеров</div>
                    <p className="text-xs text-text-secondary">
                      Формат отображения системных уведомлений поверх интерфейса
                    </p>
                  </div>
                </div>
                <select
                  value={bannerStyle}
                  onChange={(e) => setBannerStyle(e.target.value)}
                  className="min-h-[2.75rem] rounded-full border border-border-hairline bg-surface-card px-4 text-xs font-semibold text-text-primary outline-none focus:border-border-focus"
                >
                  <option value="По умолчанию">По умолчанию</option>
                  <option value="Компактный">Компактный</option>
                  <option value="Только важные">Только важные</option>
                </select>
              </section>
            </>
          )}

          {activeTab === "appearance" && (
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { key: "mix" as ThemePreference, title: "Микс (По умолчанию)", desc: "Тёмное меню + белая рабочая область", icon: Smartphone },
                { key: "auto" as ThemePreference, title: "Авто (Как на устройстве)", desc: "Синхронизация с темой macOS / iOS", icon: Smartphone },
                { key: "light" as ThemePreference, title: "Светлая (День)", desc: "Мягкий дневной контраст", icon: Sun },
                { key: "dark" as ThemePreference, title: "Тёмная (Ночь)", desc: "Глубокий полночно-синий режим", icon: Moon },
              ].map((item) => {
                const TIcon = item.icon;
                const active = themePref === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => switchTheme(item.key)}
                    className={`flex flex-col items-start gap-2 rounded-[var(--radius-card)] border p-5 text-left transition-all duration-200 ${
                      active
                        ? "border-accent-primary bg-surface-elevated ring-1 ring-accent-primary"
                        : "border-border-hairline bg-surface-card hover:bg-surface-elevated"
                    }`}
                  >
                    <TIcon className="h-5 w-5 text-accent-primary" />
                    <div className="font-bold text-text-primary">{item.title}</div>
                    <div className="text-xs text-text-secondary">{item.desc}</div>
                  </button>
                );
              })}
            </div>
          )}

          {activeTab === "accessibility" && (
            <div className="rounded-[var(--radius-card)] border border-border-hairline bg-surface-card p-6 text-sm text-text-secondary">
              <div className="font-bold text-text-primary">Адаптация к системным настройкам ОС</div>
              <p className="mt-1.5 text-xs">
                Платформа автоматически поддерживает системный режим «Уменьшение движения» (prefers-reduced-motion) и
                «Понижение прозрачности» (prefers-reduced-transparency) в macOS и iOS.
              </p>
            </div>
          )}

          {activeTab === "privacy" && (
            <div className="rounded-[var(--radius-card)] border border-border-hairline bg-surface-card p-6 text-sm text-text-secondary">
              <div className="font-bold text-text-primary">Локализация данных и 152-ФЗ РФ</div>
              <p className="mt-1.5 text-xs">
                Все серверы, базы данных PostgreSQL и хранилище документов размещены на территории РФ. Приватные
                разделы кабинета исключены из кэша Service Worker.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}

export default function PublicSettingsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-sm text-text-muted">Загрузка настроек...</div>}>
      <SettingsContent />
    </Suspense>
  );
}

"use client";

import * as React from "react";
import { CheckCircle2, Plus, Minus, SlidersHorizontal } from "lucide-react";
import {
  useClientContextStore,
  type ScaleTier,
} from "~/store/use-client-context-store";
import { ResponsiveSheet } from "~/components/hig/ResponsiveSheet";
import { useHaptic } from "~/hooks/use-haptic";
import { api } from "~/trpc/react";

interface DomainOption {
  uid: string;
  title: string;
  slug: string;
}

interface CategoryOption {
  uid: string;
  title: string;
  primaryParentUid: string | null;
  treePath: string;
}

interface CatalogOption {
  uid: string;
  title: string;
  semanticSummary: string;
  artifact: string;
  startPriceRub: number;
  treePath: string;
  parentUid?: string;
}

const SCALE_MULT: Record<ScaleTier, { label: string; mult: number }> = {
  T1_Solo: { label: "Соло (1.0x)", mult: 1.0 },
  T2_Small: { label: "Малый (1.4x)", mult: 1.4 },
  T3_Mid: { label: "Средний (2.2x)", mult: 2.2 },
  T4_Enterprise: { label: "Сеть (3.5x)", mult: 3.5 },
};

export function BuilderConfigurator({
  domains,
  categories = [],
  options,
}: {
  domains: DomainOption[];
  categories?: CategoryOption[];
  options: CatalogOption[];
}) {
  const haptic = useHaptic();
  const {
    scaleTier,
    setScaleTier,
    infraStage,
    selectedServices,
    toggleService,
    updateQuantity,
    clearBuilder,
  } = useClientContextStore();

  const [activeDomainUid, setActiveDomainUid] = React.useState<string>("all");
  const [activeCategoryUid, setActiveCategoryUid] = React.useState<string>("all");
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [phone, setPhone] = React.useState("");
  const [name, setName] = React.useState("");
  const [submittedId, setSubmittedId] = React.useState<string | null>(null);

  const createOrder = api.orders.create.useMutation({
    onSuccess: (res) => {
      haptic("success");
      setSubmittedId(res.id);
      clearBuilder();
    },
  });

  const mult = SCALE_MULT[scaleTier].mult;
  const getScaledPrice = (base: number) =>
    Math.max(25000, Math.round((base * mult) / 1000) * 1000);

  const domainCategories = React.useMemo(() => {
    if (activeDomainUid === "all") return [];
    return categories.filter((c) => c.primaryParentUid === activeDomainUid);
  }, [categories, activeDomainUid]);

  const visibleOptions = React.useMemo(() => {
    if (activeCategoryUid !== "all") {
      return options.filter((o) => o.parentUid === activeCategoryUid);
    }
    if (activeDomainUid !== "all") {
      const domIndex = domains.findIndex((d) => d.uid === activeDomainUid);
      const prefix = String(domIndex + 1);
      return options.filter((o) => o.treePath.startsWith(`${prefix}.`));
    }
    return options;
  }, [options, domains, activeDomainUid, activeCategoryUid]);

  const selectedList = Object.values(selectedServices);
  const totalAmount = selectedList.reduce(
    (sum, item) => sum + getScaledPrice(item.price) * item.quantity,
    0,
  );

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone.trim() || selectedList.length === 0) return;

    const scaledItems = selectedList.map((s) => ({
      ...s,
      price: getScaledPrice(s.price),
    }));

    createOrder.mutate({
      clientName: name.trim() || undefined,
      clientPhone: phone.trim(),
      scaleTier,
      infraStage,
      items: scaledItems,
      totalAmountRub: Math.max(25000, totalAmount),
    });
  };
  return (
    <div className="pb-28">
      <div className="mb-4 rounded-2xl bg-card p-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
        <p className="mb-2 text-xs font-medium text-muted-foreground">
          Масштаб бизнеса (пересчитывает смету в реальном времени):
        </p>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {(Object.keys(SCALE_MULT) as ScaleTier[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => {
                haptic("selection");
                setScaleTier(t);
              }}
              className={`min-h-[38px] rounded-xl px-2.5 text-xs font-semibold transition-all ${
                scaleTier === t
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "bg-secondary/80 text-muted-foreground hover:text-foreground"
              }`}
            >
              {SCALE_MULT[t].label}
            </button>
          ))}
        </div>
      </div>

      <div className="no-scrollbar -mx-4 mb-3 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
        <button
          type="button"
          onClick={() => {
            haptic("selection");
            setActiveDomainUid("all");
            setActiveCategoryUid("all");
          }}
          className={`h-9 shrink-0 rounded-full px-4 text-[13px] font-semibold transition-colors ${
            activeDomainUid === "all"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-foreground hover:bg-secondary/80"
          }`}
        >
          Все направления ({options.length})
        </button>
        {domains.map((dom) => {
          const active = activeDomainUid === dom.uid;
          return (
            <button
              key={dom.uid}
              type="button"
              onClick={() => {
                haptic("selection");
                setActiveDomainUid(active ? "all" : dom.uid);
                setActiveCategoryUid("all");
              }}
              className={`h-9 shrink-0 rounded-full px-4 text-[13px] font-medium transition-colors ${
                active
                  ? "bg-primary font-semibold text-primary-foreground"
                  : "bg-secondary text-foreground hover:bg-secondary/80"
              }`}
            >
              {dom.title.split(",")[0]}
            </button>
          );
        })}
      </div>

      {domainCategories.length > 0 && (
        <div className="no-scrollbar -mx-4 mb-5 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
          <button
            type="button"
            onClick={() => {
              haptic("selection");
              setActiveCategoryUid("all");
            }}
            className={`h-8 shrink-0 rounded-lg px-3 text-xs font-semibold transition-colors ${
              activeCategoryUid === "all"
                ? "bg-foreground text-background"
                : "bg-secondary/70 text-muted-foreground hover:text-foreground"
            }`}
          >
            Все категории раздела
          </button>
          {domainCategories.map((cat) => {
            const active = activeCategoryUid === cat.uid;
            return (
              <button
                key={cat.uid}
                type="button"
                onClick={() => {
                  haptic("selection");
                  setActiveCategoryUid(active ? "all" : cat.uid);
                }}
                className={`h-8 shrink-0 rounded-lg px-3 text-xs font-medium transition-colors ${
                  active
                    ? "bg-foreground font-semibold text-background"
                    : "bg-secondary/70 text-muted-foreground hover:text-foreground"
                }`}
              >
                {cat.title}
              </button>
            );
          })}
        </div>
      )}
      <div className="divide-y divide-border/50 overflow-hidden rounded-2xl bg-card shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
        {visibleOptions.map((item) => {
          const selected = selectedServices[item.uid];
          const checked = Boolean(selected);
          const displayPrice = getScaledPrice(item.startPriceRub);
          return (
            <div key={item.uid} className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <p className="text-[16px] leading-snug font-semibold">{item.title}</p>
                  <p className="mt-1 text-[13px] text-muted-foreground">
                    {item.semanticSummary}
                  </p>
                  <p className="mt-1.5 text-[14px] font-bold text-primary">
                    {displayPrice.toLocaleString("ru-RU")} ₽
                  </p>
                </div>

                <button
                  type="button"
                  role="switch"
                  aria-checked={checked}
                  aria-label={`Выбрать ${item.title}`}
                  onClick={() => {
                    haptic("selection");
                    toggleService({
                      uid: item.uid,
                      title: item.title,
                      price: item.startPriceRub,
                    });
                  }}
                  className={`relative inline-flex h-[31px] w-[51px] shrink-0 cursor-pointer items-center rounded-full p-[2px] transition-colors ${
                    checked ? "bg-[#34C759] dark:bg-[#30D158]" : "bg-secondary"
                  }`}
                >
                  <span
                    className={`h-[27px] w-[27px] rounded-full bg-white shadow-md transition-transform ${
                      checked ? "translate-x-[20px]" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>

              {selected && (
                <div className="mt-3 flex items-center justify-between rounded-xl bg-secondary/60 px-3 py-2 text-xs">
                  <span className="font-medium text-muted-foreground">
                    Объём / количество юнитов:
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        haptic("light");
                        updateQuantity(item.uid, selected.quantity - 1);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-card shadow-2xs"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-bold">
                      {selected.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        haptic("light");
                        updateQuantity(item.uid, selected.quantity + 1);
                      }}
                      className="flex h-8 w-8 items-center justify-center rounded-lg bg-card shadow-2xs"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      {selectedList.length > 0 && (
        <div className="fixed inset-x-0 bottom-[calc(49px+env(safe-area-inset-bottom))] z-30 border-t border-border/60 bg-background/85 px-4 py-3 backdrop-blur-xl md:bottom-0 md:left-64">
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-4">
            <div>
              <span className="block text-[11px] text-muted-foreground">
                Выбрано модулей: {selectedList.length} ({SCALE_MULT[scaleTier].label})
              </span>
              <span className="text-[19px] font-bold tracking-tight">
                {totalAmount.toLocaleString("ru-RU")} ₽
              </span>
            </div>
            <button
              type="button"
              onClick={() => {
                haptic("medium");
                setSubmittedId(null);
                setSheetOpen(true);
              }}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-primary px-5 text-[15px] font-semibold text-primary-foreground shadow-sm transition-transform active:scale-95"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Оформить пакет</span>
            </button>
          </div>
        </div>
      )}

      <ResponsiveSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title="Сводка собранного пакета"
        description={`Итого: ${totalAmount.toLocaleString("ru-RU")} ₽`}
      >
        {submittedId ? (
          <div className="space-y-4 py-4 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
            <h3 className="text-lg font-bold">Смета отправлена!</h3>
            <p className="text-sm text-muted-foreground">
              Номер расчёта: <span className="font-mono font-semibold">{submittedId}</span>.
            </p>
            <button
              type="button"
              onClick={() => setSheetOpen(false)}
              className="min-h-[44px] w-full rounded-xl bg-primary font-semibold text-primary-foreground"
            >
              Закрыть
            </button>
          </div>
        ) : (
          <form onSubmit={handleOrder} className="space-y-4 pt-2">
            <div className="space-y-2 rounded-xl bg-secondary/50 p-3 text-xs">
              {selectedList.map((s) => (
                <div key={s.uid} className="flex justify-between gap-2">
                  <span className="truncate font-medium">
                    {s.title} × {s.quantity}
                  </span>
                  <span className="shrink-0 font-bold">
                    {(getScaledPrice(s.price) * s.quantity).toLocaleString("ru-RU")} ₽
                  </span>
                </div>
              ))}
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Ваше имя
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Игорь"
                className="h-11 w-full rounded-xl bg-secondary/80 px-3.5 text-base outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">
                Телефон или Telegram *
              </label>
              <input
                type="tel"
                inputMode="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+7 (999) 000-00-00"
                className="h-11 w-full rounded-xl bg-secondary/80 px-3.5 text-base outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
            <button
              type="submit"
              disabled={createOrder.isPending}
              className="min-h-[48px] w-full rounded-xl bg-primary text-[15px] font-semibold text-primary-foreground"
            >
              {createOrder.isPending ? "Отправка..." : "Подтвердить и отправить"}
            </button>
          </form>
        )}
      </ResponsiveSheet>
    </div>
  );
}

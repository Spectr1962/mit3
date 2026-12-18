"use client";

import * as React from "react";
import { Lock, Phone, RefreshCw, CheckCircle2, Clock, XCircle } from "lucide-react";
import { api } from "~/trpc/react";
import { useHaptic } from "~/hooks/use-haptic";

interface OrderItemJson {
  uid: string;
  title: string;
  price: number;
  quantity: number;
  isAutoAddedPrerequisite?: boolean;
}

const STATUS_LABELS: Record<string, { label: string; badge: string }> = {
  new: { label: "Новая", badge: "bg-primary/15 text-primary" },
  in_progress: { label: "В работе", badge: "bg-amber-500/15 text-amber-600 dark:text-amber-400" },
  completed: { label: "Завершена", badge: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400" },
  cancelled: { label: "Отменена", badge: "bg-destructive/15 text-destructive" },
};

export function OrdersAdminClient() {
  const haptic = useHaptic();
  const [secretInput, setSecretInput] = React.useState("");
  const [adminSecret, setAdminSecret] = React.useState<string>("");

  React.useEffect(() => {
    const saved = sessionStorage.getItem("mit3_admin_secret");
    if (saved) {
      setAdminSecret(saved);
      setSecretInput(saved);
    }
  }, []);

  const ordersQuery = api.orders.getAllAdmin.useQuery(
    { adminSecret },
    { enabled: Boolean(adminSecret), retry: false },
  );

  const updateStatus = api.orders.updateStatusAdmin.useMutation({
    onSuccess: () => {
      haptic("success");
      void ordersQuery.refetch();
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!secretInput.trim()) return;
    haptic("medium");
    sessionStorage.setItem("mit3_admin_secret", secretInput.trim());
    setAdminSecret(secretInput.trim());
  };

  if (!adminSecret || ordersQuery.isError) {
    return (
      <div className="mx-auto max-w-md pt-8">
        <div className="rounded-2xl bg-card p-6 shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-lg font-bold">Доступ к заявкам и сметам</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Введите ключ администратора (<code>ADMIN_SECRET</code> или <code>CRON_SECRET</code>).
          </p>
          {ordersQuery.isError && (
            <p className="mt-3 rounded-xl bg-destructive/10 p-2.5 text-xs font-medium text-destructive">
              Неверный ключ доступа. Попробуйте снова.
            </p>
          )}
          <form onSubmit={handleLogin} className="mt-4 space-y-3">
            <input
              type="password"
              required
              value={secretInput}
              onChange={(e) => setSecretInput(e.target.value)}
              placeholder="Секретный ключ..."
              className="h-11 w-full rounded-xl bg-secondary/80 px-3.5 text-base outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              className="min-h-[44px] w-full rounded-xl bg-primary text-sm font-semibold text-primary-foreground"
            >
              Войти в панель заявок
            </button>
          </form>
        </div>
      </div>
    );
  }
  const orders = ordersQuery.data ?? [];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Всего заявок: <span className="font-semibold text-foreground">{orders.length}</span>
        </p>
        <button
          type="button"
          onClick={() => void ordersQuery.refetch()}
          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-secondary px-3 text-xs font-semibold text-foreground"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${ordersQuery.isFetching ? "animate-spin" : ""}`} />
          <span>Обновить</span>
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-2xl bg-card p-8 text-center">
          <p className="font-semibold">Заявок пока нет</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Новые сметы из Конструктора и карточек решений появятся здесь автоматически.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => {
            const items = Array.isArray(order.itemsJson)
              ? (order.itemsJson as unknown as OrderItemJson[])
              : [];
            const st = STATUS_LABELS[order.status] ?? {
              label: order.status,
              badge: "bg-secondary text-foreground",
            };

            return (
              <div
                key={order.id}
                className="rounded-2xl bg-card p-5 shadow-[0_1px_3px_rgba(0,0,0,0.04)] dark:border dark:border-white/[0.08] dark:shadow-none"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${st.badge}`}>
                        {st.label}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">
                        #{order.id.slice(-8)} · {order.scaleTier} · {order.infraStage}
                      </span>
                    </div>
                    <p className="mt-2 flex items-center gap-2 text-[17px] font-bold">
                      <Phone className="h-4 w-4 text-primary" />
                      <span>{order.clientPhone}</span>
                      {order.clientName && (
                        <span className="font-normal text-muted-foreground">
                          ({order.clientName})
                        </span>
                      )}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-[19px] font-bold text-primary">
                      {order.totalAmountRub.toLocaleString("ru-RU")} ₽
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(order.createdAt).toLocaleString("ru-RU")}
                    </p>
                  </div>
                </div>

                <div className="mt-3 space-y-1 rounded-xl bg-secondary/50 p-3 text-xs">
                  {items.map((it, idx) => (
                    <div key={`${it.uid}-${idx}`} className="flex justify-between gap-2">
                      <span>
                        {it.title} × {it.quantity}
                      </span>
                      <span className="shrink-0 font-semibold">
                        {(it.price * it.quantity).toLocaleString("ru-RU")} ₽
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {(
                    [
                      { id: "new", label: "Новая", icon: Clock },
                      { id: "in_progress", label: "В работе", icon: RefreshCw },
                      { id: "completed", label: "Завершена", icon: CheckCircle2 },
                      { id: "cancelled", label: "Отменена", icon: XCircle },
                    ] as const
                  ).map((btn) => {
                    const Icon = btn.icon;
                    const active = order.status === btn.id;
                    return (
                      <button
                        key={btn.id}
                        type="button"
                        disabled={active || updateStatus.isPending}
                        onClick={() =>
                          updateStatus.mutate({
                            adminSecret,
                            orderId: order.id,
                            status: btn.id,
                          })
                        }
                        className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-colors ${
                          active
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{btn.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

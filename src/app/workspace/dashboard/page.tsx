"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { api } from "~/trpc/react";
import { DashboardStateMatrix } from "~/components/workspace/DashboardStateMatrix";
import { PilotMetricsPanel } from "~/components/workspace/PilotMetricsPanel";

function WorkspaceDashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const workspaceId = searchParams.get("ws") ?? "";
  const [showRagPanel, setShowRagPanel] = useState(false);

  const dashboardQuery = api.workspace.getDashboardState.useQuery(
    { workspaceId },
    { enabled: Boolean(workspaceId) },
  );

  if (!workspaceId) {
    return (
      <main
        data-density="storefront"
        className="bg-surface-base text-text-primary min-h-screen px-4 py-12"
      >
        <div className="border-border-hairline bg-surface-card mx-auto max-w-xl rounded-[var(--radius-card)] border p-8 text-center shadow-[var(--shadow-card-light)]">
          <h1 className="text-text-primary text-[length:var(--text-h2)] font-bold">
            Кабинет клиента MIT3
          </h1>
          <p className="text-text-secondary mt-2 text-sm">
            Выберите рабочее пространство или рассчитайте смету в конструкторе,
            чтобы открыть трекер проекта и аналитику.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/constructor"
              className="bg-accent-primary text-text-inverse hover:bg-accent-hover inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] px-5 py-2.5 text-sm font-semibold shadow-[var(--shadow-cta-glow)]"
            >
              Перейти в Конструктор
            </Link>
            <Link
              href="/tools/geo-radar"
              className="border-border-strong bg-surface-elevated text-text-primary hover:bg-surface-base inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] border px-5 py-2.5 text-sm font-semibold"
            >
              GEO-Радар
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main
      data-density="storefront"
      className="bg-surface-base text-text-primary min-h-screen px-4 py-6 sm:px-8 sm:py-8"
    >
      <div className="mx-auto max-w-[1440px] space-y-6">
        {dashboardQuery.data?.isImpersonating && (
          <div className="bg-status-warning-soft text-status-warning rounded-[var(--radius-elevated)] px-5 py-3 text-xs font-semibold">
            Режим просмотра глазами клиента (Read-Only Impersonation). Изменения
            и мутации заблокированы.
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h1 className="text-text-primary text-[length:var(--text-h1)] font-bold">
              Рабочее пространство
            </h1>
            <span className="bg-surface-elevated text-text-secondary rounded-[var(--radius-badge)] px-2.5 py-1 text-xs font-semibold">
              Роль: {dashboardQuery.data?.memberRole ?? "..."}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {dashboardQuery.data?.canEditMetrics && (
              <Link
                href={`/workspace/cp?ws=${encodeURIComponent(workspaceId)}`}
                className="border-border-strong bg-surface-elevated text-text-primary hover:bg-surface-base inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] border px-4 py-2 text-xs font-semibold"
              >
                Пульт ввода
              </Link>
            )}
            <Link
              href="/constructor"
              className="bg-accent-primary text-text-inverse hover:bg-accent-hover inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] px-4 py-2 text-xs font-semibold"
            >
              + Новый заказ / Смета
            </Link>
          </div>
        </div>

        {dashboardQuery.isLoading && (
          <div className="border-border-hairline bg-surface-card text-text-muted rounded-[var(--radius-card)] border p-8 text-center text-sm">
            Загружаем данные рабочего пространства...
          </div>
        )}

        {dashboardQuery.error && (
          <div className="bg-status-error-soft text-status-error rounded-[var(--radius-card)] p-6 text-sm">
            Не удалось загрузить данные рабочего пространства. Повторите попытку
            позже.
            <button
              type="button"
              onClick={() => void dashboardQuery.refetch()}
              className="ml-3 inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] px-3 font-semibold underline underline-offset-4"
            >
              Повторить
            </button>
          </div>
        )}

        {!dashboardQuery.data && dashboardQuery.isLoading && (
          <PilotMetricsPanel
            workspaceId={workspaceId}
            canEdit={false}
            isLoading
            isError={false}
            onRetry={() => void dashboardQuery.refetch()}
          />
        )}

        {!dashboardQuery.data && dashboardQuery.isError && (
          <PilotMetricsPanel
            workspaceId={workspaceId}
            canEdit={false}
            isLoading={false}
            isError
            onRetry={() => void dashboardQuery.refetch()}
          />
        )}

        {dashboardQuery.data && (
          <>
            <PilotMetricsPanel
              data={dashboardQuery.data.pilotMetrics}
              workspaceId={workspaceId}
              canEdit={dashboardQuery.data.canEditMetrics}
              isLoading={dashboardQuery.isFetching}
              isError={dashboardQuery.isError}
              onRetry={() => void dashboardQuery.refetch()}
            />
            <DashboardStateMatrix
              mode={
                dashboardQuery.data.dashboardMode as
                  "LEAD_PRE_SALE" | "ACTIVE_DELIVERY" | "LIVE_ANALYTICS"
              }
              companyName={null}
              upgradeCreditRub={dashboardQuery.data.workspace.upgradeCreditRub}
              isPaidActive={dashboardQuery.data.workspace.isPaidActive}
              milestones={dashboardQuery.data.milestones}
              onOpenConstructor={() => router.push("/constructor")}
              onOpenKnowledgeBase={() => setShowRagPanel((prev) => !prev)}
            />
            <div className="grid gap-6 lg:grid-cols-2">
              <section className="border-border-hairline bg-surface-card rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)]">
                <div className="border-border-hairline flex items-center justify-between border-b pb-3">
                  <h3 className="text-text-primary text-base font-bold">
                    Счета и закрывающие документы
                  </h3>
                  <span className="tabular-price text-text-muted text-xs">
                    Всего: {dashboardQuery.data.invoices.length}
                  </span>
                </div>

                {dashboardQuery.data.invoices.length === 0 ? (
                  <p className="text-text-secondary mt-4 text-xs">
                    Активных счетов пока нет. Сформируйте смету в конструкторе,
                    чтобы зафиксировать цену на 5 рабочих дней.
                  </p>
                ) : (
                  <div className="mt-4 space-y-2.5">
                    {dashboardQuery.data.invoices.map((inv) => (
                      <div
                        key={inv.id}
                        className="border-border-hairline bg-surface-elevated flex items-center justify-between rounded-[var(--radius-elevated)] border px-4 py-3 text-xs"
                      >
                        <div>
                          <div className="text-text-primary font-bold">
                            {inv.invoiceNumber}
                          </div>
                          <div className="tabular-price text-text-secondary">
                            Режим: {inv.taxRegime} ·{" "}
                            {inv.amountRub.toLocaleString("ru-RU")} ₽
                          </div>
                        </div>
                        <span
                          className={`rounded-[var(--radius-badge)] px-2.5 py-1 font-semibold ${
                            inv.status === "PAID"
                              ? "bg-status-success-soft text-status-success"
                              : "bg-status-warning-soft text-status-warning"
                          }`}
                        >
                          {inv.status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>

              <section className="border-border-hairline bg-surface-card rounded-[var(--radius-card)] border p-6 shadow-[var(--shadow-card-light)]">
                <div className="border-border-hairline flex items-center justify-between border-b pb-3">
                  <h3 className="text-text-primary text-base font-bold">
                    База знаний AI-агентов (RAG)
                  </h3>
                  <span className="tabular-price text-text-muted text-xs">
                    Файлов: {dashboardQuery.data.knowledgeSources.length} / 5
                  </span>
                </div>

                {!dashboardQuery.data.workspace.isPaidActive ? (
                  <div className="bg-status-warning-soft text-status-warning mt-4 rounded-[var(--radius-elevated)] p-4 text-xs">
                    <div className="font-bold">
                      Модуль RAG активируется после оплаты стартового пакета
                    </div>
                    <p className="text-text-primary mt-1">
                      После оплаты вы сможете загрузить до 5 PDF-файлов (прайсы,
                      регламенты, FAQ) для автоматического обучения вашего
                      AI-консультанта.
                    </p>
                  </div>
                ) : (
                  <div className="mt-4 space-y-2.5">
                    {dashboardQuery.data.knowledgeSources.map((src) => (
                      <div
                        key={src.id}
                        className="border-border-hairline bg-surface-elevated flex items-center justify-between rounded-[var(--radius-elevated)] border px-4 py-2.5 text-xs"
                      >
                        <span className="text-text-primary font-medium">
                          {src.fileName}
                        </span>
                        <span className="bg-surface-card text-text-secondary rounded-[var(--radius-badge)] px-2 py-0.5 font-semibold">
                          {src.status}
                        </span>
                      </div>
                    ))}
                    {showRagPanel && (
                      <div className="bg-surface-elevated text-text-secondary rounded-[var(--radius-elevated)] p-3 text-xs">
                        Загрузка новых PDF-документов доступна через подписанную
                        ссылку S3 РФ (лимит 15 МБ на файл).
                      </div>
                    )}
                  </div>
                )}
              </section>
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export const dynamic = "force-dynamic";

export default function WorkspaceDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="text-text-muted p-8 text-center text-sm">
          Загрузка кабинета...
        </div>
      }
    >
      <WorkspaceDashboardContent />
    </Suspense>
  );
}

import { notFound, redirect } from "next/navigation";
import { auth } from "~/server/auth";
import { db } from "~/server/db";
import { isFeatureEnabled } from "~/config/site.config";

export const dynamic = "force-dynamic";

export default async function HubDashboardPage() {
  if (!isFeatureEnabled("hub")) notFound();

  const session = await auth();
  if (!session?.user) redirect("/api/auth/signin");

  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const projects = await db.satelliteProject.findMany({
    include: {
      events: {
        orderBy: { createdAt: "desc" },
        take: 20,
      },
    },
    orderBy: { name: "asc" },
  });

  const [newLeads, paidPayments, incidents] = await Promise.all([
    db.satelliteEventLog.count({
      where: { eventType: "NEW_LEAD", createdAt: { gte: since } },
    }),
    db.satelliteEventLog.count({
      where: { eventType: "PAYMENT_PAID", createdAt: { gte: since } },
    }),
    db.satelliteEventLog.findMany({
      where: {
        isResolved: false,
        severity: { in: ["error", "fatal"] },
      },
      include: { project: true },
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
  ]);

  return (
    <main id="main-content" className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      <header className="mb-8">
        <p className="text-sm font-medium text-slate-500">Central Control Plane</p>
        <h1 className="text-3xl font-bold">Главный хаб</h1>
      </header>

      <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3" aria-label="Сводка за сутки">
        <Metric title="Проектов" value={projects.length} />
        <Metric title="Новые лиды" value={newLeads} />
        <Metric title="Оплаты" value={paidPayments} />
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-2" aria-label="Подключённые проекты">
        {projects.map((project) => {
          const latest = project.events[0];
          const latestBackup = project.events.find((event) => event.eventType === "BACKUP_OK");
          return (
            <article key={project.id} className="rounded-xl border bg-white p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-semibold">{project.name}</h2>
                  <p className="text-sm text-slate-500">{project.domain}</p>
                </div>
                <HealthBadge status={project.healthStatus} />
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-4 text-sm">
                <div><dt className="text-slate-500">Пресет</dt><dd>{project.preset}</dd></div>
                <div><dt className="text-slate-500">Release</dt><dd>{project.currentReleaseSha?.slice(0, 12) ?? "—"}</dd></div>
                <div><dt className="text-slate-500">DB latency</dt><dd>{project.dbLatencyMs == null ? "—" : `${project.dbLatencyMs} ms`}</dd></div>
                <div><dt className="text-slate-500">Heartbeat</dt><dd>{project.lastHeartbeatAt ? project.lastHeartbeatAt.toLocaleString("ru-RU") : "—"}</dd></div>
                <div><dt className="text-slate-500">Последний бэкап</dt><dd>{latestBackup ? latestBackup.createdAt.toLocaleString("ru-RU") : "—"}</dd></div>
              </dl>
              {latest && <p className="mt-4 text-xs text-slate-500">Последнее событие: {latest.eventType}</p>}
            </article>
          );
        })}
      </section>

      <section className="mt-8" aria-labelledby="incidents-title">
        <h2 id="incidents-title" className="mb-4 text-xl font-semibold">Критические инциденты</h2>
        <div className="overflow-hidden rounded-xl border">
          {incidents.length === 0 ? (
            <p className="p-5 text-sm text-slate-500">Активных критических инцидентов нет.</p>
          ) : incidents.map((incident) => (
            <article key={incident.id} className="border-b p-4 last:border-b-0">
              <p className="font-medium">{incident.project.name}</p>
              <p className="text-sm text-slate-600">{incident.eventType} · {incident.createdAt.toLocaleString("ru-RU")}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

function Metric({ title, value }: { title: string; value: number }) {
  return (
    <div className="rounded-xl border bg-white p-5">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-1 text-3xl font-bold">{value}</p>
    </div>
  );
}

function HealthBadge({ status }: { status: "ONLINE" | "DEGRADED" | "DOWN" }) {
  const labels = { ONLINE: "Online", DEGRADED: "Degraded", DOWN: "Down" } as const;
  const styles = {
    ONLINE: "bg-emerald-100 text-emerald-800",
    DEGRADED: "bg-amber-100 text-amber-800",
    DOWN: "bg-red-100 text-red-800",
  } as const;
  return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>{labels[status]}</span>;
}

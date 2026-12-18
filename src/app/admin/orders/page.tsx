import { OrdersAdminClient } from "~/components/admin/OrdersAdminClient";

export default function AdminOrdersPage() {
  return (
    <main className="mx-auto max-w-4xl px-4 pt-[calc(16px+env(safe-area-inset-top))] pb-16 md:px-8 md:pt-8">
      <div className="mb-6">
        <h1 className="text-[2.125rem] leading-[2.5625rem] font-bold tracking-[-0.022em]">
          Заявки и сметы
        </h1>
        <p className="mt-1.5 text-[15px] text-muted-foreground">
          Панель управления входящими заявками и расчётами из Конструктора.
        </p>
      </div>
      <OrdersAdminClient />
    </main>
  );
}

"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"client" | "stepup">("client");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [stepUpCode, setStepUpCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleClientLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/auth/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, companyName }),
      });
      const data = (await res.json()) as { ok?: boolean; workspaceId?: string; error?: string };
      if (!res.ok || !data.workspaceId) {
        setErrorMsg(data.error ?? "Не удалось выполнить вход");
        return;
      }
      router.push(`/workspace/dashboard?ws=${data.workspaceId}`);
    } catch {
      setErrorMsg("Ошибка соединения с сервером");
    } finally {
      setLoading(false);
    }
  };

  const handleStepUpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/auth/cp-step-up", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: stepUpCode }),
      });
      const data = (await res.json()) as { ok?: boolean; redirectTo?: string; error?: string };
      if (!res.ok || !data.redirectTo) {
        setErrorMsg(data.error ?? "Неверный код подтверждения");
        return;
      }
      router.push(data.redirectTo);
    } catch {
      setErrorMsg("Ошибка проверки кода");
    } finally {
      setLoading(false);
    }
  };
  return (
    <main data-density="storefront" className="flex min-h-screen items-center justify-center bg-surface-base px-4 py-12 text-text-primary">
      <div className="w-full max-w-md rounded-[var(--radius-card)] border border-border-hairline bg-surface-card p-6 shadow-[var(--shadow-card-light)] sm:p-8">
        <div className="flex items-center justify-between border-b border-border-hairline pb-4">
          <h1 className="text-[length:var(--text-h2)] font-bold text-text-primary">
            {mode === "client" ? "Вход в кабинет MIT3" : "Активация пульта (Step-Up)"}
          </h1>
          <button
            type="button"
            onClick={() => {
              setMode(mode === "client" ? "stepup" : "client");
              setErrorMsg(null);
            }}
            className="rounded-full bg-surface-elevated px-3 py-1 text-xs font-semibold text-text-secondary hover:text-text-primary"
          >
            {mode === "client" ? "Step-Up" : "Клиент"}
          </button>
        </div>

        {errorMsg && (
          <div className="mt-4 rounded-[var(--radius-control)] bg-status-error-soft px-4 py-3 text-xs font-semibold text-status-error">
            {errorMsg}
          </div>
        )}

        {mode === "client" ? (
          <form onSubmit={handleClientLogin} className="mt-5 space-y-4">
            <div>
              <label className="block text-xs font-semibold text-text-secondary">Рабочий Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.ru"
                className="mt-1.5 min-h-[2.75rem] w-full rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated px-4 py-2.5 text-base text-text-primary outline-none focus:border-border-focus"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-text-secondary">
                Название компании или проекта (необязательно)
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="ООО Вектор"
                className="mt-1.5 min-h-[2.75rem] w-full rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated px-4 py-2.5 text-base text-text-primary outline-none focus:border-border-focus"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="min-h-[2.75rem] w-full rounded-[var(--radius-control)] bg-accent-primary py-3 text-sm font-semibold text-text-inverse shadow-[var(--shadow-cta-glow)] hover:bg-accent-hover disabled:opacity-50"
            >
              {loading ? "Открываем кабинет..." : "Войти в рабочее пространство"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleStepUpSubmit} className="mt-5 space-y-4">
            <p className="text-xs text-text-secondary">
              Введите одноразовый код подтверждения.
            </p>
            <input
              type="password"
              value={stepUpCode}
              onChange={(e) => setStepUpCode(e.target.value)}
              placeholder="Код подтверждения"
              className="tabular-price min-h-[2.75rem] w-full rounded-[var(--radius-control)] border border-border-strong bg-surface-elevated px-4 py-2.5 text-center text-lg font-bold tracking-widest text-text-primary outline-none focus:border-border-focus"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="min-h-[2.75rem] w-full rounded-[var(--radius-control)] bg-accent-primary py-3 text-sm font-semibold text-text-inverse shadow-[var(--shadow-cta-glow)] hover:bg-accent-hover disabled:opacity-50"
            >
              {loading ? "Проверяем подпись..." : "Активировать пульт /workspace/cp"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

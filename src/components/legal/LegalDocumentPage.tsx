import Link from "next/link";
import ReactMarkdown, { type Components } from "react-markdown";

const markdownComponents: Components = {
  h2: ({ children }) => (
    <h2 className="border-border-hairline text-text-primary mt-8 border-b pb-2 text-xl font-bold">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-text-primary mt-5 text-lg font-semibold">{children}</h3>
  ),
  p: ({ children }) => (
    <p className="text-text-secondary mt-3 leading-7">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="text-text-secondary mt-3 list-disc space-y-2 pl-6">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="text-text-secondary mt-3 list-decimal space-y-2 pl-6">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1 leading-7">{children}</li>,
  strong: ({ children }) => (
    <strong className="text-text-primary font-semibold">{children}</strong>
  ),
  blockquote: ({ children }) => (
    <blockquote className="bg-status-warning-soft text-status-warning mt-4 rounded-[var(--radius-elevated)] p-4 text-sm">
      {children}
    </blockquote>
  ),
  a: ({ children, href }) => (
    <a
      href={href ?? "#"}
      className="text-accent-primary font-semibold underline underline-offset-4"
    >
      {children}
    </a>
  ),
};

interface LegalDocumentPageProps {
  title: string;
  documentName: string;
  version: string;
  effectiveDate: string;
  content: string;
}

export function LegalDocumentPage({
  title,
  documentName,
  version,
  effectiveDate,
  content,
}: LegalDocumentPageProps) {
  return (
    <main className="bg-surface-base text-text-primary min-h-screen px-4 py-8 sm:px-8 sm:py-12">
      <article className="border-border-hairline bg-surface-card mx-auto max-w-3xl rounded-[var(--radius-card)] border p-5 shadow-[var(--shadow-card-light)] sm:p-9">
        <p className="text-text-muted text-xs font-semibold tracking-wide uppercase">
          MIT3 · Правовые документы · {documentName}
        </p>
        <div className="text-text-secondary mt-5 flex flex-wrap gap-x-6 gap-y-2 text-xs">
          <span>
            Версия: <strong className="text-text-primary">{version}</strong>
          </span>
          <span>
            Дата вступления в силу:{" "}
            <strong className="text-text-primary">{effectiveDate}</strong>
          </span>
        </div>
        <h1 className="text-text-primary mt-5 text-[length:var(--text-h1)] leading-tight font-bold">
          {title}
        </h1>
        <div className="mt-6">
          <ReactMarkdown components={markdownComponents}>
            {content}
          </ReactMarkdown>
        </div>
        <nav
          aria-label="Другие правовые документы"
          className="border-border-hairline mt-10 flex flex-wrap gap-3 border-t pt-5"
        >
          <Link
            href="/legal/privacy"
            className="border-border-strong bg-surface-elevated text-text-primary hover:bg-surface-base inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] border px-4 text-sm font-semibold"
          >
            Политика конфиденциальности
          </Link>
          <Link
            href="/legal/offer"
            className="border-border-strong bg-surface-elevated text-text-primary hover:bg-surface-base inline-flex min-h-[2.75rem] items-center rounded-[var(--radius-control)] border px-4 text-sm font-semibold"
          >
            Оферта MIT3
          </Link>
        </nav>
      </article>
    </main>
  );
}

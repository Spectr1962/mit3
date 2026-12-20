import "~/styles/globals.css";

import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { TRPCReactProvider } from "~/trpc/react";
import { ThemeBootScript } from "~/components/theme/ThemeBootScript";
import { NavigationShell } from "~/components/navigation/NavigationShell";
import { PageTransitionShell } from "~/components/navigation/PageTransitionShell";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "mit3.ru — Экосистема цифрового маркетинга, PWA и AI-агентов",
  description: "Собственные PWA-витрины, RAG-агенты на базе прайсов и GEO/AEO-продвижение для бизнеса РФ.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" suppressHydrationWarning className={inter.variable}>
      <head>
        <ThemeBootScript />
      </head>
      <body className="min-h-screen bg-surface-base font-sans text-text-primary antialiased">
        <TRPCReactProvider>
          <NavigationShell />
          <div className="mit3-motion-layer pb-[calc(var(--ds-tab-bar-h)+1.5rem+env(safe-area-inset-bottom))] transition-[padding-left] duration-[var(--motion-duration-base)] ease-[var(--motion-spring-snappy)] md:pb-0 md:pl-[5.5rem] lg:pl-[var(--nav-offset,5.5rem)]">
            <PageTransitionShell>{children}</PageTransitionShell>
          </div>
        </TRPCReactProvider>
      </body>
    </html>
  );
}

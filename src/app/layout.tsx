import "~/styles/globals.css";

import { type Metadata, type Viewport } from "next";
import { Inter } from "next/font/google";
import { TRPCReactProvider } from "~/trpc/react";
import { ThemeProvider } from "~/components/hig/ThemeProvider";
import { AppShell } from "~/components/hig/AppShell";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-sans-fallback",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F2F2F7" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export const metadata: Metadata = {
  title: {
    default: "mit3 — Агентство комплексного цифрового маркетинга",
    template: "%s | mit3",
  },
  applicationName: "mit3",
  description:
    "Системное привлечение клиентов и рост выручки: готовые решения, 4-уровневый конструктор услуг, AI-агенты и быстрые PWA-платформы.",
  metadataBase: new URL("https://mit3.ru"),
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "mit3",
  },
  icons: {
    icon: [
      { url: "/icon-192x192.png?v=2", sizes: "192x192", type: "image/png" },
      { url: "/icon-512x512.png?v=2", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru" suppressHydrationWarning className={inter.variable}>
      <body className="min-h-dvh bg-background font-sans text-foreground antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TRPCReactProvider>
            <AppShell>{children}</AppShell>
          </TRPCReactProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

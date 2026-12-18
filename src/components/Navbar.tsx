import Link from "next/link";
import { buttonVariants } from "~/components/ui/button";
import { isFeatureEnabled } from "~/config/site.config";

const navItems = [
    { href: "/", label: "Главная", icon: "⌂" },
    { href: "/solutions", label: "Услуги", icon: "▦" },
    { href: "/pricing", label: "Цены", icon: "₽" },
    { href: "/blog", label: "Блог", icon: "▤" },
    { href: "/contacts", label: "Контакты", icon: "☎" },
];

export function Navbar() {
    return (
        <>
            {/* Верхняя шапка для компьютеров и мобильных устройств */}
            <header className="bg-background/80 sticky top-0 z-40 border-b backdrop-blur-md">
                <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
                    <Link href="/" className="flex items-center">
                        <img
                            src="/logo.png"
                            alt="mit3"
                            className="h-8 w-auto object-contain"
                        />
                    </Link>

                    {/* Навигация для десктопа */}
                    <nav className="hidden gap-6 md:flex">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
                            >
                                {item.label}
                            </Link>
                        ))}
                        {isFeatureEnabled("hub") && (
                            <Link href="/admin/hub" className="text-sm font-medium text-muted-foreground hover:text-foreground">
                                Хаб
                            </Link>
                        )}
                    </nav>

                    {/* Кнопка установки PWA и кнопка перехода к заявке */}
                    <div className="flex items-center gap-2">
                        <Link href="/contacts" className={buttonVariants({ size: "sm" })}>
                            Оставить заявку
                        </Link>
                    </div>
                </div>
            </header>

            {/* Нижнее мобильное меню с иконками (стиль нативного PWA) */}
            <nav className="bg-background fixed right-0 bottom-0 left-0 z-40 flex justify-around border-t py-2 md:hidden">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className="flex flex-col items-center gap-1 px-2 py-1 text-[11px] font-medium text-muted-foreground"
                    >
                        <span aria-hidden="true" className="text-sm">{item.icon}</span>
                        <span>{item.label}</span>
                    </Link>
                ))}
                {isFeatureEnabled("hub") && (
                    <Link href="/admin/hub" className="flex flex-col items-center gap-1 px-2 py-1 text-[11px] font-medium text-muted-foreground">
                        <span aria-hidden="true">⌘</span>
                        <span>Хаб</span>
                    </Link>
                )}
            </nav>
        </>
    );
}

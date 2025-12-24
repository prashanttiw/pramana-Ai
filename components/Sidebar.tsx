"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu, Home, Upload, Search, Pin, Settings, BookOpen } from "lucide-react"

// interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {}

export function Sidebar({ className }: React.HTMLAttributes<HTMLDivElement>) {
    const pathname = usePathname()

    const routes = [
        {
            label: "Dashboard",
            icon: Home,
            href: "/",
            active: pathname === "/",
        },
        {
            label: "Bulk Upload",
            icon: Upload,
            href: "/upload",
            active: pathname === "/upload",
        },
        {
            label: "Search Archive",
            icon: Search,
            href: "/search",
            active: pathname === "/search",
        },
        {
            label: "Pinned Items",
            icon: Pin,
            href: "/pinned",
            active: pathname === "/pinned",
        },
        {
            label: "Settings",
            icon: Settings,
            href: "/settings",
            active: pathname === "/settings",
        },
    ]

    return (
        <div className={cn("pb-12 h-screen border-r bg-background", className)}>
            <div className="space-y-4 py-4">
                <div className="px-3 py-2">
                    <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight text-primary flex items-center gap-2">
                        <BookOpen className="h-6 w-6" />
                        PramanaAI
                    </h2>
                    <p className="px-4 text-xs text-muted-foreground">
                        University Document Intelligence
                    </p>
                </div>
                <div className="px-3">
                    <div className="space-y-1">
                        {routes.map((route) => (
                            <Button
                                key={route.href}
                                variant={route.active ? "secondary" : "ghost"}
                                className={cn("w-full justify-start", route.active && "bg-secondary/10")}
                                asChild
                            >
                                <Link href={route.href}>
                                    <route.icon className={cn("mr-2 h-4 w-4", route.active ? "text-secondary" : "text-muted-foreground")} />
                                    {route.label}
                                </Link>
                            </Button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export function MobileSidebar() {
    return (
        <Sheet>
            <SheetTrigger asChild>
                <Button variant="ghost" className="md:hidden">
                    <Menu />
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="p-0 bg-background w-72">
                <Sidebar />
            </SheetContent>
        </Sheet>
    )
}

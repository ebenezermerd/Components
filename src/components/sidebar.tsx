"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Upload,
  MessageSquare,
  LogIn,
  UserPlus,
  MoreHorizontal,
  User,
  LayoutGrid,
  Layers,
} from "lucide-react";

const components = [
  {
    title: "Upload",
    href: "/components/upload",
    icon: Upload,
    description: "File upload zones",
  },
  {
    title: "Dialogs",
    href: "/components/dialogs",
    icon: MessageSquare,
    description: "Modal dialogs",
  },
  {
    title: "Sign In",
    href: "/components/sign-in",
    icon: LogIn,
    description: "Authentication forms",
  },
  {
    title: "Sign Up",
    href: "/components/sign-up",
    icon: UserPlus,
    description: "Registration forms",
  },
  {
    title: "Action Menu",
    href: "/components/action-menu",
    icon: MoreHorizontal,
    description: "Contextual actions",
  },
  {
    title: "Account Menu",
    href: "/components/account-menu",
    icon: User,
    description: "User account menus",
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-16 z-30 hidden h-[calc(100vh-4rem)] w-64 border-r bg-background lg:block">
      <ScrollArea className="h-full py-6">
        <div className="px-4">
          <Link
            href="/"
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent",
              pathname === "/" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
            )}
          >
            <LayoutGrid className="h-4 w-4" />
            Overview
          </Link>
          <Link
            href="/components"
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors hover:bg-accent",
              pathname === "/components" ? "bg-accent text-accent-foreground" : "text-muted-foreground"
            )}
          >
            <Layers className="h-4 w-4" />
            All Components
          </Link>
        </div>
        <div className="mt-4 px-4">
          <h4 className="mb-2 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Components
          </h4>
          <nav className="flex flex-col gap-1">
            {components.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent",
                    pathname === item.href
                      ? "bg-accent font-medium text-accent-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </div>
      </ScrollArea>
    </aside>
  );
}

export { components };

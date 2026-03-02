"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Layers, Menu, X, Github } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { components } from "@/components/sidebar";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-16 items-center px-6">
          <Button
            variant="ghost"
            size="icon"
            className="mr-2 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
              <Layers className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="text-lg font-bold tracking-tight">ComponentsLib</span>
          </Link>
          <nav className="ml-8 hidden items-center gap-6 md:flex">
            <Link
              href="/"
              className={cn(
                "text-sm transition-colors hover:text-foreground",
                pathname === "/" ? "text-foreground font-medium" : "text-muted-foreground"
              )}
            >
              Home
            </Link>
            <Link
              href="/components"
              className={cn(
                "text-sm transition-colors hover:text-foreground",
                pathname.startsWith("/components") ? "text-foreground font-medium" : "text-muted-foreground"
              )}
            >
              Components
            </Link>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://github.com/ebenezermerd/Components" target="_blank" rel="noopener noreferrer">
                <Github className="h-5 w-5" />
              </a>
            </Button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-background lg:hidden">
          <nav className="flex flex-col gap-1 p-4">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-accent",
                pathname === "/" ? "bg-accent" : ""
              )}
            >
              Overview
            </Link>
            <Link
              href="/components"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "rounded-lg px-4 py-3 text-sm font-medium transition-colors hover:bg-accent",
                pathname === "/components" ? "bg-accent" : ""
              )}
            >
              All Components
            </Link>
            <div className="mt-2 border-t pt-2">
              <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Components
              </p>
              {components.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block rounded-lg px-4 py-3 text-sm transition-colors hover:bg-accent",
                    pathname === item.href ? "bg-accent font-medium" : "text-muted-foreground"
                  )}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </nav>
        </div>
      )}
    </>
  );
}

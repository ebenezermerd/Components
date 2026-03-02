"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Upload,
  MessageSquare,
  LogIn,
  UserPlus,
  MoreHorizontal,
  User,
  ArrowRight,
  Copy,
  Eye,
  Code,
  Layers,
  Sparkles,
  Zap,
  Palette,
} from "lucide-react";

const featured = [
  {
    title: "Upload",
    href: "/components/upload",
    icon: Upload,
    description: "Drag & drop zones, image upload, compact pickers",
    gradient: "from-blue-500/10 to-cyan-500/10",
    iconColor: "text-blue-600",
  },
  {
    title: "Dialogs",
    href: "/components/dialogs",
    icon: MessageSquare,
    description: "Confirmation, form, and share modal dialogs",
    gradient: "from-violet-500/10 to-purple-500/10",
    iconColor: "text-violet-600",
  },
  {
    title: "Sign In",
    href: "/components/sign-in",
    icon: LogIn,
    description: "Simple, social, and split-screen auth forms",
    gradient: "from-emerald-500/10 to-green-500/10",
    iconColor: "text-emerald-600",
  },
  {
    title: "Sign Up",
    href: "/components/sign-up",
    icon: UserPlus,
    description: "Registration with multi-step flows",
    gradient: "from-orange-500/10 to-amber-500/10",
    iconColor: "text-orange-600",
  },
  {
    title: "Action Menu",
    href: "/components/action-menu",
    icon: MoreHorizontal,
    description: "Context menus with actions & shortcuts",
    gradient: "from-rose-500/10 to-pink-500/10",
    iconColor: "text-rose-600",
  },
  {
    title: "Account Menu",
    href: "/components/account-menu",
    icon: User,
    description: "User account dropdowns with avatars",
    gradient: "from-indigo-500/10 to-blue-500/10",
    iconColor: "text-indigo-600",
  },
];

const features = [
  {
    icon: Eye,
    title: "Live Preview",
    description: "See every component in action with interactive live previews before copying.",
  },
  {
    icon: Code,
    title: "Copy & Paste",
    description: "One-click copy for production-ready code. No package installs needed.",
  },
  {
    icon: Palette,
    title: "Fully Customizable",
    description: "Built with Tailwind CSS and Radix UI. Modify styles to match your brand.",
  },
  {
    icon: Zap,
    title: "TypeScript First",
    description: "Fully typed components with proper interfaces and excellent DX.",
  },
];

export default function HomePage() {
  return (
    <div className="space-y-20 pb-16">
      {/* Hero */}
      <section className="relative pt-8 pb-4">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-6 px-3 py-1 text-sm">
            <Sparkles className="mr-1.5 h-3.5 w-3.5" />
            18 Components &middot; 6 Categories
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Beautiful Components,{" "}
            <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-transparent">
              Ready to Ship
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted-foreground">
            A curated collection of production-ready UI components built with
            shadcn/ui, Tailwind CSS, and Radix UI. Preview, copy, and ship.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button size="lg" asChild>
              <Link href="/components">
                Browse Components
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href="https://github.com/ebenezermerd/Components" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section>
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">How It Works</h2>
          <p className="mt-2 text-muted-foreground">
            Three simple steps to add components to your project
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {[
            { step: "1", title: "Browse", desc: "Explore our collection of beautiful components organized by category." },
            { step: "2", title: "Preview", desc: "Toggle between live preview and source code to see exactly what you get." },
            { step: "3", title: "Copy", desc: "Copy the code with one click and paste it directly into your project." },
          ].map((item) => (
            <div key={item.step} className="text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                {item.step}
              </div>
              <h3 className="font-semibold text-lg">{item.title}</h3>
              <p className="mt-1.5 text-sm text-muted-foreground">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section>
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Built for Developers</h2>
          <p className="mt-2 text-muted-foreground">
            Everything you need for a great component library experience
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="rounded-xl border bg-card p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Component Collections */}
      <section>
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Component Collections</h2>
            <p className="mt-2 text-muted-foreground">
              Explore our organized set of production-ready components
            </p>
          </div>
          <Button variant="ghost" asChild>
            <Link href="/components">
              View all
              <ArrowRight className="ml-1.5 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group relative overflow-hidden rounded-xl border bg-card transition-all hover:shadow-lg hover:border-primary/20 hover:-translate-y-0.5"
              >
                <div className={`bg-gradient-to-br ${item.gradient} p-8 flex items-center justify-center`}>
                  <Icon className={`h-12 w-12 ${item.iconColor} opacity-50 transition-all group-hover:opacity-80 group-hover:scale-110`} />
                </div>
                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-lg">{item.title}</h3>
                    <Badge variant="outline" className="text-xs">
                      3 variants
                    </Badge>
                  </div>
                  <p className="mt-1.5 text-sm text-muted-foreground">{item.description}</p>
                  <div className="mt-3 flex items-center text-sm font-medium text-primary">
                    Explore
                    <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="rounded-2xl border bg-gradient-to-br from-primary/5 via-primary/3 to-transparent p-10 text-center">
        <div className="mx-auto max-w-lg">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary">
            <Layers className="h-7 w-7 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold">Start Building Today</h2>
          <p className="mt-3 text-muted-foreground">
            Browse our growing collection of components and ship faster with
            production-ready code.
          </p>
          <Button size="lg" className="mt-6" asChild>
            <Link href="/components">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

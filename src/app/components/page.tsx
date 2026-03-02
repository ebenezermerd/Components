"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Upload,
  MessageSquare,
  LogIn,
  UserPlus,
  MoreHorizontal,
  User,
  ArrowRight,
} from "lucide-react";

const componentGroups = [
  {
    title: "Upload",
    href: "/components/upload",
    icon: Upload,
    description: "Drag & drop zones, image upload, compact file pickers",
    count: 3,
    tags: ["Drag & Drop", "Image", "File"],
  },
  {
    title: "Dialogs",
    href: "/components/dialogs",
    icon: MessageSquare,
    description: "Confirmation modals, form dialogs, share dialogs",
    count: 3,
    tags: ["Modal", "Alert", "Form"],
  },
  {
    title: "Sign In",
    href: "/components/sign-in",
    icon: LogIn,
    description: "Simple, social login, and split-screen authentication forms",
    count: 3,
    tags: ["Auth", "Social", "Split"],
  },
  {
    title: "Sign Up",
    href: "/components/sign-up",
    icon: UserPlus,
    description: "Registration with multi-step flows and social sign-up",
    count: 3,
    tags: ["Auth", "Multi-Step", "Social"],
  },
  {
    title: "Action Menu",
    href: "/components/action-menu",
    icon: MoreHorizontal,
    description: "Context menus with actions, shortcuts, and nested submenus",
    count: 3,
    tags: ["Dropdown", "Context", "Actions"],
  },
  {
    title: "Account Menu",
    href: "/components/account-menu",
    icon: User,
    description: "User account dropdowns with avatars and profile information",
    count: 3,
    tags: ["User", "Avatar", "Profile"],
  },
];

export default function ComponentsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">All Components</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Browse our complete collection of {componentGroups.reduce((a, b) => a + b.count, 0)} beautifully crafted components across {componentGroups.length} categories.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {componentGroups.map((group) => {
          const Icon = group.icon;
          return (
            <Link
              key={group.href}
              href={group.href}
              className="group relative overflow-hidden rounded-xl border bg-card p-6 transition-all hover:shadow-md hover:border-primary/20"
            >
              <div className="flex items-start justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/15">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  {group.count} variants
                </Badge>
              </div>
              <div className="mt-4">
                <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                  {group.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                  {group.description}
                </p>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-md bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                View components
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

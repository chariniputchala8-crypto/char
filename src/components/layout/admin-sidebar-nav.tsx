
"use client";

import { cn } from "@/lib/utils";
import {
  Briefcase,
  LayoutDashboard,
  Settings,
  Users,
  Building2,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/admin/students", icon: Users, label: "Students" },
  { href: "/admin/placements", icon: Briefcase, label: "Placements" },
  { href: "/admin/companies", icon: Building2, label: "Companies" },
  { href: "/admin/settings", icon: Settings, label: "Settings" },
];

export function AdminSidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="grid items-start px-4 text-sm font-medium">
      {navItems.map(({ href, icon: Icon, label }) => (
        <Link
          key={label}
          href={href}
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
            pathname === href && "bg-muted text-primary"
          )}
        >
          <Icon className="h-4 w-4" />
          {label}
        </Link>
      ))}
    </nav>
  );
}

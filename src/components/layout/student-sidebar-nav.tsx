
"use client";

import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import {
  Briefcase,
  CalendarCheck,
  LayoutDashboard,
  FileText,
  MessagesSquare,
  Map,
  Calendar as CalendarIcon,
  PieChart,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/dashboard/attendance", icon: CalendarCheck, label: "Attendance" },
  { href: "/dashboard/placements", icon: Briefcase, label: "Placements", badge: "6" },
  { href: "/dashboard/events", icon: CalendarIcon, label: "Events" },
  { href: "/dashboard/resume", icon: FileText, label: "Resume Assistant" },
  { href: "/dashboard/interview-simulator", icon: MessagesSquare, label: "Interview Simulator" },
  { href: "/dashboard/skill-roadmap", icon: Map, label: "Skill Roadmap" },
  { href: "/dashboard/balance-tracker", icon: PieChart, label: "Balance Tracker" },
];

export function StudentSidebarNav() {
  const pathname = usePathname();

  return (
    <nav className="grid items-start px-4 text-sm font-medium">
      {navItems.map(({ href, icon: Icon, label, badge }) => (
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
          {badge && (
            <Badge className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
              {badge}
            </Badge>
          )}
        </Link>
      ))}
    </nav>
  );
}

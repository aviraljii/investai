"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  TrendingUp,
  ArrowLeftRight,
  CalendarClock,
  PieChart,
  Rocket,
  Bitcoin,
  Coins,
  DollarSign,
  Briefcase,
  Receipt,
  Settings,
  Bell,
  Newspaper,
  Eye,
  X,
  Trophy,
  GraduationCap,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const navGroups = [
  {
    label: "Overview",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
      { href: "/portfolio", label: "Portfolio", icon: Briefcase },
    ],
  },
  {
    label: "Markets",
    items: [
      { href: "/stocks", label: "Stocks", icon: TrendingUp },
      { href: "/trading", label: "Trading", icon: ArrowLeftRight },
      { href: "/watchlist", label: "Watchlist", icon: Eye },
    ],
  },
  {
    label: "Investments",
    items: [
      { href: "/sip", label: "SIP", icon: CalendarClock },
      { href: "/mutual-funds", label: "Mutual Funds", icon: PieChart },
      { href: "/ipo", label: "IPO", icon: Rocket },
    ],
  },
  {
    label: "Alternative",
    items: [
      { href: "/crypto", label: "Crypto", icon: Bitcoin },
      { href: "/gold-silver", label: "Gold & Silver", icon: Coins },
      { href: "/forex", label: "Forex", icon: DollarSign },
    ],
  },
  {
    label: "Activity",
    items: [
      { href: "/transactions", label: "Transactions", icon: Receipt },
      { href: "/alerts", label: "Alerts", icon: Bell },
      { href: "/news", label: "News", icon: Newspaper },
    ],
  },
  {
    label: "More",
    items: [
      { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
      { href: "/learn", label: "Learn", icon: GraduationCap },
      { href: "/settings", label: "Settings", icon: Settings },
    ],
  },
];

export function Sidebar({ open, onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-dvh w-72 flex-col border-r border-sidebar-border bg-sidebar transition-transform duration-300 lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-sidebar-border px-4">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary shadow-sm">
              <TrendingUp className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <span className="text-lg font-bold text-sidebar-foreground">
                InvestAI
              </span>
              <p className="text-[10px] text-muted-foreground">Paper Trading</p>
            </div>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Navigation */}
        <ScrollArea className="flex-1 px-3 py-4">
          <nav className="flex flex-col gap-6">
            {navGroups.map((group) => (
              <div key={group.label}>
                <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  {group.label}
                </p>
                <ul className="flex flex-col gap-1">
                  {group.items.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={onClose}
                          className={cn(
                            "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all",
                            isActive
                              ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-sm"
                              : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                          )}
                        >
                          <item.icon className={cn(
                            "h-5 w-5 shrink-0 transition-transform",
                            !isActive && "group-hover:scale-110"
                          )} />
                          <span className="flex-1">{item.label}</span>
                          {isActive && (
                            <ChevronRight className="h-4 w-4 opacity-60" />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </nav>
        </ScrollArea>

        {/* Footer */}
        <div className="shrink-0 border-t border-sidebar-border p-4">
          <div className="rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 p-4">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/20">
                <Rocket className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">
                  Paper Mode Active
                </p>
                <p className="text-[10px] text-muted-foreground">
                  Trade risk-free
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

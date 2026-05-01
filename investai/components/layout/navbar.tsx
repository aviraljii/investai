"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Menu,
  Bell,
  Sun,
  Moon,
  Search,
  LogOut,
  User,
  Settings,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/lib/store";
import { marketIndices } from "@/lib/data";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onMenuClick: () => void;
}

export function Navbar({ onMenuClick }: NavbarProps) {
  const router = useRouter();
  const { theme, toggleTheme, user, logout, alerts, balance } = useAppStore();
  const [searchQuery, setSearchQuery] = useState("");

  const activeAlerts = alerts.filter((a) => a.isActive).length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/stocks?search=${encodeURIComponent(searchQuery)}`);
      setSearchQuery("");
    }
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      {/* Market Ticker Bar */}
      <div className="hidden border-b border-border/50 bg-muted/30 px-4 py-1.5 lg:block">
        <div className="flex items-center gap-6 overflow-x-auto">
          {marketIndices.map((index) => (
            <div key={index.name} className="flex shrink-0 items-center gap-2 text-sm">
              <span className="font-medium text-foreground">{index.name}</span>
              <span className="font-semibold text-foreground">
                {index.value.toLocaleString("en-IN")}
              </span>
              <Badge
                variant="outline"
                className={cn(
                  "border-0 text-[11px] font-semibold",
                  index.change >= 0
                    ? "bg-success/10 text-success"
                    : "bg-destructive/10 text-destructive"
                )}
              >
                {index.change >= 0 ? "+" : ""}
                {index.changePercent.toFixed(2)}%
              </Badge>
            </div>
          ))}
        </div>
      </div>

      {/* Main Navbar */}
      <div className="flex h-14 items-center gap-4 px-4 lg:px-6">
        {/* Menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 lg:hidden"
          onClick={onMenuClick}
        >
          <Menu className="h-5 w-5" />
        </Button>

        {/* Search */}
        <form onSubmit={handleSearch} className="hidden flex-1 lg:block lg:max-w-sm">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search stocks, crypto, funds..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-9 w-full border-0 bg-muted/50 pl-9 text-sm focus-visible:ring-1"
            />
          </div>
        </form>

        {/* Mobile Search Button */}
        <Button
          variant="ghost"
          size="icon"
          className="shrink-0 lg:hidden"
          onClick={() => router.push("/stocks")}
        >
          <Search className="h-5 w-5" />
        </Button>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Balance */}
        <div className="hidden items-center gap-2 rounded-lg bg-gradient-to-r from-primary/10 to-primary/5 px-3 py-1.5 sm:flex">
          <Wallet className="h-4 w-4 text-primary" />
          <div>
            <p className="text-[10px] font-medium text-muted-foreground">Balance</p>
            <p className="text-sm font-bold text-foreground">
              {formatCurrency(balance)}
            </p>
          </div>
        </div>

        {/* Alerts */}
        <Button
          variant="ghost"
          size="icon"
          className="relative shrink-0"
          onClick={() => router.push("/alerts")}
        >
          <Bell className="h-5 w-5" />
          {activeAlerts > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">
              {activeAlerts}
            </span>
          )}
        </Button>

        {/* Theme toggle */}
        <Button variant="ghost" size="icon" className="shrink-0" onClick={toggleTheme}>
          {theme === "light" ? (
            <Moon className="h-5 w-5" />
          ) : (
            <Sun className="h-5 w-5" />
          )}
        </Button>

        {/* User menu */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="ghost"
              className="flex items-center gap-2 px-2"
            >
              <Avatar className="h-8 w-8">
                <AvatarFallback className="bg-primary text-sm font-semibold text-primary-foreground">
                  {user?.name?.charAt(0).toUpperCase() || "U"}
                </AvatarFallback>
              </Avatar>
              <span className="hidden text-sm font-medium md:inline-block">
                {user?.name || "User"}
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <div className="px-2 py-2">
              <p className="text-sm font-semibold">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => router.push("/settings")}>
              <User className="mr-2 h-4 w-4" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push("/settings")}>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={handleLogout}
              className="text-destructive focus:bg-destructive/10 focus:text-destructive"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

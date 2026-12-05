"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Bell,
  Bookmark,
  Building2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Globe2,
  Laptop,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  Moon,
  Search,
  Settings,
  Sun,
  User,
  X,
} from "lucide-react";
import { cn, formatRelativeDate } from "@/lib/utils";
import { useAppStore } from "./providers";
import { BrandLogo } from "./brand-logo";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const NAV_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/jobs", label: "Find Jobs", icon: Search },
  { href: "/jobs/india", label: "India Jobs", icon: MapPin },
  { href: "/jobs/international", label: "International Jobs", icon: Globe2 },
  { href: "/jobs/remote", label: "Remote Jobs", icon: Laptop },
  { href: "/freelance", label: "Freelance Projects", icon: Code2 },
  { href: "/companies", label: "Companies", icon: Building2 },
  { href: "/saved", label: "Saved Jobs", icon: Bookmark },
  { href: "/applications", label: "My Applications", icon: ClipboardCheck },
  { href: "/alerts", label: "Job Alerts", icon: Bell },
  { href: "/settings", label: "Settings & Admin", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    theme,
    toggleTheme,
    savedJobs,
    applications,
    notifications,
    markAllNotificationsRead,
    profile,
    hydrated,
    authUsername,
    logout,
  } = useAppStore();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [globalQuery, setGlobalQuery] = useState("");
  const [quickLocation, setQuickLocation] = useState("all");
  const [notifOpen, setNotifOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
  };

  const unreadCount = hydrated ? notifications.filter((n) => !n.read).length : 0;

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (globalQuery.trim()) params.set("q", globalQuery.trim());
    if (quickLocation === "india") {
      router.push(`/jobs/india${params.toString() ? `?${params}` : ""}`);
    } else if (quickLocation === "gujarat") {
      router.push(`/jobs/india/gujarat${params.toString() ? `?${params}` : ""}`);
    } else if (quickLocation === "remote") {
      router.push(`/jobs/remote${params.toString() ? `?${params}` : ""}`);
    } else if (quickLocation === "international") {
      router.push(`/jobs/international${params.toString() ? `?${params}` : ""}`);
    } else {
      router.push(`/jobs${params.toString() ? `?${params}` : ""}`);
    }
  };

  const renderSidebar = (isMobile = false) => {
    const isCollapsed = isMobile ? false : collapsed;
    return (
      <div className="flex h-full flex-col bg-[#FFFDF9] dark:bg-stone-900">
        <div
          className={cn(
            "flex h-16 items-center border-b border-[#F3E8DD] px-4 dark:border-stone-800",
            isCollapsed ? "justify-center" : "justify-between"
          )}
        >
          <Link href="/" onClick={() => setMobileOpen(false)}>
            <BrandLogo collapsed={isCollapsed} />
          </Link>
          {!isMobile && (
            <button
              type="button"
              onClick={() => setCollapsed((c) => !c)}
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="hidden rounded-lg p-1.5 text-[#78716C] transition-colors hover:bg-[#FFF7ED] hover:text-orange-800 lg:inline-flex dark:text-stone-400 dark:hover:bg-stone-800 cursor-pointer"
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-2.5 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            const count = !hydrated
              ? undefined
              : item.href === "/saved"
              ? savedJobs.length
              : item.href === "/applications"
              ? applications.length
              : item.href === "/alerts"
              ? unreadCount
              : undefined;

            return (
              <Link
                key={item.href}
                href={item.href}
                title={isCollapsed ? item.label : undefined}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "group relative flex items-center rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-150",
                  isCollapsed ? "justify-center" : "justify-between",
                  active
                    ? "bg-[#FFF7ED] text-orange-900 dark:bg-orange-950/40 dark:text-amber-300"
                    : "text-[#78716C] hover:bg-[#FFF7ED]/60 hover:text-[#292524] dark:text-stone-400 dark:hover:bg-stone-800/70 dark:hover:text-stone-100"
                )}
              >
                {active && (
                  <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-amber-500" />
                )}
                <span className="flex items-center gap-3">
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform duration-150 group-hover:scale-105",
                      active
                        ? "text-orange-600 dark:text-amber-400"
                        : "text-[#78716C] group-hover:text-orange-600 dark:text-stone-400"
                    )}
                  />
                  {!isCollapsed && <span>{item.label}</span>}
                </span>
                {!isCollapsed && count !== undefined && count > 0 && (
                  <span className="rounded-full bg-amber-500 px-2 py-0.5 text-[11px] font-semibold text-white">
                    {count}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-[#F3E8DD] p-3 dark:border-stone-800">
          <Link
            href="/profile"
            title={isCollapsed ? profile.name : undefined}
            onClick={() => setMobileOpen(false)}
            className={cn(
              "flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
              isCollapsed && "justify-center",
              pathname === "/profile"
                ? "bg-[#FFF7ED] text-orange-900 dark:bg-orange-950/40 dark:text-amber-300"
                : "text-[#78716C] hover:bg-[#FFF7ED]/70 hover:text-[#292524] dark:text-stone-400 dark:hover:bg-stone-800"
            )}
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-amber-300">
              <User className="h-3.5 w-3.5" />
            </div>
            {!isCollapsed && (
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-[#292524] dark:text-stone-100">
                  {profile.name}
                </div>
                <div className="truncate text-[10px] text-[#78716C]">
                  {authUsername ? `Signed in • ${authUsername}` : "Profile & CV Kit"}
                </div>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            title={isCollapsed ? "Logout" : undefined}
            className={cn(
              "flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium text-[#78716C] transition-colors hover:bg-red-50 hover:text-red-700 disabled:opacity-50 dark:text-stone-400 dark:hover:bg-red-950/30 dark:hover:text-red-300 cursor-pointer",
              isCollapsed && "justify-center"
            )}
          >
            <LogOut className="h-4 w-4 shrink-0" />
            {!isCollapsed && <span>{loggingOut ? "Signing out..." : "Logout"}</span>}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-[#FFFBF7] text-[#292524] dark:bg-stone-950 dark:text-stone-100">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 border-r border-[#F3E8DD] transition-all duration-200 lg:block dark:border-stone-800",
          collapsed ? "w-[74px]" : "w-64"
        )}
      >
        <div className="sticky top-0 h-screen">{renderSidebar(false)}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-stone-950/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-64 shadow-xl animate-toast-in">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-[#78716C] hover:bg-[#FFF7ED] dark:hover:bg-stone-800 cursor-pointer"
              aria-label="Close navigation"
            >
              <X className="h-5 w-5" />
            </button>
            {renderSidebar(true)}
          </aside>
        </div>
      )}

      {/* Main Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Navigation */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[#F3E8DD] bg-white/95 px-4 backdrop-blur-sm lg:px-6 dark:border-stone-800 dark:bg-stone-900/95">
          <div className="flex flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-xl p-2 text-[#78716C] hover:bg-[#FFF7ED] hover:text-orange-800 lg:hidden dark:text-stone-300 dark:hover:bg-stone-800 cursor-pointer"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link href="/" className="lg:hidden">
              <BrandLogo />
            </Link>

            <form
              onSubmit={handleGlobalSearch}
              className="hidden flex-1 max-w-2xl items-center gap-2 sm:flex"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
                <Input
                  value={globalQuery}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                  placeholder="Search React, Next.js, TypeScript, Surat, Ahmedabad..."
                  className="pl-9"
                />
              </div>
              <select
                value={quickLocation}
                onChange={(e) => setQuickLocation(e.target.value)}
                aria-label="Quick location selector"
                className="h-9 rounded-xl border border-[#F3E8DD] bg-white px-2.5 text-xs font-medium text-[#292524] focus:border-orange-400 focus:outline-none focus:ring-2 focus:ring-orange-300/70 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200"
              >
                <option value="all">All Locations</option>
                <option value="gujarat">Gujarat, India</option>
                <option value="india">All India</option>
                <option value="remote">Remote Worldwide</option>
                <option value="international">International</option>
              </select>
              <Button type="submit" size="sm">
                Search
              </Button>
            </form>
          </div>

          <div className="flex items-center gap-2">
            {/* Notifications */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setNotifOpen((o) => !o)}
                aria-label="Notifications"
                className="relative"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-orange-500" />
                )}
              </Button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-2xl border border-[#F3E8DD] bg-white p-3 shadow-xl animate-modal-pop dark:border-stone-800 dark:bg-stone-900">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#78716C]">
                      Job Alerts ({unreadCount} new)
                    </span>
                    <button
                      type="button"
                      onClick={markAllNotificationsRead}
                      className="text-xs font-medium text-orange-600 hover:underline cursor-pointer"
                    >
                      Mark read
                    </button>
                  </div>
                  {notifications.length === 0 ? (
                    <p className="py-4 text-center text-xs text-[#78716C]">
                      No alert matches yet. Configure alerts on the Job Alerts page.
                    </p>
                  ) : (
                    <div className="max-h-64 space-y-2 overflow-y-auto">
                      {notifications.slice(0, 8).map((n) => (
                        <Link
                          key={n.id}
                          href={n.jobId ? `/jobs/${encodeURIComponent(n.jobId)}` : "/alerts"}
                          onClick={() => setNotifOpen(false)}
                          className={cn(
                            "block rounded-xl p-2.5 text-xs transition-colors hover:bg-[#FFF7ED] dark:hover:bg-stone-800",
                            !n.read && "bg-[#FFF7ED]/80 dark:bg-orange-950/30"
                          )}
                        >
                          <div className="font-semibold text-[#292524] dark:text-stone-100">
                            {n.title}
                          </div>
                          <div className="text-[#78716C] dark:text-stone-400">
                            {n.message}
                          </div>
                          <div className="mt-1 text-[10px] text-stone-400">
                            {formatRelativeDate(n.createdAt)}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-[#78716C]" />
              )}
            </Button>

            <Link href="/profile">
              <Button variant="outline" size="sm" className="hidden md:inline-flex">
                <User className="h-3.5 w-3.5 text-orange-600" />
                {profile.name}
              </Button>
            </Link>

            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              loading={loggingOut}
              aria-label="Logout"
              title="Sign out"
              className="text-[#78716C] hover:text-red-700 dark:text-stone-300 dark:hover:text-red-300"
            >
              {!loggingOut && <LogOut className="h-3.5 w-3.5" />}
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}

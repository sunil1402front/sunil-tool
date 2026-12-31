"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  Atom,
  Bookmark,
  Briefcase,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Globe,
  History,
  Laptop,
  LayoutDashboard,
  LayoutTemplate,
  LogOut,
  MapPin,
  Menu,
  Moon,
  Search,
  Server,
  Settings,
  Sun,
  Terminal,
  User,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "./providers";
import { BrandLogo } from "./brand-logo";
import { Input } from "./ui/input";
import { Button } from "./ui/button";

const MAIN_MENU_ITEMS = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/freelance", label: "Freelance Projects", icon: Briefcase },
  { href: "/jobs/remote", label: "Remote Jobs", icon: Laptop },
  { href: "/jobs/onsite", label: "On-Site Jobs", icon: Building2 },
];

const DEV_CATEGORY_ITEMS = [
  { href: "/jobs/category/react", label: "React Developer", icon: Atom },
  { href: "/jobs/category/frontend", label: "Frontend Developer", icon: LayoutTemplate },
  { href: "/jobs/category/nextjs", label: "Next.js Developer", icon: Terminal },
  { href: "/jobs/category/web", label: "Web Developer", icon: Globe },
];

const PHP_LARAVEL_ITEMS = [
  { href: "/php-laravel?tab=php-jobs", tab: "php-jobs", label: "PHP Developer Jobs" },
  { href: "/php-laravel?tab=laravel-jobs", tab: "laravel-jobs", label: "Laravel Developer Jobs" },
  { href: "/php-laravel?tab=php-freelance", tab: "php-freelance", label: "PHP Freelance Projects" },
  { href: "/php-laravel?tab=laravel-freelance", tab: "laravel-freelance", label: "Laravel Freelance Projects" },
  { href: "/php-laravel?tab=remote-php-laravel", tab: "remote-php-laravel", label: "Remote PHP/Laravel Jobs" },
  { href: "/php-laravel?tab=gujarat-php", tab: "gujarat-php", label: "Ahmedabad & Gujarat Opportunities" },
];

const OTHER_ITEMS = [
  { href: "/saved", label: "Saved Jobs", icon: Bookmark },
  { href: "/applications", label: "Applied Jobs", icon: ClipboardCheck },
  { href: "/recent", label: "Recently Viewed", icon: History },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const {
    theme,
    toggleTheme,
    savedJobs,
    applications,
    recentlyViewed,
    profile,
    hydrated,
    authUsername,
    logout,
  } = useAppStore();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [phpExpanded, setPhpExpanded] = useState(true);
  const [globalQuery, setGlobalQuery] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await logout();
  };

  const handleGlobalSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = globalQuery.trim();
    router.push(q ? `/jobs?q=${encodeURIComponent(q)}` : "/jobs");
  };

  const activePhpTab = pathname === "/php-laravel" ? searchParams.get("tab") || "php-jobs" : null;

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const getCountForHref = (href: string): number | undefined => {
    if (!hydrated) return undefined;
    if (href === "/saved") return savedJobs.length;
    if (href === "/applications") return applications.length;
    if (href === "/recent") return recentlyViewed.length;
    return undefined;
  };

  const renderNavLink = (
    item: { href: string; label: string; icon: React.ComponentType<{ className?: string }> },
    isCollapsed: boolean
  ) => {
    const Icon = item.icon;
    const active = isRouteActive(item.href);
    const count = getCountForHref(item.href);

    return (
      <Link
        key={item.href}
        href={item.href}
        title={isCollapsed ? item.label : undefined}
        onClick={() => setMobileOpen(false)}
        className={cn(
          "group relative flex items-center rounded-lg px-3 py-2 text-[13px] font-medium transition-colors duration-150",
          isCollapsed ? "justify-center" : "justify-between",
          active
            ? "bg-blue-50 text-[#1D4ED8] dark:bg-blue-950/50 dark:text-blue-300"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/80 dark:hover:text-slate-100"
        )}
      >
        {active && (
          <span className="absolute left-0 top-1.5 bottom-1.5 w-0.5 rounded-r-full bg-[#1D4ED8] dark:bg-blue-400" />
        )}
        <span className="flex items-center gap-2.5 min-w-0">
          <Icon
            className={cn(
              "h-4 w-4 shrink-0",
              active
                ? "text-[#1D4ED8] dark:text-blue-400"
                : "text-slate-400 group-hover:text-slate-700 dark:text-slate-500 dark:group-hover:text-slate-300"
            )}
          />
          {!isCollapsed && <span className="truncate">{item.label}</span>}
        </span>
        {!isCollapsed && count !== undefined && count > 0 && (
          <span className="ml-2 rounded-full bg-slate-200 px-1.5 py-0.5 text-[10px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
            {count}
          </span>
        )}
      </Link>
    );
  };

  const renderSidebar = (isMobile = false) => {
    const isCollapsed = isMobile ? false : collapsed;
    return (
      <div className="flex h-full flex-col bg-white dark:bg-slate-900">
        <div
          className={cn(
            "flex h-16 shrink-0 items-center border-b border-slate-200 px-4 dark:border-slate-800",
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
              className="hidden rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 lg:inline-flex dark:hover:bg-slate-800 cursor-pointer"
            >
              {isCollapsed ? (
                <ChevronRight className="h-4 w-4" />
              ) : (
                <ChevronLeft className="h-4 w-4" />
              )}
            </button>
          )}
        </div>

        <nav className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
          {/* MAIN MENU */}
          <div className="space-y-1">
            {!isCollapsed && (
              <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Main Menu
              </div>
            )}
            {MAIN_MENU_ITEMS.map((item) => renderNavLink(item, isCollapsed))}
          </div>

          {/* DEVELOPMENT CATEGORIES */}
          <div className="space-y-1">
            {!isCollapsed && (
              <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Development Categories
              </div>
            )}
            {DEV_CATEGORY_ITEMS.map((item) => renderNavLink(item, isCollapsed))}
          </div>

          {/* PHP & LARAVEL SECTION */}
          <div className="space-y-1">
            {isCollapsed ? (
              renderNavLink(
                { href: "/php-laravel", label: "PHP & Laravel", icon: Server },
                true
              )
            ) : (
              <div>
                <button
                  type="button"
                  onClick={() => setPhpExpanded((e) => !e)}
                  className={cn(
                    "flex w-full items-center justify-between rounded-lg px-3 py-2 text-[13px] font-semibold transition-colors cursor-pointer",
                    pathname === "/php-laravel"
                      ? "bg-blue-50 text-[#1D4ED8] dark:bg-blue-950/50 dark:text-blue-300"
                      : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/80"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Code2 className="h-4 w-4 shrink-0 text-[#1D4ED8] dark:text-blue-400" />
                    <span>PHP &amp; Laravel</span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 text-slate-400 transition-transform duration-150",
                      phpExpanded ? "rotate-0" : "-rotate-90"
                    )}
                  />
                </button>
                {phpExpanded && (
                  <div className="mt-1 space-y-0.5 border-l border-slate-200 pl-3 ml-4 dark:border-slate-800">
                    {PHP_LARAVEL_ITEMS.map((sub) => {
                      const subActive = activePhpTab === sub.tab;
                      return (
                        <Link
                          key={sub.tab}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                            subActive
                              ? "bg-blue-50 text-[#1D4ED8] font-semibold dark:bg-blue-950/50 dark:text-blue-300"
                              : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                          )}
                        >
                          {sub.tab === "gujarat-php" && (
                            <MapPin className="h-3 w-3 shrink-0 text-emerald-600" />
                          )}
                          <span className="truncate">{sub.label}</span>
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* OTHER */}
          <div className="space-y-1">
            {!isCollapsed && (
              <div className="px-3 pb-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Other
              </div>
            )}
            {OTHER_ITEMS.map((item) => renderNavLink(item, isCollapsed))}
          </div>
        </nav>

        <div className="space-y-1.5 border-t border-slate-200 p-3 dark:border-slate-800">
          <Link
            href="/profile"
            title={isCollapsed ? profile.name : undefined}
            onClick={() => setMobileOpen(false)}
            className={cn(
              "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              isCollapsed && "justify-center",
              pathname === "/profile"
                ? "bg-blue-50 text-[#1D4ED8] dark:bg-blue-950/50 dark:text-blue-300"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800"
            )}
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F172A] text-white dark:bg-blue-600">
              <User className="h-3.5 w-3.5" />
            </div>
            {!isCollapsed && (
              <div className="min-w-0">
                <div className="truncate text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {profile.name}
                </div>
                <div className="truncate text-[10px] text-slate-500">
                  {authUsername ? `Signed in • ${authUsername}` : "Profile & Resume"}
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
              "flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-500 transition-colors hover:bg-red-50 hover:text-red-700 disabled:opacity-50 dark:text-slate-400 dark:hover:bg-red-950/30 dark:hover:text-red-300 cursor-pointer",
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
    <div className="flex min-h-screen bg-[#F8FAFC] text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      {/* Desktop Fixed Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 border-r border-slate-200 transition-all duration-200 lg:block dark:border-slate-800",
          collapsed ? "w-[70px]" : "w-64"
        )}
      >
        <div className="sticky top-0 h-screen">{renderSidebar(false)}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 w-64 shadow-xl">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Close navigation"
            >
              <X className="h-5 w-5" />
            </button>
            {renderSidebar(true)}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm lg:px-6 dark:border-slate-800 dark:bg-slate-900/95">
          <div className="flex flex-1 items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link href="/" className="lg:hidden">
              <BrandLogo />
            </Link>

            <form
              onSubmit={handleGlobalSearch}
              className="hidden flex-1 max-w-xl items-center gap-2 sm:flex"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={globalQuery}
                  onChange={(e) => setGlobalQuery(e.target.value)}
                  placeholder="Search React, Next.js, Laravel jobs or companies..."
                  className="pl-9 bg-slate-50/70 dark:bg-slate-950"
                />
              </div>
              <Button type="submit" size="sm">
                Search
              </Button>
            </form>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-500" />
              )}
            </Button>

            <Link href="/profile">
              <Button variant="outline" size="sm" className="hidden md:inline-flex">
                <User className="h-3.5 w-3.5 text-[#1D4ED8]" />
                {profile.name}
              </Button>
            </Link>

            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              loading={loggingOut}
              aria-label="Logout"
              className="text-slate-600 hover:text-red-700 dark:text-slate-300"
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

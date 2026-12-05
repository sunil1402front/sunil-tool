"use client";

import React, { Suspense, useEffect, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  Eye,
  EyeOff,
  Lock,
  Moon,
  ShieldCheck,
  Sun,
  User,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function LoginForm() {
  const searchParams = useSearchParams();
  const nextParam = searchParams.get("next") || "/";

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [themeOverride, setThemeOverride] = useState<"light" | "dark" | null>(null);

  const storedTheme = useSyncExternalStore(
    () => () => {},
    () => {
      try {
        return window.localStorage.getItem("devjobs_theme") === "dark" ? "dark" : "light";
      } catch {
        return "light";
      }
    },
    () => "light"
  );

  const theme = themeOverride ?? storedTheme;

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setThemeOverride(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      window.localStorage.setItem("devjobs_theme", next);
    } catch {
      // ignore storage errors
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!identifier.trim() || !password) {
      setError("Please enter both your username/email and password.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          identifier: identifier.trim(),
          password,
          next: nextParam,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        redirectTo?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error || "Invalid username/email or password.");
        return;
      }

      const target =
        data.redirectTo && data.redirectTo.startsWith("/") ? data.redirectTo : "/";
      window.location.replace(target);
    } catch {
      setError("Unable to reach the server. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-between bg-[#FFFBF7] px-4 py-8 text-[#292524] dark:bg-stone-950 dark:text-stone-100">
      {/* Top Bar */}
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between">
        <BrandLogo />
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          type="button"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4 text-amber-400" />
          ) : (
            <Moon className="h-4 w-4 text-[#78716C]" />
          )}
        </Button>
      </div>

      {/* Centered Login Card */}
      <div className="mx-auto my-8 w-full max-w-md">
        <Card className="p-6 sm:p-8 shadow-sm">
          <div className="mb-6 space-y-2 text-center">
            <div className="mx-auto inline-flex items-center gap-1.5 rounded-full border border-orange-200 bg-[#FFF7ED] px-3 py-1 text-xs font-medium text-orange-800 dark:border-orange-900/60 dark:bg-orange-950/40 dark:text-amber-300">
              <ShieldCheck className="h-3.5 w-3.5 text-orange-600 dark:text-amber-400" />
              Private Personal Portal
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#292524] dark:text-stone-100">
              Sign in to sunil.dev
            </h1>
            <p className="text-xs text-[#78716C] dark:text-stone-400">
              Enter your configured owner credentials to access your dashboard, saved jobs,
              and private CV kit.
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <label
                htmlFor="identifier"
                className="block text-xs font-semibold text-[#292524] dark:text-stone-200"
              >
                Username or Email
              </label>
              <div className="relative">
                <User className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
                <Input
                  id="identifier"
                  name="identifier"
                  type="text"
                  autoComplete="username"
                  autoFocus
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Enter your username or email"
                  className="h-10 pl-9"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-[#292524] dark:text-stone-200"
              >
                Password
              </label>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="h-10 pl-9 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#78716C] hover:bg-[#FFF7ED] hover:text-orange-700 dark:hover:bg-stone-800 cursor-pointer"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              size="lg"
              loading={submitting}
              className="w-full font-semibold"
            >
              {submitting ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="mt-5 border-t border-[#F3E8DD] pt-4 text-center text-[11px] text-[#78716C] dark:border-stone-800 dark:text-stone-400">
            Single-owner access only. Public registration is disabled.
          </div>
        </Card>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-[#78716C] dark:text-stone-500">
        sunil.dev &bull; Personal Jobs &amp; Career Hub
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-[#FFFBF7] dark:bg-stone-950" />}
    >
      <LoginForm />
    </Suspense>
  );
}

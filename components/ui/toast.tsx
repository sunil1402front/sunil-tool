"use client";

import React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastVariant = "success" | "error" | "warning" | "info";

export interface ToastItem {
  id: string;
  message: string;
  variant: ToastVariant;
}

const VARIANT_STYLES: Record<ToastVariant, string> = {
  success:
    "border-green-200 bg-white text-stone-800 dark:border-green-900 dark:bg-stone-900 dark:text-stone-100",
  error:
    "border-red-200 bg-white text-stone-800 dark:border-red-900 dark:bg-stone-900 dark:text-stone-100",
  warning:
    "border-amber-200 bg-amber-50 text-stone-800 dark:border-amber-800 dark:bg-stone-900 dark:text-stone-100",
  info:
    "border-[#F3E8DD] bg-[#FFF7ED] text-stone-800 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100",
};

const ACCENT_BAR: Record<ToastVariant, string> = {
  success: "bg-green-600",
  error: "bg-red-600",
  warning: "bg-amber-500",
  info: "bg-orange-500",
};

export function ToastContainer({
  toasts,
  onDismiss,
}: {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
}) {
  if (toasts.length === 0) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-full max-w-sm flex-col gap-2 px-4 sm:px-0"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className={cn(
            "pointer-events-auto relative flex items-center justify-between gap-3 overflow-hidden rounded-xl border px-4 py-3 shadow-lg animate-toast-in",
            VARIANT_STYLES[t.variant]
          )}
        >
          <span
            className={cn(
              "absolute inset-y-0 left-0 w-1",
              ACCENT_BAR[t.variant]
            )}
          />
          <p className="pl-1.5 text-sm font-medium leading-snug">{t.message}</p>
          <button
            type="button"
            onClick={() => onDismiss(t.id)}
            aria-label="Dismiss notification"
            className="shrink-0 rounded-lg p-1 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>
  );
}

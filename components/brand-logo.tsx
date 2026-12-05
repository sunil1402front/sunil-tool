import React from "react";
import { cn } from "@/lib/utils";

export function BrandLogo({
  collapsed = false,
  className,
}: {
  collapsed?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-white shadow-xs ring-1 ring-amber-600/20">
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="8 7 3 12 8 17" />
          <polyline points="16 7 21 12 16 17" />
          <line x1="13.5" y1="5.5" x2="10.5" y2="18.5" />
        </svg>
      </div>
      {!collapsed && (
        <div className="leading-tight">
          <div className="text-base font-bold tracking-tight text-stone-800 dark:text-stone-100">
            sunil<span className="text-orange-600 dark:text-amber-400">.dev</span>
          </div>
          <div className="text-[11px] font-medium text-stone-500 dark:text-stone-400">
            Jobs &amp; Career Hub
          </div>
        </div>
      )}
    </div>
  );
}

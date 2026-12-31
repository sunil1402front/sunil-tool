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
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0F172A] text-white shadow-xs dark:bg-blue-600">
        <svg
          viewBox="0 0 24 24"
          className="h-4 w-4"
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
          <div className="text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100">
            sunil<span className="text-[#1D4ED8] dark:text-blue-400">.dev</span>
          </div>
          <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
            Opportunity Finder
          </div>
        </div>
      )}
    </div>
  );
}

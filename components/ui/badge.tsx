import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
  {
    variants: {
      variant: {
        default:
          "bg-[#FFF7ED] text-orange-800 border border-orange-200/80 dark:bg-orange-950/50 dark:text-orange-300 dark:border-orange-800/60",
        secondary:
          "bg-stone-100 text-[#292524] border border-[#F3E8DD] dark:bg-stone-800 dark:text-stone-300 dark:border-stone-700",
        success:
          "bg-green-50 text-[#16A34A] border border-green-200 dark:bg-green-950/50 dark:text-green-400 dark:border-green-800/60",
        warning:
          "bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:border-amber-800/60",
        purple:
          "bg-orange-100/70 text-orange-900 border border-orange-200 dark:bg-orange-950/60 dark:text-amber-200 dark:border-orange-800/60",
        destructive:
          "bg-red-50 text-[#DC2626] border border-red-200 dark:bg-red-950/50 dark:text-red-400 dark:border-red-800/60",
        outline:
          "border border-[#F3E8DD] text-[#78716C] dark:border-stone-700 dark:text-stone-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

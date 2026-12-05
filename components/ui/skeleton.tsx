import { cn } from "@/lib/utils";

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-xl bg-orange-100/70 dark:bg-stone-800",
        className
      )}
      {...props}
    />
  );
}

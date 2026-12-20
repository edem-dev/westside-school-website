import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Badge({
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-block -rotate-2 rounded-pill bg-neon px-4 py-2 text-eyebrow whitespace-nowrap text-navy",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

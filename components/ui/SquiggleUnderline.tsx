import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SquiggleUnderlineProps = {
  children: ReactNode;
  className?: string;
};

export function SquiggleUnderline({
  children,
  className,
}: SquiggleUnderlineProps) {
  return (
    <span className={cn("relative inline-block", className)}>
      {children}
      <svg
        viewBox="0 0 200 14"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        focusable="false"
        className="pointer-events-none absolute -bottom-1.5 left-0 h-4 w-full text-coral"
      >
        <path
          d="M2 8C30 0 50 14 80 6S130 2 198 8"
          stroke="currentColor"
          strokeWidth={5}
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

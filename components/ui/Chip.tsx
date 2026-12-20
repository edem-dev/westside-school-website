import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

export function Chip({
  active = false,
  className,
  children,
  ...props
}: ChipProps) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-pill border-2 border-navy px-[18px] py-2.5 text-tag whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 lg:min-h-[42px]",
        active ? "bg-navy text-white" : "bg-transparent text-navy hover:bg-tint",
        className,
      )}
      aria-pressed={active}
      {...props}
    >
      {children}
    </button>
  );
}

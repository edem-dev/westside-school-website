import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Input({
  className,
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "block h-12 w-full rounded-input border-2 border-navy bg-white px-3.5 text-[16px] font-semibold text-navy placeholder:text-muted/70 transition-colors duration-200",
        className,
      )}
      {...props}
    />
  );
}

import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Textarea({
  className,
  rows = 4,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      rows={rows}
      className={cn(
        "block h-[120px] min-h-[120px] w-full resize-y rounded-input border-2 border-navy bg-white px-3 py-3 text-[16px] font-semibold text-navy placeholder:text-muted/70 transition-colors duration-200",
        className,
      )}
      {...props}
    />
  );
}

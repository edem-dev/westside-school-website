import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { tagToneClasses, type TagTone } from "@/lib/tone";

type TagProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: TagTone;
};

export function Tag({
  tone = "white",
  className,
  children,
  ...props
}: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-pill border-2 border-navy px-3 py-1.5 text-tag whitespace-nowrap",
        tagToneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { accentToneClasses, type AccentTone } from "@/lib/tone";

type StickerProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: AccentTone;
};

export function Sticker({
  tone = "lilac",
  className,
  children,
  ...props
}: StickerProps) {
  return (
    <span
      className={cn(
        "absolute inline-flex items-center rounded-pill border-2 border-navy px-[18px] py-2.5 text-sticker whitespace-nowrap text-navy shadow-sticker",
        accentToneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

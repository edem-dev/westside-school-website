import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import { cardToneClasses, type CardTone } from "@/lib/tone";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  tone?: CardTone;
};

export function Card({
  tone = "white",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-card border-2 border-navy p-5 text-navy md:p-6 lg:p-7",
        cardToneClasses[tone],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

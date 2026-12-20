import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type HeadingLevel = "h1" | "h2" | "h3";
type HeadingSize = HeadingLevel | "thanks" | "404";

type HeadingProps = HTMLAttributes<HTMLHeadingElement> & {
  as?: HeadingLevel;
  size?: HeadingSize;
};

const sizeClasses: Record<HeadingSize, string> = {
  h1: "text-h1",
  h2: "text-h2",
  h3: "text-h3",
  thanks: "text-thanks",
  "404": "text-404",
};

export function Heading({
  as: Tag = "h2",
  size,
  className,
  children,
  ...props
}: HeadingProps) {
  const resolvedSize: HeadingSize = size ?? Tag;
  return (
    <Tag className={cn(sizeClasses[resolvedSize], className)} {...props}>
      {children}
    </Tag>
  );
}

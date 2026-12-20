import Image from "next/image";
import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <span
      className={cn(
        "relative block size-11 shrink-0 overflow-hidden rounded-pill border-2 border-navy bg-tint",
        className,
      )}
    >
      <Image
        src="/westside-logo.jpeg"
        alt=""
        fill
        sizes="44px"
        className="object-cover"
      />
    </span>
  );
}

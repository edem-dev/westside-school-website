import Image from "next/image";
import { cn } from "@/lib/cn";

type PhotoFrameRadius =
  | 16
  | 18
  | 20
  | 24
  | 28
  | 32
  | "arch"
  | "arch-founder"
  | "arch-staff";

type PhotoFrameProps = {
  radius?: PhotoFrameRadius;
  borderWidth?: 2 | 3;
  ratio?: string;
  sizes?: string;
  preload?: boolean;
  className?: string;
} & (
  | { src: string; alt: string; label?: never }
  | { src?: undefined; alt?: never; label?: string }
);

const radiusClasses: Record<PhotoFrameRadius, string> = {
  16: "rounded-photo-sm",
  18: "rounded-photo",
  20: "rounded-photo-md",
  24: "rounded-row",
  28: "rounded-photo-xl",
  32: "rounded-photo-2xl",
  arch: "rounded-t-arch rounded-b-row",
  "arch-founder": "rounded-t-arch-founder rounded-b-row",
  "arch-staff": "rounded-t-arch-staff rounded-b-tile-lg",
};

const borderClasses: Record<2 | 3, string> = {
  2: "border-2",
  3: "border-[3px]",
};

export function PhotoFrame({
  radius = 24,
  borderWidth = 3,
  ratio = "4 / 3",
  sizes = "(min-width: 1024px) 33vw, 100vw",
  preload = false,
  className,
  src,
  alt,
  label,
}: PhotoFrameProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden border-navy bg-tint",
        borderClasses[borderWidth],
        radiusClasses[radius],
        className,
      )}
      style={{ aspectRatio: ratio }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt ?? ""}
          fill
          sizes={sizes}
          preload={preload}
          className="object-cover"
        />
      ) : (
        <span className="absolute inset-0 grid place-items-center px-4 text-center text-small leading-[normal] font-extrabold text-muted">
          {label ?? "Photo"}
        </span>
      )}
    </div>
  );
}

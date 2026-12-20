import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { cn } from "@/lib/cn";
import { ArrowIcon } from "./Icons";

type ButtonVariant = "primary" | "accent" | "outline";
type ButtonSize = "md" | "sm";

type ButtonBaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  arrow?: boolean;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

type ButtonAsLink = ButtonBaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-navy text-white hover:bg-navy/90",
  accent: "bg-neon text-navy hover:bg-neon/85",
  outline: "border-2 border-navy bg-white text-navy hover:bg-tint",
};

const sizeClasses: Record<
  ButtonSize,
  {
    minHeight: string;
    plain: string;
    withArrow: string;
    circle: string;
    icon: string;
  }
> = {
  md: {
    minHeight: "min-h-12 text-[16px]",
    plain: "px-6 py-1.5",
    withArrow: "py-1.5 pl-6 pr-1.5",
    circle: "size-9",
    icon: "size-4",
  },
  sm: {
    minHeight: "min-h-11 text-[14px]",
    plain: "px-5 py-1.5",
    withArrow: "py-1.5 pl-5 pr-1.5",
    circle: "size-8",
    icon: "size-3.5",
  },
};

export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    arrow,
    className,
    children,
    href,
    ...rest
  } = props;

  const showArrow = arrow ?? variant !== "outline";
  const sizes = sizeClasses[size];
  const classes = cn(
    "inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-pill font-extrabold leading-none whitespace-nowrap transition-colors duration-200 disabled:pointer-events-none disabled:opacity-60",
    sizes.minHeight,
    variantClasses[variant],
    showArrow ? sizes.withArrow : sizes.plain,
    className,
  );

  const content = (
    <>
      {children}
      {showArrow ? (
        variant === "outline" ? (
          <ArrowIcon className={cn("shrink-0", sizes.icon)} />
        ) : (
          <span
            className={cn(
              "grid shrink-0 place-items-center rounded-pill bg-white text-navy",
              sizes.circle,
            )}
            aria-hidden="true"
          >
            <ArrowIcon className={sizes.icon} />
          </span>
        )
      ) : null}
    </>
  );

  if (typeof href === "string") {
    const anchorProps = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    if (href.startsWith("/")) {
      return (
        <Link href={href} className={classes} {...anchorProps}>
          {content}
        </Link>
      );
    }
    return (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    );
  }

  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type="button" className={classes} {...buttonProps}>
      {content}
    </button>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Label } from "./Label";

type FormFieldProps = {
  id: string;
  label: string;
  children: ReactNode;
  className?: string;
};

export function FormField({
  id,
  label,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("mb-4 leading-[normal]", className)}>
      <Label htmlFor={id}>{label}</Label>
      <div className="mt-1.5">{children}</div>
    </div>
  );
}

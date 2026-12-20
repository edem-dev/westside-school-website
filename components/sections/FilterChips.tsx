import { Chip } from "@/components/ui/Chip";
import { cn } from "@/lib/cn";

type FilterChipsProps = {
  label: string;
  options: string[];
  active?: string;
  className?: string;
};

export function FilterChips({
  label,
  options,
  active = options[0],
  className,
}: FilterChipsProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex flex-wrap gap-2", className)}
    >
      {options.map((option) => (
        <Chip key={option} active={option === active}>
          {option}
        </Chip>
      ))}
    </div>
  );
}

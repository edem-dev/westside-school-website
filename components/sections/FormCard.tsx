"use client";

import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormField } from "@/components/ui/FormField";
import { Heading } from "@/components/ui/Heading";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import type { FormContent } from "@/data/types";
import { cn } from "@/lib/cn";
import type { CardTone } from "@/lib/tone";

type FormCardProps = FormContent & {
  tone?: CardTone;
  className?: string;
};

export function FormCard({
  title,
  fields,
  submitLabel,
  tone = "pale",
  className,
}: FormCardProps) {
  const router = useRouter();
  const idPrefix = useId();
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(fields.map((field) => [field.name, ""])),
  );

  function handleChange(name: string, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/thank-you");
  }

  return (
    <Card tone={tone} className={cn(className)}>
      <form onSubmit={handleSubmit}>
        <Heading as="h3" className="mb-2">
          {title}
        </Heading>
        {fields.map((field) => {
          const id = `${idPrefix}-${field.name}`;
          return (
            <FormField key={field.name} id={id} label={field.label}>
              {field.multiline ? (
                <Textarea
                  id={id}
                  name={field.name}
                  placeholder={field.placeholder}
                  value={values[field.name] ?? ""}
                  onChange={(event) =>
                    handleChange(field.name, event.target.value)
                  }
                />
              ) : (
                <Input
                  id={id}
                  name={field.name}
                  type={field.type ?? "text"}
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  value={values[field.name] ?? ""}
                  onChange={(event) =>
                    handleChange(field.name, event.target.value)
                  }
                />
              )}
            </FormField>
          );
        })}
        <Button type="submit" className="w-full sm:w-auto">
          {submitLabel}
        </Button>
      </form>
    </Card>
  );
}

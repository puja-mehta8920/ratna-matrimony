import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const inputClass =
  "h-12 w-full rounded-xl border border-input bg-card px-4 text-sm text-foreground shadow-xs outline-hidden transition placeholder:text-muted-foreground/70 focus:border-gold focus:ring-3 focus:ring-gold/15 disabled:cursor-not-allowed disabled:opacity-60";

export const selectClass = cn(inputClass, "appearance-none pr-10");

export function Field({
  label,
  htmlFor,
  error,
  hint,
  optional,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  error?: string | undefined;
  hint?: string | undefined;
  optional?: boolean | undefined;
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <div className={className}>
      <div className="mb-2 flex items-center justify-between gap-2">
        <label htmlFor={htmlFor} className="text-sm font-semibold text-foreground">
          {label}
        </label>
        {optional && <span className="text-xs text-muted-foreground">Optional</span>}
      </div>
      {children}
      {error ? <p className="mt-1.5 text-xs font-medium text-destructive">{error}</p> : hint ? <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

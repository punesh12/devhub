import type { ReactNode } from "react";

export const INPUT_CLASS =
  "min-h-11 w-full rounded-xl border border-outline-subtle bg-surface-low px-3.5 text-sm text-on-surface placeholder:text-on-surface-muted transition-[border-color,box-shadow] duration-200 focus:border-primary focus:ring-2 focus:ring-primary/20";

interface FieldProps {
  label: string;
  children: ReactNode;
}

export const Field = ({ label, children }: FieldProps) => {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-[11px] uppercase text-on-surface-muted">
        {label}
      </span>
      {children}
    </label>
  );
};

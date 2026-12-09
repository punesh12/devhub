import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "icon";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary:
    "bg-primary-strong text-on-primary shadow-[var(--shadow-cta)] hover:bg-primary",
  secondary:
    "bg-surface-low text-on-surface border border-outline-subtle hover:bg-surface-high",
  ghost: "bg-transparent text-on-surface-muted hover:bg-surface-container hover:text-on-surface",
  outline:
    "bg-transparent text-on-surface border border-outline-subtle hover:border-outline hover:bg-surface-low",
  icon: "bg-surface-container text-on-surface-muted hover:text-on-surface border border-outline-subtle",
};

const SIZE_CLASS: Record<ButtonSize, string> = {
  sm: "min-h-11 px-3.5 text-xs",
  md: "min-h-11 px-4 text-sm",
  lg: "min-h-12 px-7 text-base",
};

export const Button = ({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) => {
  const iconPad = variant === "icon" ? "h-11 w-11 px-0" : SIZE_CLASS[size];

  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-[transform,background-color,border-color,color,box-shadow] duration-200 ease-out hover:scale-[1.02] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 ${VARIANT_CLASS[variant]} ${iconPad} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

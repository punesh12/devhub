import type { AnchorHTMLAttributes, ReactNode } from "react";

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}

const VARIANT_CLASS = {
  primary:
    "bg-primary-strong text-on-primary shadow-[var(--shadow-cta)] hover:bg-primary",
  secondary:
    "bg-surface-low text-on-surface border border-outline-subtle hover:bg-surface-high",
  ghost: "bg-transparent text-on-surface-muted hover:bg-surface-container hover:text-on-surface",
} as const;

const SIZE_CLASS = {
  sm: "min-h-11 px-3.5 text-xs",
  md: "min-h-11 px-4 text-sm",
  lg: "min-h-12 px-7 text-base",
} as const;

export const ButtonLink = ({
  variant = "secondary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonLinkProps) => {
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-[transform,background-color,border-color,color] duration-200 ease-out hover:scale-[1.02] active:scale-[0.98] ${VARIANT_CLASS[variant]} ${SIZE_CLASS[size]} ${className}`}
      {...props}
    >
      {children}
    </a>
  );
};

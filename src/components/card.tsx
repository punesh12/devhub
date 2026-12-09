import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "article";
}

export const Card = ({ children, className = "", as = "div" }: CardProps) => {
  const Tag = as;

  return (
    <Tag
      className={`rounded-2xl border border-outline-subtle bg-surface-low p-6 transition-[border-color,box-shadow,transform] duration-200 ease-out hover:border-primary/35 ${className}`}
    >
      {children}
    </Tag>
  );
};

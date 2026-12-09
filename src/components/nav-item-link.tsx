"use client";

import type { MouseEvent } from "react";
import Link from "next/link";

interface NavItemLinkProps {
  href: string;
  label: string;
  isActive: boolean;
  variant: "desktop" | "mobile";
  onNavigate: (href: string) => void;
}

export const NavItemLink = ({
  href,
  label,
  isActive,
  variant,
  onNavigate,
}: NavItemLinkProps) => {
  const isHashOnly = href.startsWith("#");
  const className =
    variant === "mobile"
      ? `block min-h-11 w-full cursor-pointer rounded-md px-4 py-3 font-mono text-sm font-semibold transition-colors duration-200 ${
          isActive
            ? "bg-primary/10 text-on-surface"
            : "text-on-surface-muted hover:bg-surface-low hover:text-on-surface"
        }`
      : `group/nav relative inline-flex cursor-pointer items-center whitespace-nowrap pb-3 font-mono text-sm font-semibold transition-colors duration-200 ${
          isActive
            ? "text-on-surface"
            : "text-on-surface-muted hover:text-on-surface"
        }`;

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isHashOnly) {
      event.preventDefault();
    }
    onNavigate(href);
  };

  const indicator =
    variant === "desktop" ? (
      <span
        className={`absolute inset-x-0 bottom-0 h-[3px] origin-left rounded-full bg-primary transition-transform duration-200 ${
          isActive
            ? "scale-x-100"
            : "scale-x-0 bg-on-surface-muted group-hover/nav:scale-x-100"
        }`}
        aria-hidden="true"
      />
    ) : null;

  if (isHashOnly) {
    return (
      <a
        href={href}
        onClick={onClick}
        aria-current={isActive ? "true" : undefined}
        className={className}
      >
        {label}
        {indicator}
      </a>
    );
  }

  return (
    <Link
      href={href}
      scroll={false}
      onClick={onClick}
      aria-current={isActive ? "true" : undefined}
      className={className}
    >
      {label}
      {indicator}
    </Link>
  );
};

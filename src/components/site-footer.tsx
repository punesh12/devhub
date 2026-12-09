import Link from "next/link";

import {
  COMPANY_LINKS,
  LEGAL_LINKS,
  NAV_LINKS,
  SITE_NAME,
} from "@/constants/site";
import { BrandLockup } from "@/components/brand-lockup";
import { Container } from "@/components/container";

import type { NavLink } from "@/types/site";

export const SiteFooter = () => {
  return (
    <footer className="border-t border-outline-subtle bg-surface-dim py-16">
      <Container className="space-y-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3 sm:col-span-2 lg:col-span-1">
            <BrandLockup compact />
            <p className="text-xs leading-relaxed text-on-surface-muted">
              Remote production floor. Live software engineering. Unshakeable confidence.
            </p>
          </div>
          <FooterColumn title="Programs" links={NAV_LINKS.slice(0, 3)} />
          <FooterColumn title="Company" links={COMPANY_LINKS} />
          <FooterColumn title="Legal" links={LEGAL_LINKS} />
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-outline-subtle pt-8 font-mono text-xs text-on-surface-muted sm:flex-row">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          <div className="flex gap-4">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors duration-200 hover:text-on-surface"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
};

interface FooterColumnProps {
  title: string;
  links: NavLink[];
}

const FooterColumn = ({ title, links }: FooterColumnProps) => {
  return (
    <div className="space-y-2.5">
      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-on-surface">
        {title}
      </h3>
      <ul className="space-y-1.5 text-xs text-on-surface-muted">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href.startsWith("#") ? `/${link.href}` : link.href}
              className="transition-colors duration-200 hover:text-on-surface"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

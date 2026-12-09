"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { mobileNavMotion } from "@/animations/navbar";
import { ABOUT_PATH, BLOG_PATH, NAV_LINKS, NAVBAR_HEIGHT, SYLLABUS_PATH } from "@/constants/site";
import { BrandLockup } from "@/components/brand-lockup";
import { Button } from "@/components/button";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { NavItemLink } from "@/components/nav-item-link";
import { ScrollProgressBar } from "@/components/scroll-progress-bar";
import { ThemeToggle } from "@/components/theme-toggle";
import { useActiveSection } from "@/hooks/use-active-section";
import { useIsScrolled } from "@/hooks/use-is-scrolled";
import { useLenis } from "@/hooks/use-lenis";
import { scrollToHash } from "@/lib/scroll-to-hash";
import { useEnroll } from "@/providers/enroll-context";

const SECTION_IDS = NAV_LINKS.map((link) => link.href.replace("#", ""));

export const Navbar = () => {
  const { openEnroll } = useEnroll();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const lenis = useLenis();
  const isScrolled = useIsScrolled();
  const activeId = useActiveSection(SECTION_IDS);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const onNavigate = useCallback(
    (href: string) => {
      setIsMenuOpen(false);
      if (href.startsWith("#")) {
        scrollToHash(href, lenis);
      }
    },
    [lenis],
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-[border-color,background-color,box-shadow,backdrop-filter] duration-200 ${
          isScrolled
            ? "border-outline-subtle bg-surface/95 shadow-[var(--shadow-card)]"
            : "border-transparent bg-transparent backdrop-blur-none"
        }`}
      >
        <ScrollProgressBar />
        <Container className="h-16">
          <nav aria-label="Main navigation" className="h-full">
            <div className="grid h-full grid-cols-[auto_1fr_auto] items-center gap-4 lg:grid-cols-[1fr_auto_1fr]">
              <Link
                href="/#top"
                className="justify-self-start"
                onClick={(event) => {
                  if (!isHome) {
                    setIsMenuOpen(false);
                    return;
                  }
                  event.preventDefault();
                  onNavigate("#top");
                }}
              >
                <BrandLockup wordmarkClassName="hidden md:inline" />
              </Link>
              <ul className="hidden items-center justify-center gap-6 lg:flex xl:gap-8">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <NavItemLink
                      href={isHome ? link.href : `/${link.href}`}
                      label={link.label}
                      variant="desktop"
                      isActive={isHome && activeId === link.href.replace("#", "")}
                      onNavigate={onNavigate}
                    />
                  </li>
                ))}
              </ul>
            <div className="flex items-center justify-end gap-2 md:gap-3">
              <ThemeToggle />
              <Link
                href={ABOUT_PATH}
                className={`hidden min-h-11 items-center px-2 text-sm transition-colors duration-200 lg:inline-flex ${
                  pathname === ABOUT_PATH
                    ? "text-on-surface"
                    : "text-on-surface-muted hover:text-on-surface"
                }`}
              >
                About
              </Link>
              <Link
                href={BLOG_PATH}
                className={`hidden min-h-11 items-center px-2 text-sm transition-colors duration-200 lg:inline-flex ${
                  pathname.startsWith(BLOG_PATH)
                    ? "text-on-surface"
                    : "text-on-surface-muted hover:text-on-surface"
                }`}
              >
                Blog
              </Link>
                <Button
                  size="md"
                  onClick={() => openEnroll("3m")}
                  className="hidden lg:inline-flex"
                >
                  Enroll
                  <ArrowRight size={16} strokeWidth={2} />
                </Button>
                <Button
                  variant="outline"
                  className="size-11 min-w-11 px-0 lg:hidden"
                  aria-expanded={isMenuOpen}
                  aria-controls="mobile-navigation"
                  aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                  onClick={() => setIsMenuOpen((open) => !open)}
                >
                  {isMenuOpen ? (
                    <X size={16} strokeWidth={2} />
                  ) : (
                    <Menu size={16} strokeWidth={2} />
                  )}
                </Button>
              </div>
            </div>
          </nav>
        </Container>
      </header>
      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            key="mobile-navigation"
            id="mobile-navigation"
            className="fixed inset-x-0 z-50 border-b border-outline-subtle bg-surface/98 backdrop-blur-md lg:hidden"
            style={{ top: NAVBAR_HEIGHT }}
            {...mobileNavMotion}
          >
            <Container className="py-4">
              <ul className="space-y-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.href}>
                    <NavItemLink
                      href={isHome ? link.href : `/${link.href}`}
                      label={link.label}
                      variant="mobile"
                      isActive={isHome && activeId === link.href.replace("#", "")}
                      onNavigate={onNavigate}
                    />
                  </li>
                ))}
              </ul>
              <div className="mt-4 space-y-2 border-t border-outline-subtle pt-4">
                <ButtonLink href={ABOUT_PATH} className="w-full">
                  About
                </ButtonLink>
                <ButtonLink href={BLOG_PATH} className="w-full">
                  Blog
                </ButtonLink>
                <ButtonLink href={SYLLABUS_PATH} className="w-full">
                  Syllabus
                </ButtonLink>
                <Button onClick={() => openEnroll("3m")} className="w-full">
                  Enroll
                  <ArrowRight size={16} strokeWidth={2} />
                </Button>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};

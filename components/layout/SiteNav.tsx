"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/brand/BrandMark";
import { TelegramCta } from "@/components/conversion/TelegramCta";
import { useActiveSection } from "@/hooks/useActiveSection";
import { nav, site } from "@/lib/content/ar";

const links = [
  { href: "#inside", id: "inside", label: nav.inside },
  { href: "#story", id: "story", label: nav.story },
  { href: "#ecosystem", id: "ecosystem", label: nav.ecosystem },
  { href: "#difference", id: "difference", label: nav.difference },
  { href: "#journey", id: "journey", label: nav.journey },
  { href: "#trust", id: "trust", label: nav.trust },
] as const;

const sectionIds = links.map((l) => l.id);

export function SiteNav() {
  const activeSection = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-500 ${
        scrolled
          ? "border-cyan-400/15 bg-[#030508]/92 shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
          : "border-cyan-400/10 bg-[#030508]/80"
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-4 sm:px-6">
        <Link
          href="#hero"
          className="shrink-0 transition-opacity hover:opacity-90"
          aria-label={site.name}
        >
          <BrandMark variant="nav" />
        </Link>

        <nav
          className="hidden items-center gap-5 lg:flex"
          aria-label="التنقل الرئيسي"
        >
          {links.map((link) => {
            const isActive = activeSection === link.id;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-sm transition-colors duration-300 ${
                  isActive ? "text-cyan-200" : "text-cyan-100/60 hover:text-cyan-200"
                }`}
              >
                {link.label}
                {isActive ? (
                  <span
                    className="absolute -bottom-[1.35rem] inset-x-0 mx-auto h-px w-full max-w-[2rem] bg-gradient-to-l from-cyan-400/80 to-fuchsia-400/60"
                    aria-hidden
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <TelegramCta variant="nav" className="shrink-0">
          {site.ctaShort}
        </TelegramCta>
      </div>
    </header>
  );
}

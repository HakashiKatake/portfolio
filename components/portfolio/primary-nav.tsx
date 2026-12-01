"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Gamepad2, Menu, Terminal } from "lucide-react";

const pages = [
  { href: "/games", label: "Games" },
  { href: "/software", label: "Software" },
  { href: "/events", label: "Events" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
];

export function PrimaryNav() {
  const pathname = usePathname();
  const menu = useRef<HTMLDetailsElement>(null);
  const summary = useRef<HTMLElement>(null);
  const track = pathname === "/software" || pathname.startsWith("/software/") ? "software" : "games";
  const section = `/${track}`;
  const coolPath = `${section}/cool`;
  const inCoolMode = pathname === coolPath;
  const Icon = track === "software" ? Terminal : Gamepad2;

  function closeMenu() {
    if (menu.current) menu.current.open = false;
  }

  function renderLinks() {
    return pages.map(({ href, label }) => {
      const active = pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined;
      return (
        <Link href={href} key={href} onClick={closeMenu} aria-current={active} className={href === "/resume" ? "nav-resume" : undefined}>
          {label}{href === "/resume" ? <ArrowUpRight size={15} aria-hidden="true" /> : null}
        </Link>
      );
    });
  }

  return (
    <div className="header-actions">
      <nav className="site-nav desktop-nav" aria-label="Main navigation">{renderLinks()}</nav>
      <Link
        href={inCoolMode ? section : coolPath}
        className="nav-cool"
        onClick={closeMenu}
        aria-label={inCoolMode ? "Exit Cool Mode" : `Cool Mode: ${track === "software" ? "software console" : "playable portfolio"}`}
        prefetch={false}
      >
        <Icon size={18} aria-hidden="true" /> {inCoolMode ? "Exit Cool Mode" : "Cool Mode"}
      </Link>
      <details className="mobile-nav" ref={menu} key={pathname} onKeyDown={(event) => {
        if (event.key !== "Escape" || !menu.current?.open) return;
        event.preventDefault();
        closeMenu();
        summary.current?.focus();
      }}>
        <summary ref={summary}><Menu size={18} aria-hidden="true" /> Menu</summary>
        <nav className="site-nav mobile-nav-links" aria-label="Main navigation">{renderLinks()}</nav>
      </details>
    </div>
  );
}

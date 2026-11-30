"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";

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
  return (
    <nav className="site-nav" aria-label="Main navigation">
      {pages.map(({ href, label }) => {
        const active = pathname === href ? "page" : pathname.startsWith(href + "/") ? "location" : undefined;
        return (
          <Link href={href} key={href} aria-current={active} className={href === "/resume" ? "nav-resume" : undefined}>
            {label}{href === "/resume" ? <ArrowUpRight size={15} aria-hidden="true" /> : null}
          </Link>
        );
      })}
    </nav>
  );
}

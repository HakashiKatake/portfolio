"use client";

import { usePathname } from "next/navigation";
import WebLinkButton from "@/components/web-world/WebLinkButton";

const NAV_ITEMS = [
  { href: "/world/web/simple", label: "Home" },
  { href: "/world/web/simple/projects", label: "Projects" },
  { href: "/world/web/simple/about", label: "About" },
  { href: "/world/web/simple/contact", label: "Contact" },
] as const;

function isPathActive(pathname: string, href: string): boolean {
  if (href === "/world/web/simple") {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function WebNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary">
      <ul className="simple-nav-list">
        {NAV_ITEMS.map((item) => {
          const active = isPathActive(pathname, item.href);
          return (
            <li key={item.href}>
              <WebLinkButton
                href={item.href}
                variant={active ? "primary" : "secondary"}
                className={active ? "simple-nav-button simple-nav-button-active" : "simple-nav-button"}
              >
                {item.label}
              </WebLinkButton>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

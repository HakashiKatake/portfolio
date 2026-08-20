"use client";

import { usePathname } from "next/navigation";
import RetroLinkButton from "@/components/simple-site/RetroLinkButton";

interface SimpleNavProps {
  worldPath?: string;
}

function getNavItems(worldPath: string) {
  if (worldPath.includes("/world/game")) {
    return [
      { href: worldPath, label: "Home" },
      { href: `${worldPath}/games`, label: "Games" },
      { href: `${worldPath}/blog`, label: "Blog" },
      { href: `${worldPath}/about`, label: "About" },
      { href: `${worldPath}/contact`, label: "Contact" },
    ] as const;
  }
  return [
    { href: worldPath, label: "Home" },
    { href: `${worldPath}/projects`, label: "Projects" },
    { href: `${worldPath}/blog`, label: "Blog" },
    { href: `${worldPath}/about`, label: "About" },
    { href: `${worldPath}/contact`, label: "Contact" },
  ] as const;
}

function isPathActive(pathname: string, href: string, worldPath: string): boolean {
  if (href === worldPath) {
    return pathname === href;
  }

  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function SimpleNav({ worldPath = "/simple" }: SimpleNavProps) {
  const pathname = usePathname();
  const navItems = getNavItems(worldPath);

  return (
    <nav aria-label="Primary">
      <ul className="simple-nav-list">
        {navItems.map((item) => {
          const active = isPathActive(pathname, item.href, worldPath);
          return (
            <li key={item.href}>
              <RetroLinkButton
                href={item.href}
                variant={active ? "primary" : "secondary"}
                className={active ? "simple-nav-button simple-nav-button-active" : "simple-nav-button"}
              >
                {item.label}
              </RetroLinkButton>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

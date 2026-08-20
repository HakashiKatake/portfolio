"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "pixel-retroui";

export function ModeToggle() {
  const pathname = usePathname();

  // Don't show on landing page
  if (pathname === "/") return null;

  let targetHref: string | null = null;
  let label: string | null = null;

  if (pathname.startsWith("/world/web/simple")) {
    targetHref = pathname.replace("/world/web/simple", "/world/web/cool");
    label = "😎 Cool Mode";
  } else if (pathname.startsWith("/world/web/cool")) {
    targetHref = pathname.replace("/world/web/cool", "/world/web/simple");
    label = "📄 Simple Mode";
  } else if (pathname.startsWith("/world/game/simple")) {
    targetHref = pathname.replace("/world/game/simple", "/world/game/cool");
    label = "😎 Cool Mode";
  } else if (pathname.startsWith("/world/game/cool")) {
    targetHref = pathname.replace("/world/game/cool", "/world/game/simple");
    label = "📄 Simple Mode";
  } else if (pathname === "/simple") {
    targetHref = "/cool";
    label = "🎮 Interactive Mode";
  } else if (pathname === "/cool") {
    targetHref = "/simple";
    label = "📄 Simple Mode";
  }

  if (!targetHref || !label) return null;

  const isWebWorld = pathname.startsWith("/world/web");
  const bg = isWebWorld ? "#0891b2" : "#7c3aed";
  const shadow = isWebWorld ? "#083344" : "#4c1d95";
  const borderColor = isWebWorld ? "#06b6d4" : "#a855f7";

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      <Link href={targetHref}>
        <Button
          bg={bg}
          textColor="#ffffff"
          shadow={shadow}
          borderColor={borderColor}
          className="text-sm px-4 py-2 cursor-pointer hover:scale-105 transition-transform"
        >
          {label}
        </Button>
      </Link>
    </div>
  );
}

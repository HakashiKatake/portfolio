import Link from "next/link";
import { Button } from "pixel-retroui";
import { WEB_THEME } from "@/components/web-world/theme";
import type { ReactNode } from "react";

interface WebLinkButtonProps {
  href: string;
  variant?: "primary" | "secondary";
  children: ReactNode;
  newTab?: boolean;
  className?: string;
}

export default function WebLinkButton({ href, variant = "primary", children, newTab, className }: WebLinkButtonProps) {
  const isPrimary = variant === "primary";
  const bg = isPrimary ? WEB_THEME.buttonPrimaryBg : WEB_THEME.buttonSecondaryBg;
  const textColor = WEB_THEME.buttonText;
  const shadow = WEB_THEME.buttonShadow;
  const borderColor = WEB_THEME.border;

  const linkProps = newTab
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Link href={href} {...linkProps}>
      <Button
        bg={bg}
        textColor={textColor}
        shadow={shadow}
        borderColor={borderColor}
        className={`simple-retro-button ${className ?? ""}`}
      >
        {children}
      </Button>
    </Link>
  );
}

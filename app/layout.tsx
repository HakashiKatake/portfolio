import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://saurabhyadav-portfolio.vercel.app"),
  title: { default: "Saurabh Yadav — Gameplay & Software Engineering", template: "%s | Saurabh Yadav" },
  description: "Selected Unity games, multiplayer systems, and full-stack engineering work by Saurabh Yadav.",
  openGraph: {
    type: "website",
    siteName: "Saurabh Yadav",
    images: [{ url: "/portfolio/share.png", width: 1200, height: 630, alt: "Saurabh Yadav, gameplay and software engineering" }],
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/portfolio/icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}

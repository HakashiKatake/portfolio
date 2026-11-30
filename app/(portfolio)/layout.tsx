import { SkipLink } from "@/components/portfolio/skip-link";
import { SiteFooter, SiteHeader } from "@/components/portfolio/shell";

export default function PortfolioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main" tabIndex={-1}>{children}</main>
      <SiteFooter />
    </>
  );
}

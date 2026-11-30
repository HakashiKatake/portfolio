import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contact } from "@/lib/portfolio";
import { PrimaryNav } from "./primary-nav";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="wordmark" href="/" aria-label="sy. Saurabh Yadav, home">
          <span aria-hidden="true" className="monogram">sy.</span>
          <span className="wordmark-name">Saurabh Yadav</span>
        </Link>
        <PrimaryNav />
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-inner">
        <div className="footer-top">
          <div>
            <h2>Let’s talk.</h2>
            <a className="footer-email" href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <a className="footer-action" href={`mailto:${contact.email}`} aria-label="Email Saurabh">
            <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className="footer-bottom">
          <span>Mumbai, India</span>
          <nav aria-label="Contact and profiles">
            <Link href="/contact">Contact <ArrowUpRight size={13} aria-hidden="true" /></Link>
            <a href={contact.github}>GitHub <ArrowUpRight size={13} aria-hidden="true" /></a>
            <a href={contact.linkedin}>LinkedIn <ArrowUpRight size={13} aria-hidden="true" /></a>
            <a href={contact.itch}>itch.io <ArrowUpRight size={13} aria-hidden="true" /></a>
            {contact.website ? <a href={contact.website}>Stopwatch Games <ArrowUpRight size={13} aria-hidden="true" /></a> : null}
          </nav>
        </div>
      </div>
    </footer>
  );
}

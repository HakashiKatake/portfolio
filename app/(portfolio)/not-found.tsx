import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container page-content">
      <div className="page-intro">
        <h1>Page not found</h1>
        <p>Find the latest game and software projects on the homepage.</p>
        <Link className="button button-dark" href="/">Back to home <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}

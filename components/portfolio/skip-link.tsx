"use client";

import type { MouseEvent } from "react";

export function SkipLink() {
  function skipToContent(event: MouseEvent<HTMLAnchorElement>) {
    const main = document.getElementById("main");
    if (!main) return;

    event.preventDefault();
    main.focus();
  }

  return <a className="skip-link" href="#main" onClick={skipToContent}>Skip to content</a>;
}

---
version: alpha
name: Saurabh Yadav Portfolio
description: A typographic portfolio for Unity gameplay and real-time software, with game art and a system diagram as the opening evidence.
colors:
  paper: "#EDF1EB"
  ink: "#1C211C"
  muted: "#535C52"
  line: "#D4D5CA"
  primary: "#D8F661"
  acid-ink: "#2B3717"
  deep: "#121713"
  panel: "#E1E9DF"
  dark-rule: "#45534A"
  light-ink: "#F5F6EA"
  light-muted: "#BFC8BA"
  focus: "#3B5E25"
typography:
  home-title-desktop:
    fontFamily: Anybody
    fontSize: 128px
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: -0.04em
  body:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: Figtree
    fontSize: 14px
    fontWeight: 750
    lineHeight: 1.4
rounded:
  square: 0px
spacing:
  narrow-gutter: 16px
  control-height: 48px
  wide-container: 1408px
components:
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  supporting-text:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted}"
  divider:
    backgroundColor: "{colors.line}"
    height: 1px
  primary-action:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.light-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.square}"
    height: "{spacing.control-height}"
  project-facts:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
  dark-divider:
    backgroundColor: "{colors.dark-rule}"
    height: 1px
  system-diagram:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.acid-ink}"
  footer:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.light-ink}"
  footer-meta:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.light-muted}"
  focus-ring:
    backgroundColor: "{colors.focus}"
    size: 3px
---

# Saurabh Yadav portfolio

## Overview

The first screen uses the same dark green field, sage reading surface, and display typography as the earlier portfolio. Two project images sit along thin SVG routes. Fasteroid uses the existing Android gameplay screenshot. DocOrbit uses the original project artwork. A wide curve leads into selected work, with the Google Play × Unity showcase photograph beside the events section. Both disciplines share a navigation shell and a short path to the matching resume.

## Colors

Cool sage paper is the reading surface, with green-black ink and subdued green-gray secondary text. Acid green marks primary actions, the active Resume tab and the authoritative server within the work preview. The system figure uses the same dark field in the preview and a lime field on the full case page. The artwork keeps its own colors. The introduction and footer share a deep green-black surface, with pale text and softer green-gray for secondary links. Case facts use a muted panel beside the project title on wide screens.

## Typography

Use the self-hosted Anybody display face for the name and major headings. Set body copy, controls and captions in Figtree. Reserve monospace for the small diagram labels where it conveys the character of a system artifact. Keep headings and case metadata readable at the smallest viewport.

## Layout

A shared container caps at 88 rem. Desktop pairs the name and titles with offset project art. Mobile keeps the identity and roles first, then shows two linked project images in the same order. Case prose stays within 67 characters of measure. Flat index and experience rows use horizontal rules.

## Elevation & Depth

Surface color, size, alignment and fine rules provide separation. Let the project art occupy the frame and keep the index flat. Hover makes a link easier to distinguish without holding back content. Reduced motion disables scrolling animation and image scale transitions.

## Shapes

Use asymmetrical curves for featured artwork, article covers, and the boundary between the hero and selected work. Keep utility controls simple and frame the two project collections with restrained SVG paths. Give focused links a clearly visible outline and offset.

## Components

- The wordmark and six text links provide the primary navigation on desktop and mobile.
- A project feature pairs artwork or a diagram with an explicit title, concise summary and a visible link destination. The architecture diagram describes a real project and labels its main path.
- Track pages link directly to the relevant PDF. Case pages place any source, store or play actions beside the title and role metadata.
- Games and Software each open into two visible project collections. Studio and client work appear under Professional Projects, with jams, hackathons, open-source tools and other independent work in the second collection. Each collection starts with a lead project and continues into an artwork-led gallery. Use original artwork and video posters where available. SVG illustrations show documented project workflows when screenshots are unavailable. Search covers both collections. Benchmark data uses a native table with workload and conditions.
- Event previews use real photography with links to full event write-ups. Case and event galleries preserve image proportions and open a keyboard- and touch-operable viewer with captions. Original image links serve as the direct destination when JavaScript is unavailable. Project clips begin on request with native controls. Project, article, and event detail pages place playable video above the title when available. Image-led pages reuse the listing cover and open it in the same photo viewer.
- Selected work on the homepage adapts React Bits Accordion Gallery. Panels widen slightly on pointer hover or keyboard focus, with project titles and roles always visible. Touch and reduced-motion layouts stay still, and each title links directly to its project.
- The Blog brings together game devlogs, engineering notes, and learning posts. A procedural maze diagram and the DocOrbit workflow show processes with SVG and short factual labels. Existing writing URLs redirect to the matching blog pages.
- Experience uses a timeline with SVG markers for Games and Software. Role, employer, dates and contribution are visible on the rail, with full details in native disclosure controls. The Resume page opens with illustrated cards for both role-specific PDFs. Interactive Resume uses the same markers on its filterable timeline. Brief transitions show an opened disclosure or an updated timeline and stop when reduced motion is requested.
- The footer provides a direct email address and public profiles.

## Do's and Don'ts

- Put the project or claim beside evidence the reviewer can inspect.
- Keep game frames, software figures and the site shell visually distinguishable.
- Use the two tailored resumes and verified public outcomes.
- Preserve readable states at narrow widths and with motion reduced.

---
version: alpha
name: Saurabh Yadav Portfolio
description: A project showcase for gameplay programming and software engineering.
colors:
  paper: "#F5F1E9"
  ink: "#211C30"
  muted: "#60556B"
  line: "#D8CEDE"
  accent: "#FFB865"
  deep: "#27172F"
  panel: "#EBE2ED"
  game-surface: "#39253F"
  software-surface: "#DFDEF7"
  figure-surface: "#E6E2FA"
  light-ink: "#FFF6EB"
  light-muted: "#E1CBDC"
  focus: "#713675"
typography:
  display:
    fontFamily: Barlow Condensed
    fontSize: 92px
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: -0.022em
  body:
    fontFamily: Figtree
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.55
spacing:
  narrow-gutter: 16px
  control-height: 48px
  wide-container: 1408px
components:
  page:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  primary-action:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.light-ink}"
    height: "{spacing.control-height}"
  gameplay-feature:
    backgroundColor: "{colors.game-surface}"
    textColor: "{colors.light-ink}"
  software-feature:
    backgroundColor: "{colors.software-surface}"
    textColor: "{colors.ink}"
  system-figure:
    backgroundColor: "{colors.figure-surface}"
    textColor: "{colors.ink}"
  project-facts:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
---

# Saurabh Yadav portfolio

## Layout

The opening presents two pieces of work together. Fasteroid uses an actual gameplay screenshot next to the personal contribution. NebulaRealtime depicts one player action flowing through an authoritative server. The first screen puts both pathways and the Resume within reach. At narrow widths the game and software examples stack in reading order and retain their captions.

Reading pages use a light canvas and narrower prose. Place an event photo beside the result it documents. Use plain, searchable rows for a full catalog. Show headings and dates on role entries, with the complete role available on expansion.

## Color and typography

Warm paper is the base. Game captures sit against plum, and system examples use a lilac field. Amber identifies Resume and accents project details. Use violet for focus on light surfaces and amber on dark surfaces. The project photography and gameplay keep their own colors.

Use the self-hosted Barlow Condensed for headings and Figtree for body, captions and controls. Reserve monospace for code and measurement. Keep captions legible and close to the thing they describe.

## Evidence and interaction

Project, event, and article pages start with a playable video when available, otherwise the listing cover. Place the title and personal contribution just after the media. Use short walkthroughs, frames, diagrams and tables where they answer a specific question. Keep original galleries, long notes, additional videos, and source links available through the case.

Video plays on request. Gallery links point to the actual image and open an expandable viewer when JavaScript is available. The Infinite Dread walkthrough documents an example maze and names the current step in text. Native buttons, tabs and disclosure controls give keyboard and touch users the same actions. Motion is limited to feedback and follows the visitor's reduced-motion preference.

Classic Resume opens with both role-specific PDFs. Interactive Resume gives a filterable view of roles, releases and events.

## Asset provenance

- Fasteroid's lead image on Home is the existing Android gameplay screenshot from the store. The two steering examples are cropped frames at 1.15 and 3.1 seconds of the locally stored, published studio preview.
- The DocOrbit poster and example figure use a frame at 2:43 from the existing original project recording.
- The match flow and maze example are authored diagrams of behavior described in the local project notes and the Infinite Dread devlog.
- Events, galleries and article thumbnails use the original project and event assets. Barlow Condensed and its license are stored with the other local fonts.

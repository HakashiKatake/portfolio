# Portfolio redesign master plan

26 November 2026 · Research and planning phase

[Research and site audit](RESEARCH.md) · [Research on generic AI design](AI-DESIGN-RESEARCH.md) · [New design brief](DESIGN.md)

## Direction

Start the design from a blank canvas. Carry forward verified information and evidence from the underlying projects. Retire the current portfolio’s visual identity, components, layouts, decorative assets, motion, 3D room and terminal. Use redirects to route old public links to the relevant new pages.

Make the homepage a work index for **Saurabh Yadav**. Lead with **Fasteroid** and **NebulaRealtime** because together they show both sides of your practice. Fasteroid proves you released a player-facing product. NebulaRealtime shows how you designed and measured the system behind multiplayer gameplay. That pairing gives the site a point of view grounded in your work.

Suggested homepage copy

> **Saurabh Yadav**  
> I build Unity games and real-time software.  
> I shipped Fasteroid for Android and built NebulaRealtime, a multiplayer backend with server-authoritative gameplay.

Use the full name and explicit role labels as crawlable text. Put Games, Software, About and Résumé in the header. Give both disciplines direct links and a contextual résumé. Offer an email link from the header menu and the footer. The featured entries should already be visible or begin within the first desktop viewport.

Make the game work vivid with real footage. Make the software work concrete with a dashboard capture, product recording or a diagram from the actual system. Use these materials to find the new visual identity.

### Visual direction

| Concept to explore | How it would work | What to test |
| --- | --- | --- |
| Gameplay-led | A strong Fasteroid frame sets the scale and energy. Engineering proof follows in a different visual rhythm while the Software link stays visible. | Can someone recognize the game and still find software work and both résumés quickly? |
| Gameplay and systems in one frame | Pair a small, real NebulaRealtime session with its matching server event. Present Fasteroid as a separate project. Develop a shared visual language for screenshots, code evidence and case details. | Is the relationship clear to a nontechnical reviewer? Does it hold up at phone width? |

Use the same Fasteroid gameplay capture, cleared Keyhole scene or editor shot, NebulaRealtime architecture evidence, and SocioConnect recording still when comparing concepts. Choose the palette, typography and component language after reviewing the visual options.

## Site structure and review paths

| Route | Content and job |
| --- | --- |
| `/` | Full name, positioning, two discipline links, résumé entry and two lead projects. Below, add relevant experience, selected writing or credits, then contact. |
| `/games` | Role lead, Unity résumé, Fasteroid feature, The Keyhole and one playable jam, then game experience, archive and devlogs. |
| `/software` | Full-stack/backend role lead, software résumé, relevant internship experience, NebulaRealtime and two complementary projects, then archive and technical writing. |
| `/games/[slug]` and `/software/[slug]` | Stable case studies. Give each a descriptive title and preview image for application links. Show the summary, evidence links, personal contribution and technical details. |
| `/about` | Short personal bio, portrait, consolidated experience and education, sourced achievements, mentorship and selected recommendations. |
| `/resume` | Two clearly labeled résumé choices with direct PDFs. Each discipline also links directly to its own PDF. |
| Archive and writing | Put full project and game-jam lists under their discipline and carry over intentional devlogs. Show role, year and status where known. Use filters only where they make the list easier to navigate. |

**Application links.** Send a studio reviewer straight to `/games` or a relevant game case, with the Unity résumé one click away. Send a systems reviewer to `/software` or NebulaRealtime. The general homepage serves referral traffic and people who want to see both. Redirect `/simple`, `/cool` and the existing `/world/…` families to the closest new routes. Inventory existing about, contact, archive and blog URLs before deciding destinations. Keep PDF filenames or redirect them, and map the current invalid nested mode URLs to their corresponding project pages where possible.

### What the first screen must accomplish

| Region | Desktop | Mobile |
| --- | --- | --- |
| Navigation | Make Games, Software, About and Résumé discoverable. | Keep the role and résumé paths easy to reach within the compact layout. |
| Identity | Make the name and what Saurabh builds immediately legible. | Show a short proposition at a comfortable size alongside the earliest useful evidence. |
| First projects | Give a flagship artifact enough scale to read. Add a second entry for the other discipline within or immediately after the first screen. | Keep title, context and artifact together. Design the mobile image crop and reading order deliberately. |
| Lower page | Put work and experience in a clear reading order with a visible contact route. | Preserve the content hierarchy through the full scroll. |

Homepage recognition test. After a short read, a reviewer should be able to say your name, name one relevant role or project, and find the right résumé. Use a 10-second first impression as a test condition. Use 60 seconds for opening the résumé and verifying a claim. These are internal UX targets.

## Launch project shortlist

### Games

| Order | Project | Case to build | Evidence to prepare |
| --- | --- | --- | --- |
| 1 | **Fasteroid** | Shipping an Android arcade game as lead programmer and co-director. Explain tap-and-steer controls, difficulty scaling and one integration or optimization decision you can demonstrate. | Capture 20–40 seconds of actual device gameplay with a poster and optional captions. Link Google Play and use its 1K+ downloads figure. Add one cleared control or profiling artifact and explain device/build context. |
| 2 | **The Keyhole** | Leading gameplay systems on an in-development Unity project. Choose one owned system, such as inventory/interaction or procedural room generation, after confirming what the build actually implements. | Add a cleared trailer, screenshot or editor/debug clip and a small system diagram. Label the Steam action “View Steam listing.” Match the publisher, ownership and credit wording with the team. |
| 3 | **Joe the Scammer** | Building a playable dialogue and haggling loop under jam constraints. Explain your own programming and coordination with the other contributors. | Link the itch.io browser build and include a short clip for mobile reviewers. Verify team credits and original jam placement. Hotshot can take this slot for movement-focused applications if the capture and source evidence are stronger. |

Use Vyorius as the first game experience entry. Add a short profiling story if the 45 to 60 FPS evidence and publication permissions are available. Show the device, scene, build and what changed. Follow with Stopwatch Games, then relevant jam, workshop or mentorship links. Keep Bubble Chef and focused mechanic prototypes in the archive. Feature them on targeted applications when they better match the role.

### Software

| Order | Project | Case to build | Evidence to prepare |
| --- | --- | --- | --- |
| 1 | **NebulaRealtime** | Building independent WebSocket instances around shared coordination and a server-authoritative simulation. Show one actual flow from join and matchmaking to persistence. Unpack the trade-off behind two selected decisions. | Link the repo, system design review and raw benchmark artifacts. Show a real dashboard capture and a readable architecture diagram. Lead with architecture and ownership. Keep endpoint-specific throughput and conditions in a dedicated benchmark panel. |
| 2 | **SocioConnect** | Owning a cross-platform publishing workflow from composer to scheduled job. Show how platform overrides and retry handling affect a real workflow. | Record a short walkthrough with cleared sample data. Link the product landing page as “Product site.” Show the job stages and one failure/recovery state with safe demo data. Verify which capabilities are live. |
| 3 | **Go JSON Database** | Engineering depth in a small codebase. Explain atomic file replacement and concurrency choices, the tests that cover them, and what the file-per-collection approach costs. | Link the public source and tests. Add a tiny recorded CLI example or a compact write-path diagram. Include constraints for single-process and multi-process use only as supported by the implementation. |

For a product/full-stack application, use the **Chemical Equipment Parameter Visualizer** as the third feature if its public demo and PDF output are usable in a logged-out flow. It is already on the software résumé and has public source. For reliability or evaluation work, promote **SRE Incident Triage Environment** and describe the scoring over its six documented episodes, the team contribution and the scope of that result. Use RelicWave and Fliq AI as the first software experience items once dates and publishable claims are checked. [Chemical Equipment Parameter Visualizer](https://github.com/HakashiKatake/Chemical-Equipment-Parameter-Visualizer) · [SRE Incident Triage](https://github.com/HakashiKatake/sre-incident-triage-env)

## Case-study structure and reusable components

| Component | Purpose and required content |
| --- | --- |
| Project feature | Real image with useful alt text or labeled video, project name, outcome or behavior, platform or stack, release status, and one primary action. Keep the primary action prominent and use a specific text link for the supporting artifact. |
| Project index row | Title, short description, your role, contextual metadata and up to two artifact links. Mark jam, prototype, in development, shipped or open-source status with text. Use an actual status field rather than deriving status from the year. |
| Project introduction | Answer what it does, why it matters, what you owned and where to see it. Put key metadata next to the title. Add year, team size and team credits where verified. |
| Media and controls | Click-to-play clip with a readable poster, controls and captions or equivalent text. Put device/platform and controls beside playable game links. Support keyboard navigation and provide a still-image or text fallback. |
| Decision section | Explain the problem, constraint, decision, why the choice made sense, what was validated and what you would change. Each featured case should contain one substantial decision and one outcome. |
| Benchmark or profiler section | Measure, comparison, method, workload, sample size, relevant environment and artifact link. Show tail behavior where material. Use a readable table for numbers and describe what the result can support. |
| Experience row and credits | Role, organization, dates, scope, one contribution or outcome and a project or source where public. Credits appear immediately below relevant project contributions. |
| Résumé and contact | Direct PDF, email, LinkedIn and GitHub links. Keep an explicit résumé name and a simple contact path available on mobile. |
| Archive filters | Native links or buttons with visible selected state and an honest empty state. Keep basic results and individual project links usable without client-side interaction. |
| Optional interactive demo | Start with a static diagram or image and an ordinary button that starts the demo. Expose pause/reset/exit, touch and keyboard controls and an equivalent summary. Keep the project facts available in HTML. |

Project headlines to test in design review

- Fasteroid · A Unity arcade game I helped ship on Android.
- NebulaRealtime · A multiplayer backend I built to coordinate matches across servers.
- The Keyhole · Gameplay systems for an in-development co-op horror game.
- SocioConnect · One composer for multiple publishing platforms.

Replace broad copy such as “production-grade products that solve real problems at scale” with specific actions. Use “I” for personal contribution, and “we” for team outcomes. Move skills beside evidence or into a compact list organized by demonstrated experience. The existing radar charts, stack graphics, repetitive retro panels and progress-like decorations compete with the information reviewers came to see.

### Two application résumés

- **Unity Gameplay Programmer.** Lead with the Unity specialty and a link to the Games page. Follow with Vyorius and Stopwatch Games, two or three selected Unity projects, relevant skills, and 2028 education details. Link directly to Fasteroid and the most relevant second case.
- **Software Engineer, Full-Stack and Backend.** Lead with relevant roles at RelicWave and Fliq AI, then NebulaRealtime and the strongest supporting project for the specific application. Include languages, data and deployment tools where the experience substantiates them. Add direct links to evidence and the Software page.
- **Shared preparation.** Start with one page per application résumé. Use standard headings, a single-column reading order and real text with working links. Confirm employment dates and metric definitions. Extract text after exporting and check reading order, character rendering, link annotations and filename. Keep the website, résumé and public profiles aligned.

### The one signature interaction

Consider a new **NebulaRealtime match replay** after the case pages work and only if it helps explain the system. Show a recorded or deterministic sample of two players joining, a server tick updating the state, and a match event being persisted. A scrubber and three descriptive steps would let a reviewer understand the backend without running it. Clearly label simulated or recorded data. Use the same sequence in a static image or text.

## From research to release

| Phase | Deliverable | Exit check |
| --- | --- | --- |
| 1. Evidence and copy | Inventory the current routes, URLs, assets, public claims, résumé bullets and credits. Select three cases per track and write their first-screen copy. Resolve contradictions in the [research audit](RESEARCH.md#claims-and-résumé-reconciliation). Capture gameplay, dashboard and product frames. | Each featured item has a credible status, a personal contribution and a working artifact. Public claims match the résumés and original sources. |
| 2. Visual design | Compare two materially different homepage comps with the same real assets, on desktop and mobile. Develop the chosen direction through both discipline pages and one case per discipline. Review typography, color, image crops and the paths to résumé, email, source and play. | The composition feels specific to Saurabh’s work. A recruiter and engineer can each find their evidence in the prototype. Controls, responsive decisions and contrast are documented. |
| 3. Core build | Build a fresh portfolio UI. Centralize verified project metadata and the newly chosen visual tokens, populate the cases, and wire résumé and contact links. Add route compatibility and load supporting media as needed. | Public routes work after direct load, browser Back and refresh. Foundational content is readable immediately. |
| 4. Evidence polish | Finalize cases, check source setup and pin role-relevant public repos. Update the two application résumés and confirm text extraction, clickable URLs, dates and metric wording. | A reviewer can inspect a build, clip, source or reproducible data on every flagship case. Project facts agree across artifacts. |
| 5. Visual review and correction | Render the pages and critique them against the selected comps using the [research review criteria](AI-DESIGN-RESEARCH.md#how-the-new-design-earns-release). Fix findings and inspect the revised renders. Add any new case-specific interaction if the evidence calls for it. Document the visual system that actually shipped. | Core screens survive visual review and hiring-task checks. Keyboard, reduced motion, mobile, desktop, links and route redirects work. The reviewed UI agrees with the documented system. |

### How to judge the redesign

- **Clarity.** Time a first look with at least three people if available. Ask what you do, which project they remember and where they would look for the game or software résumé. Use their first answer to revise the opening.
- **Access.** In a logged-out session, reach the correct résumé in one activation from the matching role page. Reach play, store, source or walkthrough from the chosen case in one activation. Open the home and case routes with JavaScript delayed. Verify keyboard order, focus visibility, return paths and screen reader names.
- **Credibility.** Review the six cases against role, status, personal ownership, real visual evidence, trade-off and dated outcome. Trace each prominent number to the most specific artifact available. Keep site and résumé wording consistent.
- **Fit.** Test one mobile Unity application, one gameplay/team application and one backend/full-stack application. Each should have an obvious project pair and a distinct résumé route.
- **Quality.** Verify compact widths at 320, 390 and 768 pixels and desktop at 1024 and 1440. Use keyboard, touch, 200% text/zoom where applicable and reduced motion. Check WCAG 2.2 AA, meaningful captions, contrast, heading order and focus. Treat automated checks as part of the review. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- **Performance.** Test fixed cold-load lab runs for the public homepage and both role pages. Aim for the Core Web Vitals “good” thresholds of 2.5 s LCP, 200 ms INP and 0.1 CLS at the 75th percentile when field data becomes available. Use lab LCP and CLS plus interaction traces during development. Load optional video players and interactive demos on request. [Core Web Vitals](https://web.dev/articles/vitals)
- **Shareability.** Test production deep links, redirects, PDFs, social previews, unavailable or private demos, case titles and all source/store links. Use real project cover images on shared links.

Assess first-screen role clarity, speed to résumé or contact, evidence for claims, depth of case studies and quality on devices. Capture the same tasks on the current site and redesigned prototype for a fair comparison. The launch order is evidence and navigation, then visual polish, then optional interaction.

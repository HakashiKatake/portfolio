import type { Project } from "@/components/types";
import { getGameData, getWebData } from "@/data/loader";
import softwareArchive from "@/data/software-archive.json";
import dossierData from "@/data/software-dossiers.json";
import experienceData from "@/data/experience.json";
import projectMediaData from "@/data/project-media.json";
import { getSortedBlogs, getSortedProjects, isPublicAssetAvailable, resolveBlogSlug, resolveProjectId } from "@/lib/simple-site";

export type Track = "games" | "software";
export type EvidenceLink = { label: string; href: string };
export type Media = { src: string; alt: string; caption: string; width?: number; height?: number };
type Video = { title: string; poster?: string } & ({ src: string } | { youtubeId: string; vertical?: boolean });
type ProjectMedia = { icon?: Media; images?: Media[]; clips?: Video[]; source?: string };
type DossierSection = { title: string; items?: string[]; text?: string };
type CaseDetails = {
  summary: string;
  status: string;
  role: string;
  media?: Media;
  links: EvidenceLink[];
  sections: { title: string; text: string }[];
};
export type Experience = {
  id: string; track: Track; role: string; company: string; type: string; period: string;
  location?: string; description: string; bullets?: string[]; links?: EvidenceLink[];
};
export const experience = experienceData as Experience[];

const gameData = getGameData();
const webData = getWebData();
export const contact = gameData.contact;
export const writing = getSortedBlogs({ ...gameData, blogs: [...gameData.blogs, ...webData.blogs] }).map((article) => ({ ...article, slug: resolveBlogSlug(article) }));
export const projectSources = { games: gameData, software: webData };
export const gameJams = gameData.gameJams;
export const activities = Object.entries(projectSources).flatMap(([track, data]) =>
  data.achievements.flatMap((activity) => activity.id ? [{ ...activity, track: track as Track, slug: activity.id }] : []),
);
export type Activity = (typeof activities)[number];
const mediaByProject: Record<string, ProjectMedia> = projectMediaData;
const dossiersByProject: Record<string, DossierSection[]> = dossierData;
const supplementalLinks: Record<string, EvidenceLink[]> = {
  docorbit: [{ label: "Integration tests", href: "https://github.com/HakashiKatake/docorbit/tree/main/tests" }],
  "chicken-panic": [{ label: "Studio devlogs", href: "https://www.youtube.com/@stopwatchgamesstudio" }],
  "the-keyhole": [
    { label: "September development update", href: "https://lnkd.in/p/dxqJ6tpf" },
    { label: "October development update", href: "https://lnkd.in/p/dzzPwyFQ" },
    { label: "Steam wishlist announcement", href: "https://lnkd.in/p/dUQD44jF" },
    { label: "Alpha test announcement", href: "https://lnkd.in/p/dcnBZqfQ" },
  ],
  fasteroid: [{ label: "Studio gameplay preview", href: "https://fasteroid.vercel.app/" }],
  "sre-incident-triage": [{ label: "View source", href: "https://github.com/HakashiKatake/sre-incident-triage-env" }],
  aura: [{ label: "View source", href: "https://github.com/HakashiKatake/aura-sh" }],
  lystre: [
    { label: "Visit storefront", href: "https://lystre.vercel.app" },
    { label: "View source", href: "https://github.com/HakashiKatake/lystre-odoo-spit-2025" },
  ],
  "nes-emulator": [{ label: "View source", href: "https://github.com/HakashiKatake/NES-Emulator-In-Cpp" }],
  "donkey-kong-clone": [{ label: "View source", href: "https://github.com/HakashiKatake/DonkeyKong-Clone" }],
};

export const activityProjects: Record<string, string[]> = {
  "stopwatch-games-rebrand": ["/games/fasteroid", "/games/the-last-tea-house"],
  "unity-google-play-program": ["/games/fasteroid"],
  "fasteroid-google-play-launch": ["/games/fasteroid"],
  "summerhacks-2026-aura": ["/software/aura"],
  "meta-pytorch-openenv-hackathon": ["/software/sre-incident-triage"],
  "pando-ai-demo-day": ["/software/pandoai"],
};

export function activityTitle(activity: Activity) {
  if (activity.slug === "fasteroid-google-play-launch") return "Fasteroid launched on Google Play";
  if (activity.slug === "godot-peer-mentoring") return "Godot peer mentoring at the School of Future Tech";
  return activity.title.replace(/\s*🏆/g, "");
}

export function activityLinks(activity: Activity): EvidenceLink[] {
  const { linkedin, playstore, github, live, demo } = activity.links ?? {};
  return [
    ...(linkedin ? [{ label: "Original event post", href: linkedin }] : []),
    ...(activity.slug === "unity-google-play-program" ? [{
      label: "Unity certification announcement",
      href: "https://www.linkedin.com/feed/update/urn:li:activity:7446173025445498880/",
    }] : []),
    ...(playstore ? [{ label: "Google Play", href: playStore }] : []),
    ...(github ? [{ label: "Project source", href: github }] : []),
    ...(live ? [{ label: "Product site", href: live }] : []),
    ...(demo && demo !== live ? [{ label: "Demo", href: demo }] : []),
  ];
}

const nebula = "https://github.com/HakashiKatake/nebula-realtime";
const playStore = "https://play.google.com/store/apps/details?id=com.stopwatchgames.fasteroid";

export const tracks = {
  games: {
    name: "Games",
    title: "Game Developer",
    summary: "Unity and C# gameplay systems, from early game jam builds to an Android release.",
    resume: gameData.meta!.resumeUrl,
    resumeLabel: "Unity gameplay resume",
    featured: ["fasteroid", "color-sort", "chicken-panic", "the-keyhole", "terrific-traffic", "knight-spade", "joe-the-scammer"],
    experience: experience.filter((item) => item.track === "games"),
  },
  software: {
    name: "Software",
    title: "Software Engineer",
    summary: "Backend systems and full-stack tools for multiplayer games, publishing workflows, and data storage.",
    resume: webData.meta!.resumeUrl,
    resumeLabel: "Software engineering resume",
    featured: ["nebula-realtime", "docorbit", "socioconnect", "go-json-db"],
    experience: experience.filter((item) => item.track === "software"),
  },
} satisfies Record<Track, {
  name: string; title: string; summary: string; resume: string; resumeLabel: string; featured: string[]; experience: Experience[];
}>;

const cases: Record<string, CaseDetails> = {
  fasteroid: {
    summary: "An Android arcade game where you steer a meteor through a sky full of obstacles. I led programming and helped ship it on Google Play.",
    status: "Released on Android",
    role: "Lead programmer & co-director",
    media: { src: "/portfolio/media/fasteroid-gameplay.webp", alt: "A pink meteor dodging obstacles in Fasteroid's Cheesy Palace level", caption: "Fasteroid gameplay and main menu on Android. Screenshots from Google Play." },
    links: [{ label: "View on Google Play", href: playStore }],
    sections: [
      { title: "The control loop", text: "I led implementation of the tap-and-steer controls. Speed increases the challenge during a run, while obstacles make each steering decision matter." },
      { title: "Progression and release", text: "I led systems integration for launch, including Google Play Games Services leaderboards and achievements. Players can unlock cosmetics as they progress." },
      { title: "On Google Play", text: "The public listing shows 1K+ downloads. It also includes screenshots and the playable Android release." },
    ],
  },
  "color-sort": {
    summary: "I rebuilt a single 8×8 prototype into a Unity puzzle game where players swap tiles to restore color gradients around fixed anchors.",
    status: "Released on Android",
    role: "Puzzle design & Unity engineering",
    links: [{ label: "View on Google Play", href: "https://play.google.com/store/apps/details?id=com.stopwatchgames.colorsort" }],
    sections: [
      { title: "Building more than one board", text: "I separated board state, input, undo and hints from the level data. ScriptableObjects hold authored puzzles, while procedural layouts add variation without a stored image for every board." },
      { title: "Designing for different ways to see and play", text: "I supported both drag-and-drop and tap-to-swap. Optional shapes mark tile groups, and anchor contrast adapts to the tile’s luminance." },
      { title: "Keeping offline progress", text: "Local backups and revision-aware cloud merging preserve the highest unlocked progress and combine achievements when devices reconnect." },
    ],
  },
  "chicken-panic": {
    summary: "I built systems for a Stopwatch Games Android arcade game about catching chickens and delivering a flock while the farm grows more chaotic.",
    status: "Android release",
    role: "Gameplay, graphics & mobile systems",
    links: [
      { label: "Watch studio gameplay", href: "https://www.youtube.com/watch?v=i5gTB-8HFYQ" },
      { label: "Google Play listing", href: "https://play.google.com/store/apps/details?id=com.StopwatchGamesStudio.ChickenPanic" },
    ],
    sections: [
      { title: "Changing the rules during a run", text: "I separated the objective, environmental modifiers and disasters so each can change the pressure on the player. For example, ice makes turns harder to stop, while an alien biome increases pickup range." },
      { title: "Giving the animals their own behavior", text: "I wrote individual state machines for four species and connected them to hazards and feedback. A thrown chicken can hit a cow during Cow Bowling, with scoring, effects and haptics reporting the result." },
      { title: "Budgeting work for mobile", text: "I added hardware-quality presets, allocation-conscious physics and time-sliced AI updates. On supported devices players can choose a 120 Hz setting." },
    ],
  },
  "the-keyhole": {
    summary: "An in-development Unity horror game about finding a route through a spaceship that changes as you explore.",
    status: "In development",
    role: "Project lead & lead programmer",
    media: { src: "/portfolio/media/the-keyhole.jpg", alt: "The Keyhole cover art from its Steam listing", caption: "Public Steam artwork. Developer and publisher listed as Hyperbolt Entertainment." },
    links: [{ label: "View Steam listing", href: "https://store.steampowered.com/app/4120770/The_Keyhole/" }],
    sections: [
      { title: "Gameplay systems", text: "I led gameplay programming and worked on the inventory, interaction and room-generation systems. The main exploration loop uses keys, locked doors and alternate routes." },
      { title: "Balancing authored and procedural rooms", text: "The project combines generated rooms with handcrafted moments. That gives the player variety while giving the team control over key encounters." },
    ],
  },
  "knight-spade": {
    summary: "A LÖVE Jam boss fight where the card drawn at the start changes the power-up and the way you play the run.",
    status: "Playable game jam entry",
    role: "Team Lead & Lead Lua Programmer",
    links: [{ label: "Play on itch.io", href: "https://memo-dev.itch.io/knight-spade" }],
    sections: [
      { title: "Designing around the draw", text: "I led the team and owned the core Lua programming. The card draw changes the player's abilities, giving the boss fight a different approach from one run to the next." },
      { title: "Jam results", text: "Knight Spade placed 12th in graphics and 41st overall among more than 400 entries." },
    ],
  },
  "terrific-traffic": {
    summary: "A Stopwatch Games Unity prototype about clearing a busy intersection. Removing a car helps manage the traffic, but every removal costs reputation.",
    status: "Prototype",
    role: "Team Lead, Lead Programmer & Game Design Lead",
    links: [],
    sections: [
      { title: "The cost of clearing traffic", text: "I led the team and implemented the core tap-to-delete interaction. Reputation provides a reason to consider when to act and how much traffic to remove." },
    ],
  },
  "joe-the-scammer": {
    summary: "A browser game about running an underwater pawn shop and bargaining your way out of debt. Made with a team for Indie Dev Game Jam 5.",
    status: "Playable game jam entry",
    role: "Team lead, programmer & artist",
    media: { src: "/assets/projects/joe-the-scammer.png", alt: "Pixel artwork from Joe the Scammer", caption: "Joe the Scammer, Indie Dev Game Jam 5." },
    links: [{ label: "Play in your browser", href: "https://hakashi-katake.itch.io/joe-the-scammer" }],
    sections: [
      { title: "The shop counter", text: "I led the team and contributed gameplay programming and art. The loop connects each customer's preferences, a dialogue choice and a haggling sequence that changes their mood." },
      { title: "Team credits", text: "The public build credits Hakashi Katake (Saurabh Yadav), RIPOZY, qad7089, temp, Tesstrie and HaddajiDev." },
    ],
  },
  "nebula-realtime": {
    summary: "A server-authoritative multiplayer backend with matchmaking, WebSocket sessions and shared state coordination.",
    status: "Public source",
    role: "Solo developer",
    links: [
      { label: "View source", href: nebula },
      { label: "System design review", href: `${nebula}/blob/main/SYSTEM_DESIGN_REVIEW.md` },
      { label: "Raw benchmarks", href: `${nebula}/tree/main/benchmarks` },
    ],
    sections: [
      { title: "One authority for match state", text: "Clients send inputs over WebSockets. The simulation validates them and applies the updates on a fixed tick, so the server controls the resulting game state." },
      { title: "Coordination across instances", text: "I used Redis for shared matchmaking and cross-server messages, BullMQ for background work, and PostgreSQL to persist match data. The repository includes a two-instance Docker Compose setup." },
      { title: "What the tests measured", text: "I benchmarked individual endpoints and WebSocket behavior in a local Docker Compose setup. The health check was a lightweight HTTP workload. The raw files show slower authenticated endpoints and include errors and timeouts for those workloads." },
    ],
  },
  socioconnect: {
    summary: "A publishing workspace for drafting a post once and adapting it for different social platforms.",
    status: "Product site",
    role: "Full-stack developer",
    links: [{ label: "Visit product site", href: "https://socioconnect.stopwatchgames.com/" }],
    sections: [
      { title: "One draft, platform-specific edits", text: "I built the composer and platform-specific overrides. Creators can keep a common draft while adjusting content to each platform's rules." },
      { title: "Scheduled delivery", text: "I built scheduled publishing around background jobs, with retry handling and monitoring separated from the editing flow." },
    ],
  },
  "go-json-db": {
    summary: "A file-backed Go database that supports JSON collections, concurrent access and atomic file replacement.",
    status: "Public source",
    role: "Solo developer",
    links: [
      { label: "View source", href: "https://github.com/HakashiKatake/go-json-database" },
      { label: "View test suite", href: "https://github.com/HakashiKatake/go-json-database/tree/main/tests" },
    ],
    sections: [
      { title: "Writing a collection", text: "I implemented a storage path that writes data to a temporary file before replacing the collection file. Mutexes coordinate operations inside a process." },
      { title: "Why store by collection", text: "A file per collection keeps the on-disk format easy to inspect. Reads and writes that touch the whole file do more work as a collection grows, which suits a lightweight project with small datasets." },
    ],
  },
};

export function projectsFor(track: Track) {
  const source = projectSources[track];
  const projects = track === "software" ? [...source.projects, ...softwareArchive as Project[]] : source.projects;
  return getSortedProjects({ ...source, projects }).map((project) => {
    const id = resolveProjectId(project);
    const slug = id === "nebularealtime" ? "nebula-realtime" : id;
    return { ...project, slug, href: `/${track}/${slug}`, details: cases[slug] as CaseDetails | undefined, dossier: track === "software" ? dossiersByProject[id] : undefined };
  });
}

export type PortfolioProject = ReturnType<typeof projectsFor>[number];

export function featuredFor(track: Track) {
  const projects = projectsFor(track);
  return tracks[track].featured.flatMap((slug) => projects.filter((project) => project.slug === slug));
}

export function linksFor(project: PortfolioProject): EvidenceLink[] {
  const demos = [project.links?.play, project.links?.demo, project.demo].filter(Boolean) as string[];
  const sources = [project.links?.github, project.github].filter(Boolean) as string[];
  const store = project.links?.store;
  const posts = [project.links?.linkedin, project.linkedin].filter(Boolean) as string[];
  const links = [
    ...(project.details?.links ?? []),
    ...(supplementalLinks[project.slug] ?? []),
    ...(store ? [{ label: "Store listing", href: store }] : []),
    ...demos.map((href) => ({ label: href.includes("itch.io") ? "Original itch.io listing" : "Visit project site", href })),
    ...sources.map((href) => ({ label: "View source", href })),
    ...posts.map((href) => ({ label: "Original project post", href })),
  ];
  const seen = new Set<string>();
  return links.filter(({ href }) => {
    const url = new URL(href);
    url.searchParams.delete("pli");
    const key = url.href.replace(/\/$/, "");
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

export function projectCover(project: PortfolioProject): Media | undefined {
  if (project.slug === "fasteroid") {
    return { src: "/assets/projects/fasteroid.png", alt: "Fasteroid logo and pixel-art Earth", caption: "Fasteroid promotional cover" };
  }
  if (project.details?.media) return project.details.media;
  if (project.cover && isPublicAssetAvailable(project.cover)) {
    return { src: project.cover, alt: `Project artwork for ${project.name}`, caption: project.name };
  }
  return entryCover(project);
}

export function entryCover(entry: { slug: string; mediaSlug?: string; cover?: string; title?: string; name?: string }): Media | undefined {
  const title = entry.title ?? entry.name ?? entry.slug;
  const media = projectMediaFor(entry);
  if (entry.cover && isPublicAssetAvailable(entry.cover)) {
    return media.images.find(({ src }) => src === entry.cover) ?? { src: entry.cover, alt: `Artwork for ${title}`, caption: title };
  }
  const poster = media.clips[0]?.poster;
  return media.images[0] ?? (poster && isPublicAssetAvailable(poster)
    ? { src: poster, alt: `Video still for ${title}`, caption: title }
    : undefined);
}

export function projectMediaFor(entry: { slug: string; mediaSlug?: string }) {
  const media = mediaByProject[entry.mediaSlug ?? entry.slug];
  const images = (media?.images ?? []).filter(({ src }) => isPublicAssetAvailable(src));
  const clips = (media?.clips ?? []).filter((clip) => "src" in clip ? isPublicAssetAvailable(clip.src) : /^[A-Za-z0-9_-]{11}$/.test(clip.youtubeId));
  return {
    icon: isPublicAssetAvailable(media?.icon?.src) ? media?.icon : undefined,
    images,
    clips,
    title: clips.length ? (images.length ? "Screenshots & video" : "Video") : "Screenshots",
    source: media?.source,
  };
}

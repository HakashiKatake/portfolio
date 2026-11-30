import { Code2, Gamepad2 } from "lucide-react";

export function TrackMark({ track }: { track: "games" | "software" }) {
  const Icon = track === "games" ? Gamepad2 : Code2;
  return <span className={`track-mark track-mark--${track}`} aria-hidden="true"><Icon size={19} strokeWidth={1.8} /></span>;
}

export function ProfileRoute() {
  return (
    <svg className="profile-route" viewBox="0 0 490 380" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M17 285C-5 338 60 366 167 355S467 280 470 191C471 126 417 117 402 69M128 357c97 31 253 7 337-60" />
      <circle cx="440" cy="139" r="6" /><circle cx="166" cy="355" r="5" />
    </svg>
  );
}

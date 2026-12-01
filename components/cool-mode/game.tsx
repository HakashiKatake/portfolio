"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";
import type { PortfolioData } from "@/components/types";
import type { GameControls } from "@/game/Player";

const heldKeys = new Map<string, "left" | "right" | "jump">([
  ["arrowleft", "left"], ["a", "left"], ["arrowright", "right"], ["d", "right"],
  ["arrowup", "jump"], ["w", "jump"], [" ", "jump"],
]);

export function PortfolioGame({ data }: { data: PortfolioData }) {
  const mount = useRef<HTMLDivElement>(null);
  const game = useRef<Phaser.Game | null>(null);
  const controls = useRef<GameControls>({ left: false, right: false, jump: false, interact: false });
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const [paused, setPaused] = useState(false);
  const [panel, setPanel] = useState<string[]>([]);

  function releaseControls() {
    Object.assign(controls.current, { left: false, right: false, jump: false, interact: false });
  }

  useEffect(() => {
    const container = mount.current;
    if (!container) return;
    let cancelled = false;
    const input = controls.current;
    const reset = () => Object.assign(input, { left: false, right: false, jump: false, interact: false });
    const loadTimeout = window.setTimeout(() => { if (!cancelled) setStatus("error"); }, 20000);

    async function initialize(parent: HTMLDivElement) {
      try {
        const [{ default: Phaser }, { GameScene }] = await Promise.all([import("phaser"), import("@/game/GameScene")]);
        if (cancelled) return;
        game.current = new Phaser.Game({
          type: Phaser.CANVAS,
          width: parent.clientWidth < 620 ? 640 : 960,
          height: 540,
          parent,
          pixelArt: true,
          backgroundColor: "#11182a",
          fps: { target: 60 },
          input: { keyboard: false, mouse: false, touch: false },
          physics: { default: "arcade", arcade: { gravity: { x: 0, y: 800 } } },
          scene: [GameScene],
          scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
          callbacks: {
            preBoot: (instance) => {
              instance.registry.set("portfolioData", data);
              instance.registry.set("controls", input);
              instance.registry.set("reducedMotion", matchMedia("(prefers-reduced-motion: reduce)").matches);
              instance.registry.set("onPanel", (lines: string[]) => { if (!cancelled) setPanel(lines); });
              instance.registry.set("onReady", () => {
                window.clearTimeout(loadTimeout);
                if (!cancelled) setStatus("ready");
              });
            },
          },
        });
      } catch {
        window.clearTimeout(loadTimeout);
        if (!cancelled) setStatus("error");
      }
    }

    window.addEventListener("blur", reset);
    document.addEventListener("visibilitychange", reset);
    void initialize(container);
    return () => {
      cancelled = true;
      window.clearTimeout(loadTimeout);
      window.removeEventListener("blur", reset);
      document.removeEventListener("visibilitychange", reset);
      reset();
      game.current?.destroy(true);
      game.current = null;
    };
  }, [data, attempt]);

  function handleKey(event: KeyboardEvent<HTMLElement>, pressed: boolean) {
    if (status !== "ready" || paused || (pressed && (event.altKey || event.ctrlKey || event.metaKey))) return;
    const key = event.key.toLowerCase();
    const control = heldKeys.get(key);
    if (control) {
      event.preventDefault();
      controls.current[control] = pressed;
    } else if (key === "e" && pressed) {
      event.preventDefault();
      if (!event.repeat) controls.current.interact = true;
    }
  }

  function hold(event: PointerEvent<HTMLButtonElement>, action: "left" | "right" | "jump") {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    controls.current[action] = true;
  }

  function togglePause() {
    releaseControls();
    if (paused) game.current?.scene.resume("GameScene");
    else game.current?.scene.pause("GameScene");
    setPaused(!paused);
  }

  return (
    <section className="cool-game" aria-label="Playable portfolio">
      <div
        className="game-viewport"
        role="region"
        aria-label="Platformer keyboard controls"
        aria-describedby="game-controls"
        tabIndex={0}
        onKeyDown={(event) => handleKey(event, true)}
        onKeyUp={(event) => handleKey(event, false)}
        onBlur={releaseControls}
      >
        <div className="game-mount" ref={mount} aria-hidden="true" />
        {status === "loading" ? <p className="game-feedback" role="status">Loading the game…</p> : null}
        {status === "error" ? (
          <div className="game-feedback" role="status">
            <p>The game couldn’t load.</p>
            <button type="button" onClick={() => { setStatus("loading"); setAttempt(attempt + 1); }}>Try again</button>
          </div>
        ) : null}
        {paused ? <p className="game-feedback" role="status">Paused</p> : null}
      </div>
      <div className="game-controls">
        {([
          ["left", "Left", ArrowLeft], ["right", "Right", ArrowRight], ["jump", "Jump", ArrowUp],
        ] as const).map(([action, label, Icon]) => (
          <button
            key={action}
            type="button"
            disabled={status !== "ready" || paused}
            onPointerDown={(event) => hold(event, action)}
            onPointerUp={() => { controls.current[action] = false; }}
            onPointerCancel={() => { controls.current[action] = false; }}
            onLostPointerCapture={() => { controls.current[action] = false; }}
            onKeyDown={(event) => { if (event.key === " " || event.key === "Enter") controls.current[action] = true; }}
            onKeyUp={(event) => { if (event.key === " " || event.key === "Enter") controls.current[action] = false; }}
            onBlur={() => { controls.current[action] = false; }}
          >
            <Icon size={16} aria-hidden="true" /> {label}
          </button>
        ))}
        <button type="button" disabled={status !== "ready" || paused} onClick={() => { controls.current.interact = true; }}>Interact</button>
        <button type="button" disabled={status !== "ready"} onClick={togglePause}>{paused ? "Resume" : "Pause"}</button>
      </div>
      <div className="game-dialogue" aria-live="polite">{panel.length > 0 ? panel.map((line, index) => <p key={`${index}-${line}`}>{line}</p>) : null}</div>
      <p className="cool-help" id="game-controls">Tap and hold the on-screen controls, or focus the game and use ← / → to move, Space to jump, and E to interact.</p>
    </section>
  );
}

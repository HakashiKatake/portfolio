"use client";

import { useState } from "react";

const steps = [
  { label: "Pick a neighbor", description: "Start in the upper-left cell. The cell to the right is unvisited, so it can become the next room.", visited: [0], current: 0, next: 1 },
  { label: "Carve a path", description: "Remove a wall on each move to build a route. This end of the path has no unvisited neighbor.", visited: [0, 1, 5, 9, 8, 4], current: 4, next: null },
  { label: "Backtrack", description: "Follow the open route back to the first cell with an unvisited neighbor. Here the maze can continue to the right.", visited: [0, 1, 5, 9, 8, 4], current: 9, next: 10 },
];

const passage = "M24 24H72V120H24V72";

export function MazeWalkthrough() {
  const [selected, setSelected] = useState(0);
  const step = steps[selected];

  return (
    <section className="maze-walkthrough" aria-labelledby="maze-title">
      <svg viewBox="0 0 192 144" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => (
          <rect
            key={index}
            x={(index % 4) * 48}
            y={Math.floor(index / 4) * 48}
            width="48"
            height="48"
            className={step.current === index ? "maze-current" : step.next === index ? "maze-next" : step.visited.includes(index) ? "maze-visited" : "maze-cell"}
          />
        ))}
        {selected > 0 ? <path d={passage} /> : null}
      </svg>
      <div>
        <h2 id="maze-title">How the generator finds a route</h2>
        <div className="maze-controls" aria-label="Generation steps" role="group">
          {steps.map(({ label }, index) => <button type="button" key={label} aria-pressed={selected === index} onClick={() => setSelected(index)}>{label}</button>)}
        </div>
        <p aria-live="polite">{step.description}</p>
        <p className="evidence-note">Illustration of recursive backtracking from The Keyhole devlog.</p>
      </div>
    </section>
  );
}

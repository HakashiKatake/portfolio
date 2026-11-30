import { ArrowRight, CarFront, FileSearch, FolderGit2, Gamepad2, Hand, Layers, ListFilter, Monitor, RefreshCw, Shield, Spade, Swords } from "lucide-react";

const maze = [
  { name: "Pick a neighbor", detail: "Choose an unvisited cell next to the current one.", path: "M16 16h32", cell: [32, 0] },
  { name: "Carve the route", detail: "Remove walls between visited cells until the route reaches a dead end.", path: "M16 16h32v64H16V48", cell: [0, 32] },
  { name: "Backtrack", detail: "Return to a cell that still has an unvisited neighbor and continue from there.", path: "M16 48v32h64", cell: [64, 64] },
];

export function MazeDiagram() {
  return (
    <section className="portfolio-explainer" aria-labelledby="maze-generator">
      <h2 id="maze-generator">How the maze finds a route</h2>
      <ol className="maze-steps">
        {maze.map(({ name, detail, path, cell }) => (
          <li key={name}>
            <svg viewBox="-3 -3 134 102" aria-hidden="true" focusable="false">
              <rect className="maze-ground" width="128" height="96" rx="2" />
              <rect className="maze-cell" x={cell[0]} y={cell[1]} width="32" height="32" />
              <path className="maze-grid" d="M32 0v96M64 0v96M96 0v96M0 32h128M0 64h128" />
              <path className="maze-route" d={path} />
            </svg>
            <strong>{name}</strong>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
      <p className="diagram-note">Illustration of the recursive backtracking described in The Keyhole devlog.</p>
    </section>
  );
}

const documentation = [
  { name: "Resolve the version", detail: "Identify the dependency version in the project.", icon: FolderGit2 },
  { name: "Search the index", detail: "Retrieve relevant documentation for the task.", icon: FileSearch },
  { name: "Check the API contract", detail: "Flag mismatched or deprecated endpoints and parameters.", icon: ListFilter },
];

export function DocOrbitDiagram() {
  return (
    <section className="portfolio-explainer" aria-labelledby="documentation-flow">
      <h2 id="documentation-flow">From dependency to API check</h2>
      <ol className="documentation-steps">
        {documentation.map(({ name, detail, icon: Icon }, index) => (
          <li key={name}>
            <Icon size={28} aria-hidden="true" />
            <strong>{name}</strong>
            <p>{detail}</p>
            {index < documentation.length - 1 ? <ArrowRight className="documentation-arrow" size={22} aria-hidden="true" /> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}


const frameSteps = [
  { title: "Read input", detail: "Capture the player’s controls.", icon: Gamepad2 },
  { title: "Update", detail: "Advance gameplay and the state of each object.", icon: RefreshCw },
  { title: "Render", detail: "Draw the new state to the screen.", icon: Monitor },
];

export function GameLoopDiagram() {
  return (
    <section className="portfolio-explainer" aria-labelledby="game-loop-title">
      <h2 id="game-loop-title">One pass through the game loop</h2>
      <ol className="documentation-steps game-loop">
        {frameSteps.map(({ title, detail, icon: Icon }, index) => (
          <li key={title}>
            <Icon size={25} aria-hidden="true" />
            <strong>{title}</strong>
            <p>{detail}</p>
            {index < frameSteps.length - 1 ? <ArrowRight className="documentation-arrow" size={22} aria-hidden="true" /> : null}
          </li>
        ))}
      </ol>
      <p className="diagram-note">The loop repeats as the game runs.</p>
    </section>
  );
}

const decisionFlows = {
  "knight-spade": {
    title: "How the card draw changes the fight",
    steps: [
      { title: "Draw a card", detail: "The first draw determines the power-up.", icon: Spade },
      { title: "Adapt the build", detail: "Use the ability the card gives you.", icon: Layers },
      { title: "Fight the boss", detail: "A different draw changes the next run.", icon: Swords },
    ],
  },
  "terrific-traffic": {
    title: "How the traffic prototype plays",
    steps: [
      { title: "Read the intersection", detail: "Watch which cars are about to cross.", icon: CarFront },
      { title: "Tap to remove a car", detail: "Removing cars creates a gap in traffic.", icon: Hand },
      { title: "Protect your reputation", detail: "Every removal also costs reputation.", icon: Shield },
    ],
  },
};

export function GameDecisionDiagram({ slug }: { slug: keyof typeof decisionFlows }) {
  const { title, steps } = decisionFlows[slug];
  return (
    <section className="portfolio-explainer" aria-labelledby="decision-flow">
      <h2 id="decision-flow">{title}</h2>
      <ol className="documentation-steps">
        {steps.map(({ title: step, detail, icon: Icon }, index) => (
          <li key={step}>
            <Icon size={26} aria-hidden="true" />
            <strong>{step}</strong>
            <p>{detail}</p>
            {index < steps.length - 1 ? <ArrowRight className="documentation-arrow" size={22} aria-hidden="true" /> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

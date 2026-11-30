import { ArrowRight, FileSearch, FolderGit2, ListFilter } from "lucide-react";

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

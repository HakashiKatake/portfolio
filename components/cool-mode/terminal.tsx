"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent, type ReactNode } from "react";

type TerminalProject = {
  id: string;
  name: string;
  href: string;
  description: string;
  engine: string;
  role?: string;
  featured: boolean;
};

type TerminalData = {
  name: string;
  bio: string;
  location?: string;
  resume: string;
  skills: { name: string; description?: string }[];
  projects: TerminalProject[];
};

const commands = [
  ["projects", "List software projects"], ["featured", "Show selected projects"],
  ["project <id>", "Read a particular project"], ["skills", "Show skills"],
  ["stack", "Show technologies"], ["about", "Read my bio"], ["contact", "Open contact information"],
  ["resume", "Get the Software Engineer resume"], ["clear", "Clear this session"],
  ["gui", "Return to Software"], ["home", "Go to the homepage"],
  ["ls", "List sections"], ["pwd", "Show the current path"], ["whoami", "Show my name"],
] as const;

export function PortfolioTerminal({ data }: { data: TerminalData }) {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<{ id: number; command: string; output: ReactNode }[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const sequence = useRef(0);
  const output = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (output.current) output.current.scrollTop = output.current.scrollHeight;
  }, [entries]);

  function run(command: string) {
    const trimmed = command.trim();
    if (!trimmed) return;
    const [verb, ...args] = trimmed.toLowerCase().split(/\s+/);
    setHistory((previous) => [...previous.slice(-39), trimmed]);
    setHistoryIndex(null);
    setInput("");
    if (verb === "clear") {
      setEntries([]);
      return;
    }
    if (verb === "gui" || verb === "home") {
      router.push(verb === "gui" ? "/software" : "/");
      return;
    }

    let result: ReactNode;
    switch (verb) {
      case "help":
        result = <dl className="terminal-command-list">{commands.map(([name, description]) => <div key={name}><dt>{name}</dt><dd>{description}</dd></div>)}</dl>;
        break;
      case "projects":
      case "featured":
        result = <ul>{data.projects.filter((project) => verb === "projects" || project.featured).map(({ id, href, name }) => <li key={id}><Link href={href}>{name}</Link> <code>{id}</code></li>)}</ul>;
        break;
      case "project": {
        const project = data.projects.find(({ id }) => id === args[0]);
        result = project ? (
          <div><Link href={project.href}>{project.name}</Link><p>{project.description}</p><p>{project.role ? `${project.role} · ` : ""}{project.engine}</p></div>
        ) : <p>{args.length ? "Project not found. Use projects to see the IDs." : "Usage: project <id>"}</p>;
        break;
      }
      case "skills":
        result = <ul>{data.skills.map(({ name, description }) => <li key={name}><strong>{name}</strong>{description ? ` · ${description}` : ""}</li>)}</ul>;
        break;
      case "stack":
        result = <ul>{[...new Set(data.projects.map(({ engine }) => engine))].sort().map((engine) => <li key={engine}>{engine}</li>)}</ul>;
        break;
      case "about":
        result = <div><p>{data.bio}</p>{data.location ? <p>{data.location}</p> : null}</div>;
        break;
      case "ls":
        result = <p>projects/  skills/  about.txt  contact.txt  resume.pdf</p>;
        break;
      case "pwd":
        result = <p>/software/cool</p>;
        break;
      case "whoami":
        result = <p>{data.name}</p>;
        break;
      case "contact":
        result = <p><Link href="/contact">Contact and profiles</Link></p>;
        break;
      case "resume":
        result = <p><a href={data.resume} download>Download Software Engineer resume</a></p>;
        break;
      default:
        result = <p>Unknown command. Run help for the available commands.</p>;
    }

    const entry = { id: ++sequence.current, command: trimmed, output: result };
    setEntries((previous) => [...previous.slice(-19), entry]);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    run(input);
  }

  function recall(event: KeyboardEvent<HTMLInputElement>) {
    if (!history.length || (event.key !== "ArrowUp" && event.key !== "ArrowDown")) return;
    event.preventDefault();
    const index = historyIndex ?? history.length;
    const next = Math.max(0, Math.min(history.length, index + (event.key === "ArrowUp" ? -1 : 1)));
    setHistoryIndex(next === history.length ? null : next);
    setInput(history[next] ?? "");
  }

  return (
    <section className="portfolio-terminal" aria-label="Software portfolio terminal">
      <div className="terminal-title"><span aria-hidden="true" /> saurabh@portfolio</div>
      <div className="terminal-output" ref={output} role="log" aria-label="Command output" tabIndex={0}>
        {entries.length ? entries.map(({ id, command, output }) => (
          <div className="terminal-entry" key={id}><p className="terminal-prompt">$ {command}</p>{output}</div>
        )) : <p>Run <code>help</code> to explore the console.</p>}
      </div>
      <form className="terminal-form" onSubmit={submit}>
        <span className="terminal-prompt" aria-hidden="true">$</span>
        <label htmlFor="terminal-command" className="sr-only">Terminal command</label>
        <input id="terminal-command" value={input} onChange={(event) => setInput(event.target.value)} onKeyDown={recall} placeholder="Enter a command" spellCheck={false} autoComplete="off" autoCapitalize="none" enterKeyHint="go" maxLength={160} />
        <button type="submit">Run</button>
      </form>
      <div className="terminal-shortcuts" role="group" aria-label="Command shortcuts">
        {["help", "projects", "featured", "skills", "resume", "clear"].map((command) => <button key={command} type="button" onClick={() => run(command)}>{command}</button>)}
      </div>
    </section>
  );
}

"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { PortfolioData, Project } from "@/components/types";
import "./cli.css";

interface Props {
  data: PortfolioData;
}

interface CommandHistory {
  command: string;
  output: React.ReactNode;
  timestamp: Date;
}

export function WebCLIPortfolio({ data }: Props) {
  const router = useRouter();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<CommandHistory[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [currentPath, setCurrentPath] = useState("~");
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Welcome message
    setHistory([
      {
        command: "",
        output: (
          <div className="cli-welcome">
            <pre className="cli-ascii-art">{`
 ███████╗ █████╗ ██╗   ██╗██████╗  █████╗ ██████╗ ██╗  ██╗
 ██╔════╝██╔══██╗██║   ██║██╔══██╗██╔══██╗██╔══██╗██║  ██║
 ███████╗███████║██║   ██║██████╔╝███████║██████╔╝███████║
 ╚════██║██╔══██║██║   ██║██╔══██╗██╔══██║██╔══██╗██╔══██║
 ███████║██║  ██║╚██████╔╝██║  ██║██║  ██║██████╔╝██║  ██║
 ╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚═╝  ╚═╝╚═╝  ╚═╝╚═════╝ ╚═╝  ╚═╝
            `}</pre>
            <div className="cli-intro">
              <p className="cli-subtitle">Full-Stack & Systems Developer</p>
              <p className="cli-version">Terminal v2.0.0 | Type 'help' for commands</p>
              <p className="cli-hint">💡 Try: <span className="cli-cmd-hint">projects</span>, <span className="cli-cmd-hint">skills</span>, <span className="cli-cmd-hint">about</span></p>
            </div>
          </div>
        ),
        timestamp: new Date(),
      },
    ]);

    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = useCallback((cmd: string) => {
    const trimmedCmd = cmd.trim();
    if (!trimmedCmd) return;

    // Add to command history
    setCommandHistory((prev) => [...prev, trimmedCmd]);
    setHistoryIndex(-1);

    const args = trimmedCmd.split(" ");
    const command = args[0].toLowerCase();
    const params = args.slice(1);

    let output: React.ReactNode;

    switch (command) {
      case "help":
        output = (
          <div className="cli-help">
            <p className="cli-section-title">Available Commands:</p>
            <div className="cli-command-grid">
              <div><span className="cli-cmd">help</span> - Show this help menu</div>
              <div><span className="cli-cmd">about</span> - About me</div>
              <div><span className="cli-cmd">skills</span> - Technical skills</div>
              <div><span className="cli-cmd">projects</span> - List all projects</div>
              <div><span className="cli-cmd">project [id]</span> - View project details</div>
              <div><span className="cli-cmd">featured</span> - Show featured projects</div>
              <div><span className="cli-cmd">stack</span> - Technology stack</div>
              <div><span className="cli-cmd">contact</span> - Contact information</div>
              <div><span className="cli-cmd">resume</span> - Download resume</div>
              <div><span className="cli-cmd">clear</span> - Clear terminal</div>
              <div><span className="cli-cmd">gui</span> - Switch to GUI mode</div>
              <div><span className="cli-cmd">home</span> - Return to world selection</div>
            </div>
          </div>
        );
        break;

      case "about":
        output = (
          <div className="cli-section">
            <p className="cli-section-title">$ whoami</p>
            <p className="cli-text">{data.about.bio}</p>
            <p className="cli-text mt-4">
              <span className="cli-label">Location:</span> {data.about.location}
            </p>
            <p className="cli-text">
              <span className="cli-label">Role:</span> {data.title}
            </p>
          </div>
        );
        break;

      case "skills":
        output = (
          <div className="cli-section">
            <p className="cli-section-title">$ ls -la /skills</p>
            {data.skills?.map((skill, i) => (
              <div key={i} className="cli-skill">
                <span className="cli-skill-name">{skill.name}</span>
                <span className="cli-skill-level">[{skill.level}]</span>
                <p className="cli-skill-desc">{skill.description}</p>
              </div>
            ))}
          </div>
        );
        break;

      case "projects":
        output = (
          <div className="cli-section">
            <p className="cli-section-title">$ ls /projects</p>
            <div className="cli-project-list">
              {data.projects?.map((proj, i) => (
                <div key={i} className="cli-project-item">
                  <span className="cli-project-icon">{proj.featured ? "★" : "○"}</span>
                  <span className="cli-project-id">{proj.id || proj.name.toLowerCase().replace(/\s+/g, "-")}</span>
                  <span className="cli-project-name">{proj.name}</span>
                  <span className="cli-project-cat">[{proj.category}]</span>
                </div>
              ))}
            </div>
            <p className="cli-hint mt-4">Use 'project [id]' to view details</p>
          </div>
        );
        break;

      case "project":
        if (params.length === 0) {
          output = <p className="cli-error">Usage: project [id]</p>;
        } else {
          const projectId = params[0];
          const project = data.projects?.find(
            (p) => (p.id || p.name.toLowerCase().replace(/\s+/g, "-")) === projectId
          );
          if (project) {
            output = renderProjectDetail(project);
          } else {
            output = <p className="cli-error">Project not found: {projectId}</p>;
          }
        }
        break;

      case "featured":
        const featured = data.projects?.filter((p) => p.featured);
        output = (
          <div className="cli-section">
            <p className="cli-section-title">$ grep -r "featured" /projects</p>
            {featured?.map((proj, i) => (
              <div key={i} className="cli-featured-project">
                <p className="cli-project-name">★ {proj.name}</p>
                <p className="cli-text">{proj.description}</p>
                <div className="cli-project-meta">
                  <span>{proj.engine}</span> • <span>{proj.category}</span> • <span>{proj.year}</span>
                </div>
              </div>
            ))}
          </div>
        );
        break;

      case "stack":
        const technologies = new Set<string>();
        data.projects?.forEach((p) => {
          p.tools?.forEach((tool) => technologies.add(tool));
          p.tags?.forEach((tag) => technologies.add(tag));
        });
        output = (
          <div className="cli-section">
            <p className="cli-section-title">$ cat /tech-stack.txt</p>
            <div className="cli-stack-grid">
              {Array.from(technologies).sort().map((tech, i) => (
                <span key={i} className="cli-stack-item">{tech}</span>
              ))}
            </div>
          </div>
        );
        break;

      case "contact":
        output = (
          <div className="cli-section">
            <p className="cli-section-title">$ cat /contact.txt</p>
            <p className="cli-text">
              <span className="cli-label">Name:</span> {data.name}
            </p>
            <p className="cli-text">
              <span className="cli-label">Location:</span> {data.about.location}
            </p>
            <p className="cli-text">
              <span className="cli-label">Status:</span> {data.hireMe?.availability || "Open to opportunities"}
            </p>
            <p className="cli-hint mt-4">Type 'gui' and navigate to contact page to send a message</p>
          </div>
        );
        break;

      case "resume":
        output = (
          <div className="cli-section">
            <p className="cli-success">Opening resume...</p>
          </div>
        );
        if (data.meta?.resumeUrl) {
          window.open(data.meta.resumeUrl, "_blank");
        }
        break;

      case "clear":
        setHistory([]);
        return;

      case "gui":
        output = <p className="cli-success">Switching to GUI mode...</p>;
        setTimeout(() => router.push("/world/web/simple"), 1000);
        break;

      case "home":
        output = <p className="cli-success">Returning to world selection...</p>;
        setTimeout(() => router.push("/"), 1000);
        break;

      case "ls":
        output = (
          <div className="cli-section">
            <p>projects/  skills/  about.txt  contact.txt  resume.pdf</p>
          </div>
        );
        break;

      case "pwd":
        output = <p>{currentPath}</p>;
        break;

      case "whoami":
        output = <p>{data.name}</p>;
        break;

      case "":
        return;

      default:
        output = (
          <p className="cli-error">
            Command not found: {command}. Type 'help' for available commands.
          </p>
        );
    }

    setHistory((prev) => [
      ...prev,
      {
        command: trimmedCmd,
        output,
        timestamp: new Date(),
      },
    ]);
  }, [data, router, currentPath]);

  const renderProjectDetail = (project: Project) => {
    return (
      <div className="cli-section">
        <p className="cli-section-title">$ cat /projects/{project.id || project.name}</p>
        <div className="cli-project-detail">
          <h3 className="cli-project-header">{project.name}</h3>
          <p className="cli-text">{project.description}</p>
          
          <div className="cli-detail-grid">
            <div>
              <span className="cli-label">Engine/Stack:</span> {project.engine}
            </div>
            <div>
              <span className="cli-label">Category:</span> {project.category}
            </div>
            <div>
              <span className="cli-label">Year:</span> {project.year}
            </div>
            <div>
              <span className="cli-label">Role:</span> {project.role}
            </div>
          </div>

          {project.tools && project.tools.length > 0 && (
            <div className="mt-4">
              <span className="cli-label">Technologies:</span>
              <div className="cli-stack-grid mt-2">
                {project.tools.map((tool, i) => (
                  <span key={i} className="cli-stack-item">{tool}</span>
                ))}
              </div>
            </div>
          )}

          {project.whatILearned && (
            <div className="mt-4">
              <span className="cli-label">Key Learnings:</span>
              <p className="cli-text mt-2">{project.whatILearned}</p>
            </div>
          )}

          {project.learning?.lessons && project.learning.lessons.length > 0 && (
            <div className="mt-4">
              <span className="cli-label">Lessons:</span>
              {project.learning.lessons.map((lesson, i) => (
                <p key={i} className="cli-text">• {lesson}</p>
              ))}
            </div>
          )}

          {project.links && (
            <div className="mt-4">
              <span className="cli-label">Links:</span>
              {project.links.demo && <p className="cli-text">Demo: {project.links.demo}</p>}
              {project.links.github && <p className="cli-text">GitHub: {project.links.github}</p>}
              {project.links.store && <p className="cli-text">Store: {project.links.store}</p>}
            </div>
          )}
        </div>
      </div>
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      executeCommand(input);
      setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const newIndex = historyIndex + 1;
        if (newIndex >= commandHistory.length) {
          setHistoryIndex(-1);
          setInput("");
        } else {
          setHistoryIndex(newIndex);
          setInput(commandHistory[newIndex]);
        }
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      // Basic autocomplete
      const commands = ["help", "about", "skills", "projects", "featured", "stack", "contact", "resume", "clear", "gui", "home"];
      const matches = commands.filter((cmd) => cmd.startsWith(input.toLowerCase()));
      if (matches.length === 1) {
        setInput(matches[0]);
      }
    }
  };

  return (
    <div className="cli-container" onClick={() => inputRef.current?.focus()}>
      <div className="cli-header">
        <div className="cli-header-buttons">
          <span className="cli-btn cli-btn-close" onClick={() => router.push("/")}></span>
          <span className="cli-btn cli-btn-minimize"></span>
          <span className="cli-btn cli-btn-maximize"></span>
        </div>
        <div className="cli-header-title">
          saurabh@portfolio:~$ Web Developer Terminal
        </div>
        <div className="cli-header-actions">
          <button onClick={() => router.push("/world/web/simple")} className="cli-header-btn">
            GUI Mode
          </button>
        </div>
      </div>

      <div className="cli-terminal" ref={terminalRef}>
        {history.map((entry, i) => (
          <div key={i} className="cli-entry">
            {entry.command && (
              <div className="cli-prompt-line">
                <span className="cli-prompt">
                  <span className="cli-user">saurabh@portfolio</span>
                  <span className="cli-separator">:</span>
                  <span className="cli-path">{currentPath}</span>
                  <span className="cli-dollar">$</span>
                </span>
                <span className="cli-command">{entry.command}</span>
              </div>
            )}
            <div className="cli-output">{entry.output}</div>
          </div>
        ))}

        <div className="cli-input-line">
          <span className="cli-prompt">
            <span className="cli-user">saurabh@portfolio</span>
            <span className="cli-separator">:</span>
            <span className="cli-path">{currentPath}</span>
            <span className="cli-dollar">$</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="cli-input"
            autoFocus
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}

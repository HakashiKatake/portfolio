"use client";

import { motion } from "framer-motion";

interface TimelineProject {
  name: string;
  year: number;
  category: string;
  featured?: boolean;
}

interface ProjectTimelineProps {
  projects: TimelineProject[];
  color?: string;
}

export function ProjectTimeline({ projects, color = "#a855f7" }: ProjectTimelineProps) {
  const sortedProjects = [...projects].sort((a, b) => a.year - b.year);
  const years = Array.from(new Set(sortedProjects.map((p) => p.year))).sort();
  const minYear = years[0];
  const maxYear = years[years.length - 1];
  const yearRange = maxYear - minYear || 1;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    show: { x: 0, opacity: 1 },
  };

  return (
    <div className="relative w-full overflow-x-auto py-8">
      <div className="min-w-[800px]">
        <svg viewBox="0 0 1000 300" className="w-full" preserveAspectRatio="xMidYMid meet">
          {/* Main timeline axis */}
          <motion.line
            x1="50"
            y1="150"
            x2="950"
            y2="150"
            stroke={color}
            strokeWidth="3"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5 }}
          />

          {/* Year markers */}
          {years.map((year, i) => {
            const x = 50 + ((year - minYear) / yearRange) * 900;
            return (
              <g key={year}>
                <motion.line
                  x1={x}
                  y1="140"
                  x2={x}
                  y2="160"
                  stroke={color}
                  strokeWidth="2"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: i * 0.1 }}
                />
                <motion.text
                  x={x}
                  y="180"
                  textAnchor="middle"
                  fill={color}
                  fontSize="14"
                  fontWeight="bold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  {year}
                </motion.text>
              </g>
            );
          })}

          {/* Projects */}
          {sortedProjects.map((project, i) => {
            const x = 50 + ((project.year - minYear) / yearRange) * 900;
            const y = i % 2 === 0 ? 80 : 220;
            const isTop = i % 2 === 0;

            return (
              <motion.g
                key={`${project.name}-${i}`}
                initial={{ opacity: 0, y: isTop ? -20 : 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                {/* Connector line */}
                <line
                  x1={x}
                  y1={isTop ? y + 25 : y - 25}
                  x2={x}
                  y2="150"
                  stroke={color}
                  strokeWidth="1"
                  strokeDasharray="3,3"
                  opacity="0.5"
                />

                {/* Project circle */}
                <circle
                  cx={x}
                  cy="150"
                  r={project.featured ? "8" : "5"}
                  fill={color}
                  className="cursor-pointer"
                >
                  <title>{project.name}</title>
                </circle>

                {/* Project card */}
                <rect
                  x={x - 60}
                  y={isTop ? y - 20 : y}
                  width="120"
                  height="50"
                  fill="rgba(0,0,0,0.8)"
                  stroke={color}
                  strokeWidth="2"
                  rx="4"
                  className="cursor-pointer hover:fill-opacity-90 transition-all"
                >
                  <title>{project.name}</title>
                </rect>

                {project.featured && (
                  <text
                    x={x}
                    y={isTop ? y - 5 : y + 15}
                    textAnchor="middle"
                    fill="#fbbf24"
                    fontSize="14"
                  >
                    ★
                  </text>
                )}

                <text
                  x={x}
                  y={isTop ? y + 10 : y + 25}
                  textAnchor="middle"
                  fill="#fff"
                  fontSize="10"
                  fontWeight="bold"
                >
                  {project.name.length > 15 ? project.name.slice(0, 12) + "..." : project.name}
                </text>

                <text
                  x={x}
                  y={isTop ? y + 22 : y + 37}
                  textAnchor="middle"
                  fill={color}
                  fontSize="8"
                  opacity="0.8"
                >
                  {project.category}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

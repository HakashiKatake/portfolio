"use client";

import { motion } from "framer-motion";

interface Skill {
  name: string;
  level: string;
}

interface SkillRadarProps {
  skills: Skill[];
  color?: string;
}

export function SkillRadar({ skills, color = "#a855f7" }: SkillRadarProps) {
  const levelToValue = (level: string): number => {
    switch (level.toLowerCase()) {
      case "advanced":
        return 90;
      case "intermediate":
        return 70;
      case "beginner":
        return 40;
      default:
        return 50;
    }
  };

  const displaySkills = skills.slice(0, 6);
  const angleStep = (Math.PI * 2) / displaySkills.length;
  const centerX = 200;
  const centerY = 200;
  const maxRadius = 150;

  // Generate polygon points for each skill level
  const skillPoints = displaySkills.map((skill, i) => {
    const angle = angleStep * i - Math.PI / 2;
    const value = levelToValue(skill.level);
    const radius = (value / 100) * maxRadius;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY + Math.sin(angle) * radius;
    return { x, y, skill };
  });

  const pathData = skillPoints.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x},${p.y}`).join(" ") + " Z";

  return (
    <div className="flex items-center justify-center p-4">
      <svg viewBox="0 0 400 400" className="w-full max-w-md">
        {/* Background circles */}
        {[0.25, 0.5, 0.75, 1].map((scale, i) => (
          <circle
            key={i}
            cx={centerX}
            cy={centerY}
            r={maxRadius * scale}
            fill="none"
            stroke={color}
            strokeOpacity={0.1}
            strokeWidth="1"
          />
        ))}

        {/* Axis lines */}
        {displaySkills.map((_, i) => {
          const angle = angleStep * i - Math.PI / 2;
          const x = centerX + Math.cos(angle) * maxRadius;
          const y = centerY + Math.sin(angle) * maxRadius;
          return (
            <line
              key={i}
              x1={centerX}
              y1={centerY}
              x2={x}
              y2={y}
              stroke={color}
              strokeOpacity={0.2}
              strokeWidth="1"
            />
          );
        })}

        {/* Skill polygon */}
        <motion.path
          d={pathData}
          fill={color}
          fillOpacity={0.2}
          stroke={color}
          strokeWidth="2"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        {/* Skill points and labels */}
        {skillPoints.map((point, i) => {
          const angle = angleStep * i - Math.PI / 2;
          const labelRadius = maxRadius + 30;
          const labelX = centerX + Math.cos(angle) * labelRadius;
          const labelY = centerY + Math.sin(angle) * labelRadius;

          return (
            <g key={i}>
              <motion.circle
                cx={point.x}
                cy={point.y}
                r="5"
                fill={color}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.3 }}
              />
              <motion.text
                x={labelX}
                y={labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={color}
                fontSize="12"
                fontWeight="bold"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.1 + 0.3 }}
              >
                {point.skill.name}
              </motion.text>
              <motion.text
                x={labelX}
                y={labelY + 14}
                textAnchor="middle"
                fill={color}
                fontSize="9"
                opacity={0.7}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: i * 0.1 + 0.3 }}
              >
                {point.skill.level}
              </motion.text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

"use client";

import { motion } from "framer-motion";

interface TechStackVisualProps {
  technologies: string[];
  color?: string;
}

export function TechStackVisual({ technologies, color = "#a855f7" }: TechStackVisualProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { scale: 0, opacity: 0 },
    show: { scale: 1, opacity: 1 },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="flex flex-wrap gap-3 items-center justify-center p-6"
    >
      {technologies.map((tech, index) => {
        const size = 60 + Math.random() * 40;
        return (
          <motion.div
            key={tech}
            variants={itemVariants}
            whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
            className="relative group cursor-pointer"
            style={{
              width: `${size}px`,
              height: `${size}px`,
            }}
          >
            <svg
              viewBox="0 0 100 100"
              className="w-full h-full"
              style={{
                filter: `drop-shadow(0 0 8px ${color}40)`,
              }}
            >
              {/* Hexagon */}
              <polygon
                points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5"
                fill="none"
                stroke={color}
                strokeWidth="2"
                className="group-hover:animate-pulse"
              />
              <polygon
                points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5"
                fill={color}
                fillOpacity="0.1"
                className="group-hover:fill-opacity-20 transition-all"
              />
              
              {/* Tech name - abbreviated */}
              <text
                x="50"
                y="55"
                textAnchor="middle"
                fill={color}
                fontSize="12"
                fontWeight="bold"
                fontFamily="monospace"
              >
                {tech.slice(0, 4)}
              </text>
            </svg>
            
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-black text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
              {tech}
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

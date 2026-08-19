"use client";

import { motion } from "framer-motion";
import { 
  SiTypescript, SiJavascript, SiReact, SiNextdotjs, SiNodedotjs,
  SiPython, SiGo, SiCplusplus, SiUnity, SiGodotengine,
  SiPostgresql, SiMongodb, SiRedis, SiDocker, SiGit,
  SiTailwindcss, SiFastapi, SiExpress, SiPrisma, SiSupabase,
  SiVercel, SiFramer, SiThreedotjs
} from "react-icons/si";
import { 
  FaDatabase, FaCloud, FaCode, FaGamepad, FaMobile,
  FaServer, FaRocket, FaTools, FaCube, FaBolt
} from "react-icons/fa";
import { IconType } from "react-icons";

interface TechStackGridProps {
  technologies: string[];
  color?: string;
}

// Map technology names to their icons
const techIcons: Record<string, IconType> = {
  // Languages
  "TypeScript": SiTypescript,
  "JavaScript": SiJavascript,
  "Python": SiPython,
  "Go": SiGo,
  "C++": SiCplusplus,
  "C#": FaCode,
  
  // Frontend
  "React": SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  "Framer Motion": SiFramer,
  "Three.js": SiThreedotjs,
  
  // Backend
  "Node.js": SiNodedotjs,
  "Express": SiExpress,
  "FastAPI": SiFastapi,
  "Fastify": FaBolt,
  
  // Game Engines
  "Unity": SiUnity,
  "Godot": SiGodotengine,
  "Phaser": FaGamepad,
  
  // Databases
  "PostgreSQL": SiPostgresql,
  "MongoDB": SiMongodb,
  "Redis": SiRedis,
  "Prisma": SiPrisma,
  "Supabase": SiSupabase,
  
  // DevOps & Tools
  "Docker": SiDocker,
  "Git": SiGit,
  "Vercel": SiVercel,
  "AWS": FaCloud,
  
  // Generic fallbacks
  "Database": FaDatabase,
  "Cloud": FaCloud,
  "Game": FaGamepad,
  "Mobile": FaMobile,
  "Server": FaServer,
  "Deploy": FaRocket,
  "Tools": FaTools,
  "3D": FaCube,
};

// Function to get icon for a technology (with fuzzy matching)
const getIconForTech = (tech: string): IconType => {
  // Exact match
  if (techIcons[tech]) return techIcons[tech];
  
  // Fuzzy match (case insensitive, partial match)
  const lowerTech = tech.toLowerCase();
  
  for (const [key, icon] of Object.entries(techIcons)) {
    if (key.toLowerCase().includes(lowerTech) || lowerTech.includes(key.toLowerCase())) {
      return icon;
    }
  }
  
  // Category-based fallback
  if (lowerTech.includes("react") || lowerTech.includes("next") || lowerTech.includes("vue")) return SiReact;
  if (lowerTech.includes("node") || lowerTech.includes("express")) return SiNodedotjs;
  if (lowerTech.includes("python") || lowerTech.includes("django") || lowerTech.includes("flask")) return SiPython;
  if (lowerTech.includes("mongo") || lowerTech.includes("database") || lowerTech.includes("sql")) return FaDatabase;
  if (lowerTech.includes("docker") || lowerTech.includes("kubernetes")) return SiDocker;
  if (lowerTech.includes("aws") || lowerTech.includes("azure") || lowerTech.includes("cloud")) return FaCloud;
  if (lowerTech.includes("unity") || lowerTech.includes("unreal") || lowerTech.includes("game")) return FaGamepad;
  if (lowerTech.includes("mobile") || lowerTech.includes("android") || lowerTech.includes("ios")) return FaMobile;
  
  // Default
  return FaCode;
};

export function TechStackGrid({ technologies, color = "#a855f7" }: TechStackGridProps) {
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
      className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-6 p-6"
    >
      {technologies.map((tech, index) => {
        const Icon = getIconForTech(tech);
        
        return (
          <motion.div
            key={tech}
            variants={itemVariants}
            whileHover={{ 
              scale: 1.15, 
              y: -8,
              transition: { duration: 0.2 }
            }}
            className="relative group cursor-pointer flex flex-col items-center gap-2"
          >
            <div
              className="w-16 h-16 rounded-lg flex items-center justify-center transition-all group-hover:shadow-lg"
              style={{
                backgroundColor: `${color}15`,
                border: `2px solid ${color}40`,
                boxShadow: `0 0 20px ${color}20`,
              }}
            >
              <Icon 
                className="w-8 h-8 transition-all group-hover:scale-110" 
                style={{ color }}
              />
            </div>
            
            {/* Tech name */}
            <span 
              className="text-xs font-bold text-center leading-tight max-w-[80px] truncate"
              style={{ color }}
            >
              {tech}
            </span>
            
            {/* Hover tooltip */}
            <div 
              className="absolute -top-12 left-1/2 transform -translate-x-1/2 px-3 py-1.5 rounded text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 pointer-events-none"
              style={{
                backgroundColor: color,
                color: '#fff',
              }}
            >
              {tech}
              <div 
                className="absolute top-full left-1/2 transform -translate-x-1/2 -mt-px border-4 border-transparent"
                style={{
                  borderTopColor: color,
                }}
              />
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}

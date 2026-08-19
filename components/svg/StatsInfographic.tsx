"use client";

import { motion } from "framer-motion";

interface Stat {
  label: string;
  value: number;
  icon: string;
}

interface StatsInfographicProps {
  stats: Stat[];
  color?: string;
}

export function StatsInfographic({ stats, color = "#a855f7" }: StatsInfographicProps) {
  const maxValue = Math.max(...stats.map((s) => s.value));

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
      {stats.map((stat, index) => {
        const barHeight = (stat.value / maxValue) * 100;

        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex flex-col items-center"
          >
            <div className="relative w-full h-32 mb-2">
              <svg viewBox="0 0 100 120" className="w-full h-full">
                {/* Background bar */}
                <rect
                  x="30"
                  y="10"
                  width="40"
                  height="100"
                  fill={color}
                  fillOpacity="0.1"
                  stroke={color}
                  strokeWidth="2"
                  rx="4"
                />

                {/* Animated value bar */}
                <motion.rect
                  x="30"
                  y={110 - barHeight}
                  width="40"
                  height={barHeight}
                  fill={color}
                  fillOpacity="0.6"
                  initial={{ height: 0, y: 110 }}
                  animate={{ height: barHeight, y: 110 - barHeight }}
                  transition={{ duration: 1, delay: index * 0.1 }}
                />

                {/* Icon */}
                <motion.text
                  x="50"
                  y="70"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="24"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                >
                  {stat.icon}
                </motion.text>

                {/* Value */}
                <motion.text
                  x="50"
                  y="5"
                  textAnchor="middle"
                  fill={color}
                  fontSize="20"
                  fontWeight="bold"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.7 }}
                >
                  {stat.value}
                </motion.text>
              </svg>
            </div>

            <p
              className="text-center font-bold text-sm uppercase tracking-wider"
              style={{ color }}
            >
              {stat.label}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}

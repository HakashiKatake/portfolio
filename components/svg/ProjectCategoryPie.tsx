"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface CategoryData {
  category: string;
  count: number;
  color: string;
}

interface ProjectCategoryPieProps {
  data: CategoryData[];
}

export function ProjectCategoryPie({ data }: ProjectCategoryPieProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  
  const total = data.reduce((sum, item) => sum + item.count, 0);
  const centerX = 200;
  const centerY = 200;
  const radius = 120;

  let currentAngle = -90; // Start from top

  const slices = data.map((item, index) => {
    const angle = (item.count / total) * 360;
    const startAngle = currentAngle;
    const endAngle = currentAngle + angle;
    currentAngle = endAngle;

    // Convert to radians
    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;

    // Calculate arc path
    const x1 = centerX + radius * Math.cos(startRad);
    const y1 = centerY + radius * Math.sin(startRad);
    const x2 = centerX + radius * Math.cos(endRad);
    const y2 = centerY + radius * Math.sin(endRad);

    const largeArcFlag = angle > 180 ? 1 : 0;

    const pathData = [
      `M ${centerX} ${centerY}`,
      `L ${x1} ${y1}`,
      `A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}`,
      "Z",
    ].join(" ");

    // Label position (middle of slice, slightly outside)
    const midAngle = (startAngle + angle / 2) * (Math.PI / 180);
    const labelRadius = radius * 0.7;
    const labelX = centerX + labelRadius * Math.cos(midAngle);
    const labelY = centerY + labelRadius * Math.sin(midAngle);

    return {
      pathData,
      labelX,
      labelY,
      ...item,
      percentage: ((item.count / total) * 100).toFixed(1),
    };
  });

  return (
    <div className="flex items-center justify-center p-4">
      <svg viewBox="0 0 500 400" className="w-full max-w-lg">
        {/* Pie slices */}
        <g>
          {slices.map((slice, index) => (
            <motion.g
              key={slice.category}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <motion.path
                d={slice.pathData}
                fill={slice.color}
                fillOpacity={hoveredIndex === index ? 0.9 : 0.7}
                stroke="#fff"
                strokeWidth="2"
                className="cursor-pointer"
                animate={{
                  scale: hoveredIndex === index ? 1.05 : 1,
                }}
                transition={{ duration: 0.2 }}
              />
              
              {/* Count label */}
              <text
                x={slice.labelX}
                y={slice.labelY}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="#fff"
                fontSize="24"
                fontWeight="bold"
                className="pointer-events-none"
              >
                {slice.count}
              </text>
            </motion.g>
          ))}
        </g>

        {/* Legend */}
        <g transform="translate(350, 50)">
          {slices.map((slice, index) => (
            <g key={slice.category} transform={`translate(0, ${index * 40})`}>
              <rect
                x="0"
                y="0"
                width="20"
                height="20"
                fill={slice.color}
                opacity={hoveredIndex === index || hoveredIndex === null ? 1 : 0.4}
              />
              <text
                x="30"
                y="10"
                dominantBaseline="middle"
                fill="#fff"
                fontSize="12"
                fontWeight="bold"
                opacity={hoveredIndex === index || hoveredIndex === null ? 1 : 0.4}
              >
                {slice.category}
              </text>
              <text
                x="30"
                y="24"
                dominantBaseline="middle"
                fill="#ccc"
                fontSize="10"
                opacity={hoveredIndex === index || hoveredIndex === null ? 1 : 0.4}
              >
                {slice.percentage}%
              </text>
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

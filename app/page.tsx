"use client";

import { motion } from "framer-motion";
import { Gamepad2, Globe } from "lucide-react";
import { GlareCard } from "@/components/ui/glare-card";
import type { LucideIcon } from "lucide-react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;
const EASE_IN_OUT = [0.77, 0, 0.175, 1] as const;

interface WorldData {
  id: "game" | "web";
  title: string;
  line: string;
  accentHex: string;
  gradientFrom: string;
  gradientTo: string;
  glowHex: string;
  icon: LucideIcon;
  coolHref: string;
  simpleHref: string;
}

const WORLDS: WorldData[] = [
  {
    id: "game",
    title: "Game Dev",
    line: "Unity · C# · Mobile · PC · Game Jams",
    accentHex: "#a855f7",
    gradientFrom: "#150826",
    gradientTo: "#0b0418",
    glowHex: "#7c3aed",
    icon: Gamepad2,
    coolHref: "/world/game/cool",
    simpleHref: "/world/game/simple",
  },
  {
    id: "web",
    title: "Web Dev",
    line: "Full-Stack · Backend · Distributed Systems",
    accentHex: "#22d3ee",
    gradientFrom: "#031318",
    gradientTo: "#020c10",
    glowHex: "#0891b2",
    icon: Globe,
    coolHref: "/world/web/cool",
    simpleHref: "/world/web/simple",
  },
];

function WorldCard({ world, delay }: { world: WorldData; delay: number }) {
  const { title, line, accentHex, gradientFrom, gradientTo, glowHex, icon: Icon, coolHref, simpleHref } = world;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: EASE_OUT, delay }}
      className="flex flex-col items-center gap-4"
    >
      {/* Glare card — pure visual, no interactive children inside */}
      <div
        style={{ filter: `drop-shadow(0 0 40px ${glowHex}28)`, width: "100%" }}
      >
        <GlareCard
          containerClassName="!w-full ![aspect-ratio:unset]"
          className="!bg-transparent"
          contentStyle={{
            background: `linear-gradient(150deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
          }}
        >
          {/* Top accent bar */}
          <div
            className="h-[1px] w-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${accentHex}80, transparent)`,
            }}
          />

          {/* Card body — centered, breathing room */}
          <div className="flex flex-col items-center justify-center gap-5 px-8 py-16 text-center">
            {/* Icon */}
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{
                background: `${accentHex}12`,
                border: `1px solid ${accentHex}35`,
                boxShadow: `0 0 20px ${accentHex}20`,
              }}
            >
              <Icon size={24} style={{ color: accentHex }} strokeWidth={1.5} />
            </div>

            {/* Title */}
            <h2
              className="text-3xl font-bold tracking-tight leading-none"
              style={{ color: accentHex, textShadow: `0 0 20px ${accentHex}50` }}
            >
              {title}
            </h2>

            {/* Single clean descriptor line */}
            <p className="text-[13px] text-white/40 leading-relaxed max-w-[28ch]">
              {line}
            </p>
          </div>

          {/* Bottom accent bar */}
          <div
            className="h-[1px] w-full"
            style={{
              background: `linear-gradient(90deg, transparent, ${accentHex}40, transparent)`,
            }}
          />
        </GlareCard>
      </div>

      {/* Buttons live OUTSIDE the card so pointer-events work */}
      <div className="flex w-full gap-3">
        {/* Primary — solid fill */}
        <motion.a
          href={coolHref}
          whileHover={{ scale: 1.04, filter: "brightness(1.15)" }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-bold tracking-wide cursor-pointer select-none"
          style={{ background: accentHex, color: "#080808" }}
        >
          Interactive
          <span className="text-[15px] leading-none" style={{ color: "#08080899" }}>→</span>
        </motion.a>

        {/* Secondary — clearly visible ghost */}
        <motion.a
          href={simpleHref}
          whileHover={{ scale: 1.04, backgroundColor: `${accentHex}18` }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
          className="flex-1 flex items-center justify-center py-3 rounded-lg text-sm font-semibold tracking-wide cursor-pointer select-none"
          style={{
            color: accentHex,
            border: `1.5px solid ${accentHex}70`,
            background: `${accentHex}0a`,
          }}
        >
          Classic
        </motion.a>
      </div>
    </motion.div>
  );
}

export default function WorldSelectionPage() {
  return (
    <main className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden">
      {/* Background gif */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: "url('/stars.gif')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 z-[1] bg-[#04040e]/60" />
      <div
        className="absolute inset-0 z-[2] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse 85% 65% at 50% 50%, transparent 35%, #04040e 100%)",
        }}
      />

      {/* Top line */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-px z-[3]"
        style={{ background: "linear-gradient(90deg, transparent, #7c3aed 40%, #22d3ee 60%, transparent)" }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 0.7 }}
        transition={{ duration: 1.2, ease: EASE_IN_OUT }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-3xl px-6 py-16 flex flex-col items-center gap-10">

        {/* Header */}
        <div className="flex flex-col items-center gap-2 text-center">
          <motion.h1
            className="text-6xl sm:text-8xl font-black tracking-tighter text-white leading-none"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
          >
            Saurabh
          </motion.h1>
          <motion.p
            className="text-sm text-white/35 mt-1"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE_OUT, delay: 0.12 }}
          >
            Pick a world
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-6 w-full">
          {WORLDS.map((world, i) => (
            <WorldCard key={world.id} world={world} delay={0.22 + i * 0.12} />
          ))}
        </div>
      </div>

      {/* Bottom line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px z-[3]"
        style={{ background: "linear-gradient(90deg, transparent, #22d3ee 40%, #7c3aed 60%, transparent)" }}
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ scaleX: 1, opacity: 0.7 }}
        transition={{ duration: 1.2, ease: EASE_IN_OUT, delay: 0.1 }}
      />
    </main>
  );
}

"use client";
import { motion } from "framer-motion";
import { PixelIcon } from "./Pixel";
import { portfolio } from "./data";
import type { AppDef } from "./types";

const list = {
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.25 } },
};
const item = {
  hidden: { opacity: 0, scale: 0.6 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring" as const, stiffness: 400, damping: 18 },
  },
};

export default function HomeScreen({
  onOpen,
  ready,
}: {
  onOpen: (a: AppDef) => void;
  ready: boolean;
}) {
  const { profile, apps } = portfolio;
  return (
    <section
      aria-label="Home screen"
      className="absolute inset-0 bg-gradient-to-b from-px-plum to-px-night px-[6cqw] pt-[14cqw]"
    >
      <div
        className="pixel-border mb-[7cqw] bg-px-plum2 p-[5cqw]"
        style={{ ["--c" as string]: "#4cc9f0" }}
      >
        <h1 className="font-pixel text-[4.4cqw] leading-[1.5] text-px-gold">
          Hi, I am {profile.name}
        </h1>
        <p className="mt-[3cqw] text-[6.4cqw] leading-none">
          {profile.role}. {profile.tagline}
        </p>
      </div>
      <motion.div
        className="grid grid-cols-3 gap-x-[3cqw] gap-y-[7cqw]"
        variants={list}
        initial="hidden"
        animate={ready ? "show" : "hidden"}
      >
        {apps.map((a: AppDef) => (
          <motion.button
            key={a.id}
            variants={item}
            whileTap={{ scale: 0.88, y: 3 }}
            onClick={() => onOpen(a)}
            aria-label={`Open ${a.label}`}
            className="flex flex-col items-center gap-[2.4cqw]"
          >
            <div
              className="grid h-[19cqw] w-[19cqw] place-items-center shadow-[inset_0_-4px_0_#0006,inset_0_4px_0_#fff4,0_0_0_3px_#1b1030,0_0_0_6px_#fff4d6]"
              style={{ background: a.color }}
            >
              <PixelIcon rows={a.icon} className="h-[62%] w-[62%]" />
            </div>
            <span className="font-pixel text-[3cqw]">{a.label}</span>
          </motion.button>
        ))}
      </motion.div>
    </section>
  );
}

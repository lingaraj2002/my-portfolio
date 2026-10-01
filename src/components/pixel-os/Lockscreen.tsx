"use client";
import { motion } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { Wallpaper } from "./Pixel";
import { useClock } from "./useClock";
import { portfolio } from "./data";

export default function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const { time, date } = useClock();
  const n = portfolio.profile.lockNotice;
  return (
    <motion.section
      aria-label="Lock screen"
      className="absolute inset-0 z-[7] cursor-grab touch-none"
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.45, ease: "easeIn" } }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      drag="y"
      dragConstraints={{ top: 0, bottom: 0 }}
      dragElastic={{ top: 0.7, bottom: 0 }}
      onDragEnd={(_, i) => {
        if (i.offset.y < -120 || i.velocity.y < -500) onUnlock();
      }}
      onTap={onUnlock}
    >
      <Wallpaper />
      <div className="absolute top-[22cqw] w-full text-center [text-shadow:4px_4px_0_#1b1030]">
        <b className="block font-pixel text-[15cqw] font-normal leading-none">
          {time}
        </b>
        <span className="mt-[4cqw] block text-[8cqw]">{date}</span>
      </div>
      <div
        className="pixel-border absolute inset-x-[6cqw] bottom-[34cqw] bg-px-night p-[4cqw] text-[6cqw] leading-[1.1]"
        style={{ ["--c" as string]: "#fff4d6" }}
      >
        <small className="mb-[2cqw] block font-pixel text-[3cqw] text-px-gold">
          {n.title}
        </small>
        {n.text}
      </div>
      <motion.button
        onClick={onUnlock}
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
        className="absolute bottom-[10cqw] flex w-full flex-col items-center font-pixel text-[3.2cqw] [text-shadow:2px_2px_0_#1b1030]"
      >
        <ChevronUp size={28} strokeWidth={3} />
        SWIPE UP OR TAP
      </motion.button>
    </motion.section>
  );
}

"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { PixelAvatar, Wallpaper } from "./Pixel";
import { useClock } from "./useClock";
import { portfolio } from "./data";

/** Reveals `text` one character at a time (instant if reduced motion). */
function useTyping(text: string, speed = 35, delay = 700) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(text.length);
      return;
    }
    setCount(0);
    let i = 0;
    let iv: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => {
      iv = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= text.length) clearInterval(iv);
      }, speed);
    }, delay);
    return () => {
      clearTimeout(t);
      if (iv) clearInterval(iv);
    };
  }, [text, speed, delay]);
  return text.slice(0, count);
}

function Typed({ text }: { text: string }) {
  const shown = useTyping(text);
  const done = shown.length === text.length;
  return (
    <p className="relative">
      {/* invisible copy reserves the final height so the card never jumps */}
      <span className="opacity-0">{text}</span>
      <span aria-hidden className="absolute inset-0">
        {shown}
        <span
          className={`ml-[0.6cqw] inline-block h-[1em] w-[0.45em] translate-y-[0.15em] bg-current ${
            done ? "px-colon" : ""
          }`}
        />
      </span>
    </p>
  );
}

export default function LockScreen({ onUnlock }: { onUnlock: () => void }) {
  const { hh, mm, date } = useClock();
  const n = portfolio.profile.lockNotice;
  // Optional: add name / role to profile in portfolio.json to show a sender line
  const p = portfolio.profile as unknown as { name?: string; role?: string };
  const from = [p.name, p.role].filter(Boolean).join(" · ");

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
      // onTap={onUnlock}
    >
      <Wallpaper />

      {/* Clock + date */}
      <div className="absolute top-[22cqw] w-full text-center">
        <b className="block font-pixel text-[15cqw] font-normal leading-none [text-shadow:3px_3px_0_#c0508a,6px_6px_0_#1b1030]">
          {hh}
          <span className="px-colon">:</span>
          {mm}
        </b>
        <span className="mt-[5cqw] block text-[8cqw] [text-shadow:4px_4px_0_#1b1030]">
          {date}
        </span>
        <div className="mx-auto mt-[2cqw] h-[1cqw] w-[28cqw] bg-px-gold" />
      </div>

      {/* Notification */}
      <div className="px-card absolute inset-x-[8cqw] bottom-[50%] translate-y-1/2 p-[3.5cqw] leading-[1.15]">
        <div className="mb-[2.5cqw] flex items-center justify-between font-pixel text-[3cqw]">
          <small className="text-px-gold">{n.title}</small>
          <small className="opacity-60">now</small>
        </div>
        <div className="flex items-start gap-[3cqw]">
          <PixelAvatar
            color="#f2706f"
            className="h-[11cqw] w-[11cqw] shrink-0"
          />
          <div className="min-w-0 text-[5.6cqw]">
            {from && (
              <div className="mb-[1cqw] text-[4.2cqw] opacity-70">{from}</div>
            )}
            <Typed text={n.text} />
          </div>
        </div>
      </div>

      {/* Unlock hint */}
      <p
        // onClick={onUnlock}
        className="absolute bottom-[10cqw] flex w-full flex-col items-center font-pixel text-[3.2cqw] [text-shadow:2px_2px_0_#1b1030]"
      >
        <span className="px-bob">
          <ChevronUp size={28} strokeWidth={3} />
        </span>
        <span className="px-blink mt-[1cqw]">SWIPE UP FOR UNLOCK</span>
      </p>

      {/* CRT scanlines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[repeating-linear-gradient(0deg,#000_0_1px,transparent_1px_3px)]"
      />
    </motion.section>
  );
}

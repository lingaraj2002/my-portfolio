"use client";
import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { BatteryFull, Signal } from "lucide-react";
import HomeScreen from "./Homescreen";
import LockScreen from "./Lockscreen";
import AppSheet from "./AppSheet";
import { useClock } from "./useClock";
import { pixel, body } from "./fonts";
import type { AppDef } from "./types";

export default function PixelOS() {
  const [locked, setLocked] = useState(true);
  const [active, setActive] = useState<AppDef | null>(null);
  const { hh, mm } = useClock();

  const open = (a: AppDef) =>
    a.type === "lock" ? (setActive(null), setLocked(true)) : setActive(a);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
      if (e.key === "Enter" && locked) setLocked(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [locked]);

  return (
    <main
      className={`${pixel.variable} ${body.variable} fixed inset-0 z-50 grid place-items-center overflow-hidden bg-[#0c0716] font-body text-px-cream`}
    >
      {/* Same 9:19 phone on every desktop size; full-bleed on small phones. Space around it stays blank. */}
      <div className="phone relative aspect-[9/19] h-[calc(100dvh-2rem)] max-w-[100vw] overflow-hidden bg-px-night [container-type:inline-size] max-[520px]:aspect-auto max-[520px]:h-dvh max-[520px]:w-screen">
        <div className="pointer-events-none absolute inset-x-0 top-0 z-[9] flex items-center justify-between px-[6cqw] py-[3.2cqw] font-pixel text-[3cqw] [text-shadow:2px_2px_0_rgba(0,0,0,.45)]">
          <span>
            {hh}:{mm}
          </span>
          <span className="flex items-center gap-[2cqw]">
            <Signal size={14} strokeWidth={3} />
            <BatteryFull size={16} strokeWidth={3} />
          </span>
        </div>

        <HomeScreen onOpen={open} ready={!locked} />

        <AnimatePresence>
          {active && (
            <AppSheet
              key={active.id}
              app={active}
              onClose={() => setActive(null)}
            />
          )}
        </AnimatePresence>
        <AnimatePresence initial={false}>
          {locked && (
            <LockScreen key="lock" onUnlock={() => setLocked(false)} />
          )}
        </AnimatePresence>

        <button
          aria-label="Home"
          onClick={() => setActive(null)}
          className="absolute bottom-[3cqw] left-1/2 z-10 h-[2cqw] w-[30cqw] -translate-x-1/2 bg-px-cream shadow-[0_0_0_2px_#1b1030]"
        />
      </div>
    </main>
  );
}

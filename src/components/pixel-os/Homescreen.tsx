"use client";
import { motion } from "framer-motion";
import { PixelAvatar, PixelIcon, Wallpaper } from "./Pixel";
import { useClock } from "./useClock";
import { portfolio } from "./data";
import type { AppDef } from "./types";

// Edit these two to match you
const STATUS = "Open to work";
const CV_URL = "/lingaraj_resume.pdf";

/** Pinned to the dock. Everything else goes in the grid. */
const DOCK: AppDef["type"][] = ["about", "contact", "lock"];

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

/** Skill levels may be 0-5 or 0-100; normalise to 0-1. */
const pct = (l: number) => (l <= 5 ? l / 5 : l / 100);

function AppButton({
  app,
  onOpen,
  size = 19,
  badge,
}: {
  app: AppDef;
  onOpen: (a: AppDef) => void;
  size?: number;
  badge?: number;
}) {
  return (
    <motion.button
      variants={item}
      whileTap={{ scale: 0.92, y: 3 }}
      onClick={() => onOpen(app)}
      aria-label={`Open ${app.label}`}
      className="flex flex-col items-center gap-[4cqw] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-px-gold"
    >
      {/* one cream line with notched corners + hard drop shadow (no double border) */}
      <div
        className="relative grid place-items-center shadow-[inset_0_-4px_0_#0006,inset_0_4px_0_#fff4,0_-3px_0_#fff4d6,0_3px_0_#fff4d6,-3px_0_0_#fff4d6,3px_0_0_#fff4d6,0_6px_0_#0c0716]"
        style={{
          background: app.color,
          width: `${size}cqw`,
          height: `${size}cqw`,
        }}
      >
        <PixelIcon rows={app.icon} className="h-[62%] w-[62%]" />
        {badge ? (
          <span className="absolute -right-[3cqw] -top-[3cqw] min-w-[5cqw] bg-px-coral px-[1cqw] text-center font-pixel text-[2.6cqw] leading-[5cqw] text-px-cream shadow-[0_0_0_2px_#1b1030]">
            {badge}
          </span>
        ) : null}
      </div>
      <span className="font-pixel text-[3cqw] [text-shadow:2px_2px_0_#1b1030]">
        {app.label}
      </span>
    </motion.button>
  );
}

export default function HomeScreen({
  onOpen,
  ready,
}: {
  onOpen: (a: AppDef) => void;
  ready: boolean;
}) {
  const { profile, apps, skills, projects, timeline } = portfolio;
  const grid = apps.filter((a) => !DOCK.includes(a.type));
  const dock = DOCK.map((t) => apps.find((a) => a.type === t)).filter(
    (a): a is AppDef => !!a,
  );
  const contact = apps.find((a) => a.type === "contact");
  const top = [...skills].sort((a, b) => b.level - a.level).slice(0, 3);
  const { hh, mm } = useClock();
  const state = ready ? "show" : "hidden";

  return (
    <section
      aria-label="Home screen"
      className="absolute inset-0 overflow-hidden bg-px-night px-[6cqw] pt-[14cqw]"
    >
      {/* same sunset as the lock screen, dimmed so icons stay readable */}
      <div aria-hidden className="absolute inset-0 opacity-40">
        <Wallpaper />
      </div>

      <div className="relative z-[1]">
        {/* Profile card */}
        <div className="px-card p-[4cqw]">
          <div className="flex items-center gap-[3.5cqw]">
            <PixelAvatar
              color="#f2706f"
              className="h-[14cqw] w-[14cqw] shrink-0"
            />
            <div className="min-w-0">
              <h1 className="font-pixel leading-[1.5]">
                <span className="block text-[3cqw]">Hi, I am</span>
                <span className="block text-[5cqw] text-px-gold">
                  {profile.name}
                </span>
              </h1>
              <p className="text-[5.4cqw] leading-none">{profile.role}</p>
              <p className="mt-[1.8cqw] flex items-center gap-[1.8cqw] font-pixel text-[2.6cqw] text-px-mint">
                <span
                  aria-hidden
                  className="px-colon h-[2cqw] w-[2cqw] bg-px-mint"
                />
                {STATUS}
              </p>
            </div>
          </div>
          <p className="mt-[3cqw] text-[5.2cqw] leading-[1.1] opacity-90">
            {profile.tagline}
          </p>
          <div className="mt-[3.5cqw] flex gap-[3.5cqw]">
            {contact && (
              <button
                onClick={() => onOpen(contact)}
                className="w-2/5 px-btn bg-px-gold px-[3.5cqw] py-[2.2cqw] font-pixel text-[3cqw] text-px-night [--c:#ffd166] text-center"
              >
                Contact
              </button>
            )}
            <a
              href={CV_URL}
              download
              className="w-3/5 px-btn px-[3.5cqw] py-[2.2cqw] font-pixel text-[3cqw] text-center"
            >
              Download CV
            </a>
          </div>
        </div>

        {/* App grid */}
        <motion.div
          className="mt-[7cqw] grid grid-cols-3 gap-x-[3cqw]"
          variants={list}
          initial="hidden"
          animate={state}
        >
          {grid.map((a) => (
            <AppButton
              key={a.id}
              app={a}
              onOpen={onOpen}
              badge={
                a.type === "timeline"
                  ? timeline.length
                  : a.type === "skills"
                    ? skills.length
                    : a.type === "projects"
                      ? projects.length
                      : undefined
              }
            />
          ))}
        </motion.div>

        {/* Widget: top skills */}
        {/* <div className="px-card mt-[8cqw] p-[3.5cqw]">
          <p className="mb-[2.5cqw] font-pixel text-[3cqw] text-px-gold">
            Top skills
          </p>
          {top.map((s) => {
            const on = Math.round(pct(s.level) * 10);
            return (
              <div
                key={s.name}
                className="mb-[2cqw] flex items-center gap-[2.5cqw] last:mb-0"
              >
                <span className="w-[24cqw] shrink-0 text-[4.6cqw] leading-none">
                  {s.name}
                </span>
                <div
                  className="flex flex-1 gap-[0.8cqw]"
                  role="img"
                  aria-label={`${s.name}: ${on} out of 10`}
                >
                  {Array.from({ length: 10 }, (_, i) => (
                    <i
                      key={i}
                      className={`h-[3cqw] flex-1 ${
                        i < on ? "bg-px-mint" : "bg-px-plum2"
                      }`}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div> */}
      </div>

      {/* Dock */}
      <motion.div
        className="px-card absolute inset-x-[7cqw] bottom-[11cqw] z-[1] flex justify-around px-[3cqw] pb-[3.5cqw] pt-[4cqw]"
        variants={list}
        initial="hidden"
        animate={state}
      >
        {dock.map((a) => (
          <AppButton key={a.id} app={a} onOpen={onOpen} size={15} />
        ))}
      </motion.div>
    </section>
  );
}

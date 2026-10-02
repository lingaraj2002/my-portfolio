"use client";
import type { CSSProperties, ReactNode } from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaUpwork } from "react-icons/fa6";
import { PixelAvatar } from "./Pixel";
import { portfolio } from "./data";
import type { AppDef } from "./types";

const icons = {
  mail: FaEnvelope,
  github: FaGithub,
  linkedin: FaLinkedin,
  upwork: FaUpwork,
};

function Card({
  color,
  title,
  children,
}: {
  color: string;
  title?: string;
  children: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="pixel-border bg-px-plum p-[4.5cqw] text-[6cqw] leading-[1.05]"
      style={{ "--c": color } as CSSProperties}
    >
      {title && (
        <h2
          className="mb-[2.5cqw] font-pixel text-[3.8cqw] font-normal leading-[1.5]"
          style={{ color }}
        >
          {title}
        </h2>
      )}
      {children}
    </motion.div>
  );
}

export default function AppContent({ app }: { app: AppDef }) {
  const { profile, skills, projects, timeline, contact } = portfolio;
  const c = app.color;

  switch (app.type) {
    case "about":
      return (
        <>
          <Card color={c}>
            <PixelAvatar
              color={c}
              className="mx-auto mb-[3cqw] h-[30cqw] w-[30cqw]"
            />
            <h2
              className="mb-[2cqw] font-pixel text-[3.8cqw] font-normal"
              style={{ color: c }}
            >
              {profile.name}
            </h2>
            <p>{profile.bio}</p>
          </Card>
          <Card color={c} title="QUICK FACTS">
            <ul>
              {profile.facts.map((f: string) => (
                <li
                  key={f}
                  className="py-[1cqw] before:text-px-coral before:content-['>_']"
                >
                  {f}
                </li>
              ))}
            </ul>
          </Card>
        </>
      );
    case "skills":
      return (
        <Card color={c} title="SKILL LEVELS">
          {skills.map((s) => (
            <div key={s.name} className="mt-[3cqw]">
              <div className="flex justify-between">
                <span>{s.name}</span>
                <span>{s.level}/10</span>
              </div>
              <div className="mt-[1.4cqw] flex gap-[1cqw]">
                {Array.from({ length: 10 }, (_, i) => (
                  <motion.i
                    key={i}
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="h-[3.4cqw] flex-1 bg-px-night"
                    style={i < s.level ? { background: c } : undefined}
                  />
                ))}
              </div>
              <span
                className="block mt-[1.4cqw] mb-[2.4cqw] text-[4.6cqw]"
                style={{ color: c }}
              >
                {s.group}
              </span>
            </div>
          ))}
        </Card>
      );
    case "projects":
      return (
        <>
          {projects.map((p) => (
            <Card key={p.title} color={c} title={p.title}>
              <p>{p.description}</p>
              <div className="my-[3cqw] flex flex-wrap gap-[2cqw]">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="bg-px-night px-[2cqw] py-[1.6cqw] font-pixel text-[2.6cqw] text-px-mint"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {p.links.map((l) => (
                <motion.a
                  key={l.label}
                  whileTap={{ y: 4 }}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mr-[2cqw] mt-[1cqw] inline-flex items-center gap-[1.5cqw] bg-px-gold px-[3cqw] py-[2cqw] font-pixel text-[3cqw] text-px-night shadow-[0_4px_0_#b5862a]"
                >
                  {l.label} <ExternalLink size={12} strokeWidth={3} />
                </motion.a>
              ))}
            </Card>
          ))}
        </>
      );
    case "timeline":
      return (
        <>
          {timeline.map((t) => (
            <Card key={t.title} color={c} title={t.title}>
              <small className="mb-[1.5cqw] block text-[5.4cqw] text-px-cyan">
                {t.period} @ {t.place}
              </small>
              <p>{t.text}</p>
            </Card>
          ))}
        </>
      );
    case "contact":
      return (
        <>
          {contact.map((k) => {
            const Icon = icons[k.icon];
            return (
              <Card key={k.label} color={k.color}>
                <a
                  href={k.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-[4cqw]"
                >
                  <span
                    className="grid h-[14cqw] w-[14cqw] flex-none place-items-center text-[7cqw] text-px-cream"
                    style={{ background: k.color }}
                  >
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <b className="mb-[1.5cqw] block font-pixel text-[3cqw] font-normal text-px-gold">
                      {k.label}
                    </b>
                    <span className="break-all">{k.value}</span>
                  </span>
                </a>
              </Card>
            );
          })}
        </>
      );
    default:
      return null;
  }
}

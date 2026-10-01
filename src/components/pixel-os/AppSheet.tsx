"use client";
import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import AppContent from "./Appcontent";
import type { AppDef } from "./types";

export default function AppSheet({
  app,
  onClose,
}: {
  app: AppDef;
  onClose: () => void;
}) {
  return (
    <motion.section
      aria-label={app.label}
      className="absolute inset-0 z-[6] flex flex-col bg-px-night"
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", stiffness: 320, damping: 34 }}
    >
      <header
        className="flex items-center gap-[3cqw] px-[5cqw] pb-[4cqw] pt-[12cqw] font-pixel text-[4.4cqw] text-px-night"
        style={{ background: app.color }}
      >
        <button
          onClick={onClose}
          aria-label="Back"
          className="bg-px-night p-[2cqw] text-px-cream"
        >
          <ChevronLeft size={18} strokeWidth={4} />
        </button>
        {app.label}
      </header>
      <main className="flex flex-1 flex-col gap-[5cqw] overflow-auto p-[5cqw] pb-[12cqw] [scrollbar-width:none]">
        <AppContent app={app} />
      </main>
    </motion.section>
  );
}

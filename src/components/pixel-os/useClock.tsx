"use client";
import { useEffect, useState } from "react";

const pad = (n: number) => String(n).padStart(2, "0");

export function useClock() {
  const [now, setNow] = useState<Date | null>(null); // null on the server avoids hydration mismatch
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  return {
    hh: now ? pad(now.getHours()) : "--",
    mm: now ? pad(now.getMinutes()) : "--",
    date: now
      ? now.toLocaleDateString([], {
          weekday: "long",
          day: "numeric",
          month: "long",
        })
      : "",
  };
}

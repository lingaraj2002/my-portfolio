"use client";
import { useEffect, useState } from "react";

export function useClock() {
  const [now, setNow] = useState<Date | null>(null); // null on the server avoids hydration mismatch
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  return {
    time: now
      ? now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })
      : "--:--",
    date: now
      ? now.toLocaleDateString([], {
          weekday: "long",
          day: "numeric",
          month: "long",
        })
      : "",
  };
}

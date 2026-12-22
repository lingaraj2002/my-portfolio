"use client";

import { useRef } from "react";

export default function MobileNavigation({
  navigation,
}: {
  navigation: string[][];
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  function close() {
    if (menu.current) menu.current.open = false;
  }
  return (
    <details
      className="pf-mobile-nav"
      ref={menu}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          close();
          menu.current?.querySelector("summary")?.focus();
        }
      }}
    >
      <summary aria-label="Navigation menu">
        <span />
        <span />
        <span />
      </summary>
      <nav aria-label="Mobile navigation">
        {navigation.map(([label, href]) => (
          <a key={label} href={href} onClick={close}>
            {label}
          </a>
        ))}
      </nav>
    </details>
  );
}

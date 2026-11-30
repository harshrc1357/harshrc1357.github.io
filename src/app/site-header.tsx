"use client";

import { useEffect, useState } from "react";
import { LINKS } from "./data";
import { NewTabMark } from "./icons";

const NAV_ITEMS = [
  { id: "top", label: "Home" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

// A section counts as current once its top passes this share of the screen height.
const ACTIVE_LINE = 0.4;

function currentSectionId(): string {
  let current: string = NAV_ITEMS[0].id;
  for (const item of NAV_ITEMS) {
    const target = document.getElementById(item.id);
    // Education and contact sit inside a view wrapper, so the position comes from the view, not from the section inside it.
    const view = target?.closest(".view") ?? target;
    if (view && view.getBoundingClientRect().top <= window.innerHeight * ACTIVE_LINE) current = item.id;
  }
  return current;
}

export default function SiteHeader() {
  const [activeId, setActiveId] = useState<string>(NAV_ITEMS[0].id);

  useEffect(() => {
    const update = () => setActiveId(currentSectionId());
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header className="site-header">
      <nav className="nav" aria-label="Primary navigation">
        <a className="brand" href="#top">Harsh Chauhan<span>.</span></a>
        <div className="nav-links">
          {NAV_ITEMS.map((item) => (
            <a key={item.id} href={`#${item.id}`} aria-current={activeId === item.id ? "location" : undefined}>
              {item.label}
            </a>
          ))}
        </div>
        <a className="nav-cta" href={LINKS.resume} target="_blank" rel="noopener noreferrer">Résumé <NewTabMark /></a>
      </nav>
    </header>
  );
}

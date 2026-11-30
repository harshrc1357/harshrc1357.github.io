"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";

type Props = {
  kind: string;
  short: ReactNode;
  full: ReactNode;
  isPinned: boolean;
};

// One result line. A pinned line always shows the full sentence.
// Any other line is a button: a click, tap, Enter, or Space swaps the short line for the full sentence in place.
export default function ResultItem({ kind, short, full, isPinned }: Props) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const tag = <span className={`result-kind kind-${kind.toLowerCase()}`}>{kind}</span>;

  if (isPinned) {
    return (
      <li>
        <div className="result-row">
          {tag}
          <span className="result-text">{full}</span>
        </div>
      </li>
    );
  }

  return (
    <li>
      <button type="button" className="result-row" aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}>
        {tag}
        <span className="result-text">{isOpen ? full : short}</span>
      </button>
    </li>
  );
}

"use client";

import { useState } from "react";
import type { ReactNode } from "react";

type Props = {
  label: string;
  children: ReactNode;
};

// On desktop the content always shows and the button is hidden (see .more in globals.css).
// On phones and tablets the content is collapsed until the visitor taps "More".
export default function MoreToggle({ label, children }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`more${isOpen ? " is-open" : ""}`}>
      <div className="more-body">{children}</div>
      <button type="button" className="more-button" aria-expanded={isOpen} onClick={() => setIsOpen((open) => !open)}>
        {isOpen ? "Less" : "More"}
        <span className="sr-only"> about {label}</span>
      </button>
    </div>
  );
}

"use client";

import { useState, type ReactNode } from "react";

interface AccordionProps {
  children: ReactNode;
}

export default function Accordion({ children }: AccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className={`saiba-mais-btn${open ? " open" : ""}`}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        Saiba mais
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      <div
        className={`saiba-mais-content${open ? " open" : ""}`}
        aria-hidden={!open}
      >
        <div className="saiba-mais-inner">{children}</div>
      </div>
    </>
  );
}

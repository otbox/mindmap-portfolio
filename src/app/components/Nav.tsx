"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/", label: "Home", match: (p: string) => p === "/" },
  {
    href: "/projects",
    label: "Projetos",
    match: (p: string) => p.startsWith("/projects") || p.startsWith("/portfolio"),
  },
  { href: "/about", label: "About", match: (p: string) => p.startsWith("/about") },
  {
    href: "/academic",
    label: "Acadêmico",
    match: (p: string) => p.startsWith("/academic"),
  },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <nav>
      <Link href="/" className="nav-logo" onClick={() => setOpen(false)}>
        &lt;<span>/</span>dev&gt; Otávio Cruz
      </Link>
      <div className={`nav-links${open ? " open" : ""}`} id="navLinks">
        {LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={link.match(pathname) ? "active" : undefined}
            onClick={() => setOpen(false)}
          >
            {link.label}
          </Link>
        ))}
      </div>
      <button
        className="hamburger"
        id="hamburger"
        aria-label="Menu"
        type="button"
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  );
}

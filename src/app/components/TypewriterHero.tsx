"use client";

import { useEffect, useState } from "react";

const PHRASES = [
  "Full-Stack Developer",
  "React & Next.js",
  "TypeScript Enjoyer",
  "Docker Sailor",
  "ADS @ Unicamp",
];

export default function TypewriterHero() {
  const [text, setText] = useState("");

  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeout: ReturnType<typeof setTimeout>;

    function tick() {
      const current = PHRASES[phraseIndex];
      if (!isDeleting) {
        charIndex += 1;
        setText(current.substring(0, charIndex));
        if (charIndex === current.length) {
          isDeleting = true;
          timeout = setTimeout(tick, 2000);
          return;
        }
        timeout = setTimeout(tick, 100);
      } else {
        charIndex -= 1;
        setText(current.substring(0, Math.max(charIndex, 0)));
        if (charIndex < 0) {
          isDeleting = false;
          phraseIndex = (phraseIndex + 1) % PHRASES.length;
          charIndex = 0;
          timeout = setTimeout(tick, 400);
          return;
        }
        timeout = setTimeout(tick, 60);
      }
    }

    timeout = setTimeout(tick, 400);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <p className="hero-tagline">
      {text}
      <span className="cursor-blink">_</span>
    </p>
  );
}

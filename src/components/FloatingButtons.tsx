"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";

// Floating buttons (Glow Box style): green WhatsApp chat button on top,
// dark scroll button below it. The scroll button steps down section by
// section; at the footer it flips to point up and returns to the hero.
const SECTION_IDS = [
  "home",
  "about",
  "skills",
  "resume",
  "portfolio",
  "services",
  "contact",
];

export default function FloatingButtons() {
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    function onScroll() {
      const nearBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 80;
      setAtBottom(nearBottom);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleScrollClick() {
    if (atBottom) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const y = window.scrollY + 80;
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (top > y) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "smooth",
    });
  }

  return (
    <div className="float-stack">
      <a
        className="wa-float"
        href={portfolio.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
          <path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.6Z M9 8.3c.3-.6.7-.5 1-.1l.8 1.7c.1.3 0 .6-.3.9l-.5.5c.8 1.5 1.8 2.5 3.4 3.2l.6-.7c.3-.3.5-.3.9-.1l1.5.7c.4.2.5.5.4.9-.2.9-1 1.6-2 1.7-2.7.1-7.7-3.8-7.9-7 0-.7.3-1.3.7-1.7Z" />
        </svg>
      </a>
      <button
        type="button"
        className={`scroll-float${atBottom ? " up" : ""}`}
        onClick={handleScrollClick}
        aria-label={atBottom ? "Back to top" : "Next section"}
        title={atBottom ? "Back to top" : "Next section"}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </div>
  );
}

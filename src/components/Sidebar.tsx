"use client";

import { useEffect, useState } from "react";
import { portfolio } from "@/data/portfolio";

const NAV = [
  { id: "home", label: "Home", icon: "M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1V11z" },
  { id: "about", label: "About", icon: "M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4 0-8 2-8 4.5V20h16v-1.5C20 16 16 14 12 14z" },
  { id: "resume", label: "Resume", icon: "M6 2h9l5 5v15H6V2zm8 0v6h6M9 13h6M9 17h6" },
  { id: "portfolio", label: "Portfolio", icon: "M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" },
  { id: "services", label: "Services", icon: "M12 2l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4L4.2 7.7l5.4-.8L12 2z" },
  { id: "contact", label: "Contact", icon: "M4 4h16v12H4zM4 5l8 6 8-6" },
];

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.22 8.09h4.56V23H.22V8.09zM8.34 8.09h4.37v2.04h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.47 3.04 5.47 7v8.24h-4.56v-7.3c0-1.74-.03-3.99-2.43-3.99-2.44 0-2.81 1.9-2.81 3.86V23H8.34V8.09z" />
    </svg>
  );
}

export default function Sidebar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const ids = NAV.map((n) => n.id);
      let current = "home";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <button
        className="hamburger"
        onClick={() => setOpen(true)}
        aria-label="Open navigation"
      >
        ☰
      </button>

      <aside className="rail" aria-label="Main navigation">
        <div className="rail-logo" title={portfolio.name}>
          <img src="/about-photo.jpg" alt={portfolio.name} />
        </div>
        <nav>
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`} className={active === item.id ? "active" : ""} aria-label={item.label}>
              <Icon d={item.icon} />
              <span className="nav-label">{item.label}</span>
            </a>
          ))}
        </nav>
        <div className="rail-social">
          <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <LinkedInIcon />
          </a>
        </div>
      </aside>

      <div className={`mobile-nav ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="backdrop" onClick={() => setOpen(false)} />
        <div className="panel">
          <button className="close-btn" onClick={() => setOpen(false)} aria-label="Close navigation">×</button>
          <div className="avatar">
            <img src="/about-photo.jpg" alt={portfolio.name} />
          </div>
          <h3>{portfolio.name}</h3>
          <p>{portfolio.title}</p>
          <nav>
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active === item.id ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                <Icon d={item.icon} /> {item.label}
              </a>
            ))}
            <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedInIcon /> LinkedIn
            </a>
          </nav>
        </div>
      </div>
    </>
  );
}

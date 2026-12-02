"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { LinkedInIcon } from "@/components/Sidebar";

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    const role = portfolio.roles[roleIndex];
    let i = 0;
    const type = setInterval(() => {
      i += 1;
      setTyped(role.slice(0, i));
      if (i >= role.length) {
        clearInterval(type);
        setTimeout(() => setRoleIndex((r) => (r + 1) % portfolio.roles.length), 1800);
      }
    }, 55);
    return () => clearInterval(type);
  }, [roleIndex]);

  return (
    <section id="home" className="hero">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1>
            {portfolio.name.split(" ")[0]}{" "}
            <span className="accent">{portfolio.name.split(" ").slice(1).join(" ")}</span>
          </h1>
          <p className="typed">
            I&rsquo;m a <strong>{typed}</strong>
            <span className="caret" />
          </p>
          <p className="lead">{portfolio.summary}</p>
          <div className="btn-row">
            <a className="btn btn-primary" href="#portfolio">View My Work</a>
            <a className="btn btn-outline" href="#contact">Get In Touch</a>
          </div>
          <div className="socials">
            <a className="social-circle" href={portfolio.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
          </div>
          <div className="stats">
            {portfolio.stats.map((s) => (
              <div className="stat" key={s.label}>
                <b>{s.value}{s.suffix}</b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

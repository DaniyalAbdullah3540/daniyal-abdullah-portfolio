"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

type Filter = "All" | "Web" | "App";
const FILTERS: Filter[] = ["All", "Web", "App"];

const ICONS: Record<string, string> = {
  "Glow Box – E-Commerce Website": "◆",
  "Employee Management System": "▦",
  "Smart Patient Management System": "+",
};

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>("All");
  const visible = portfolio.projects.filter(
    (p) => filter === "All" || p.category === filter
  );

  return (
    <section id="portfolio" className="section">
      <div className="container">
        <SectionHeading
          title="Portfolio"
          intro="A few of the full-stack applications I've built — e-commerce, employee management, and patient management."
        />
        <div className="filters" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {f}
            </button>
          ))}
        </div>
        <motion.div className="projects-grid" layout>
          <AnimatePresence mode="popLayout">
            {visible.map((project, i) => (
              <motion.article
                key={project.title}
                className="project-card"
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.7, delay: (i % 3) * 0.12 }}
              >
                <div className={`card-head g${i % 3}`} aria-hidden="true">
                  {ICONS[project.title] ?? "⬢"}
                </div>
                <div className="card-body">
                  <span className="cat">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tags">
                    {project.stack.map((t) => (
                      <span className="tag" key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          title="About"
          intro="A Full Stack Developer from Lahore who turns ideas into working web applications — clean interfaces, solid APIs, and real projects shipped end to end."
        />
        <motion.div
          className="about-grid"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="avatar-box" role="img" aria-label={`${portfolio.name} — initials placeholder`}>
            <span className="initials">{portfolio.initials}</span>
            <span className="name">{portfolio.name}</span>
          </div>
          <div className="about-text">
            <p>{portfolio.about.intro}</p>
            <p>{portfolio.summary}</p>
            <ul className="details">
              {portfolio.about.details.map((d) => (
                <li key={d.label}>
                  <span className="chev">›</span>
                  <span>
                    <b>{d.label}:</b>{" "}
                    {d.href ? (
                      <a href={d.href} target="_blank" rel="noopener noreferrer">{d.value}</a>
                    ) : (
                      d.value
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

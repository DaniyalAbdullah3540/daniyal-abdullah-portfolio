"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function Skills() {
  const half = Math.ceil(portfolio.skills.length / 2);
  const columns = [portfolio.skills.slice(0, half), portfolio.skills.slice(half)];

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          title="Skills"
          intro="The technologies I use every day to build full-stack web applications. Skill levels are my own estimates and will be updated as I grow."
        />
        <div className="skills-grid">
          {columns.map((col, ci) => (
            <div key={ci}>
              {col.map((skill) => (
                <div className="skill" key={skill.name}>
                  <div className="skill-top">
                    <span>{skill.name}</span>
                    <span>{skill.level}%</span>
                  </div>
                  <div className="track">
                    <motion.div
                      className="fill"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ duration: 0.9, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="tools-row">
          <h3>Tools &amp; Practices</h3>
          <div className="chips">
            {portfolio.tools.map((t) => (
              <span className="chip" key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

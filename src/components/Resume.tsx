"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container">
        <SectionHeading
          title="Resume"
          intro="My professional experience and education — what I've built, where I've worked, and what I'm studying."
        />
        <div className="resume-grid">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8 }}
          >
            <h3>Summary</h3>
            <div className="timeline">
              <div className="timeline-item">
                <h4>{portfolio.name}</h4>
                <p>{portfolio.summary}</p>
              </div>
            </div>
            <h3 style={{ marginTop: 8 }}>Education</h3>
            <div className="timeline">
              {portfolio.education.map((e) => (
                <div className="timeline-item" key={e.degree}>
                  <h4>{e.degree}</h4>
                  <span className="period">{e.period}</span>
                  <div className="org">{e.school}</div>
                  <p>{e.description}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <h3>Professional Experience</h3>
            <div className="timeline">
              {portfolio.experience.map((job) => (
                <div className="timeline-item" key={job.role}>
                  <h4>{job.role}</h4>
                  <span className="period">{job.period}</span>
                  <div className="org">{job.company} — {job.type}</div>
                  <p>{job.description}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

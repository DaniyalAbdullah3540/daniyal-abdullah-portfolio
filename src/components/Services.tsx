"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";

const ICONS = [
  "M4 5h16v14H4zM4 7l8 6 8-6",
  "M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z",
  "M6 2h12v20H6zM9 7h6M9 11h6M9 15h4",
  "M3 5h18v14H3zM3 9h18",
  "M4 4h16v16H4zM4 9h16M9 9v11",
  "M5 3h14v18H5zM8 7h8M8 11h8M8 15h5",
];

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="container">
        <SectionHeading
          title="Services"
          intro="What I can build for you — grounded in the work I've already done on real full-stack projects."
        />
        <div className="services-grid">
          {portfolio.services.map((service, i) => (
            <motion.div
              className="service-card"
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 3) * 0.12 }}
            >
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d={ICONS[i % ICONS.length]} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

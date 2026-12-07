"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import { LinkedInIcon } from "@/components/Sidebar";

export default function Footer() {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8 }}
    >
      <h3>{portfolio.name}</h3>
      <p>{portfolio.name} — {portfolio.title}</p>
      <div className="socials">
        <a className="social-circle" href={portfolio.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <LinkedInIcon />
        </a>
      </div>
      <p className="copy">© {portfolio.name}. All Rights Reserved.</p>
    </motion.footer>
  );
}

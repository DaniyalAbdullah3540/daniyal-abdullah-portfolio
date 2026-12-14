"use client";

import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";

export default function Footer() {
  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.8 }}
    >
      <p className="copy">© {portfolio.name}. All Rights Reserved.</p>
    </motion.footer>
  );
}

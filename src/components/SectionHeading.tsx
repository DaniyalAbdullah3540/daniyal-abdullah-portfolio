import { motion } from "framer-motion";

export default function SectionHeading({ title, intro }: { title: string; intro: string }) {
  return (
    <motion.div
      className="section-head"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8 }}
    >
      <h2>{title}</h2>
      <p>{intro}</p>
    </motion.div>
  );
}

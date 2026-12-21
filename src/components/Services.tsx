"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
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

function StackCard({
  service,
  index,
  total,
  progress,
}: {
  service: (typeof portfolio.services)[number];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const isLast = index === total - 1;
  // As later cards stack over this one, shrink + dim it a little more
  // for each card above it (deck-of-cards look). Last card stays full.
  const depth = total - 1 - index;
  const scale = useTransform(
    progress,
    [index / total, 1],
    [1, 1 - depth * 0.035]
  );
  const brightness = useTransform(
    progress,
    [index / total, 1],
    [1, 1 - depth * 0.03]
  );
  const filter = useMotionTemplate`brightness(${brightness})`;

  return (
    <motion.div
      className={`service-stack-card${isLast ? " last" : ""}`}
      data-service-card={index}
      style={{
        scale,
        filter,
        zIndex: index + 1,
        top: `calc(var(--stack-top) + ${index * 12}px)`,
      }}
    >
      <div className="service-num">
        {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
      <div className="service-icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path
            d={ICONS[index % ICONS.length]}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
    </motion.div>
  );
}

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [pillVisible, setPillVisible] = useState(false);
  const total = portfolio.services.length;

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const onScroll = () => {
      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      const cards = section.querySelectorAll<HTMLElement>("[data-service-card]");
      const lastCard = cards[cards.length - 1];
      const contact = document.querySelector("#contact");
      const contactTop = contact
        ? contact.getBoundingClientRect().top
        : Number.POSITIVE_INFINITY;
      setPillVisible(
        rect.top < vh * 0.6 &&
          lastCard.getBoundingClientRect().bottom > vh * 0.49 &&
          contactTop > vh * 0.9
      );

      let current = 0;
      cards.forEach((card, i) => {
        if (card.getBoundingClientRect().top <= vh * 0.45) current = i;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="services" className="section" ref={sectionRef}>
      <div className="container">
        <SectionHeading
          title="Services"
          intro="What I can build for you — grounded in the work I've already done on real full-stack projects."
        />
        <div className="services-stack" ref={stackRef}>
          {portfolio.services.map((service, i) => (
            <StackCard
              key={service.title}
              service={service}
              index={i}
              total={total}
              progress={scrollYProgress}
            />
          ))}
          <div className="services-stack-spacer" aria-hidden="true" />
        </div>
      </div>
      <div
        className={`services-progress${pillVisible ? " show" : ""}`}
        aria-hidden="true"
      >
        {String(active + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </div>
    </section>
  );
}

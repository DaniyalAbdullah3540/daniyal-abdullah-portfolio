"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import { LinkedInIcon } from "@/components/Sidebar";

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
      <path d="M20 11.6a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.6Z M9 8.3c.3-.6.7-.5 1-.1l.8 1.7c.1.3 0 .6-.3.9l-.5.5c.8 1.5 1.8 2.5 3.4 3.2l.6-.7c.3-.3.5-.3.9-.1l1.5.7c.4.2.5.5.4.9-.2.9-1 1.6-2 1.7-2.7.1-7.7-3.8-7.9-7 0-.7.3-1.3.7-1.7Z" />
    </svg>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "demo">("idle");

  // Success note shows for 3 seconds, then removes itself.
  useEffect(() => {
    if (status !== "sent") return;
    const t = setTimeout(() => setStatus("idle"), 3000);
    return () => clearTimeout(t);
  }, [status]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!portfolio.formspreeEndpoint) {
      setStatus("demo");
      return;
    }
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch(portfolio.formspreeEndpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          title="Contact"
          intro="Want to work together or just say hello? Reach me on WhatsApp, LinkedIn, or send a message below."
        />
        <div className="contact-grid">
          <div className="contact-info">
            <motion.div
              className="contact-row"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8 }}
            >
              <div className="icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" />
                </svg>
              </div>
              <div>
                <h4>Location</h4>
                <p>{portfolio.location}</p>
              </div>
            </motion.div>
            <motion.div
              className="contact-row"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: 0.12 }}
            >
              <div className="icon"><LinkedInIcon /></div>
              <div>
                <h4>LinkedIn</h4>
                <p>
                  <a href={portfolio.linkedin} target="_blank" rel="noopener noreferrer">
                    {portfolio.linkedinLabel}
                  </a>
                </p>
              </div>
            </motion.div>
            <motion.div
              className="contact-row"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: 0.24 }}
            >
              <a
                className="icon wa"
                href={portfolio.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat on WhatsApp"
                title="Chat on WhatsApp"
              >
                <WhatsAppIcon />
              </a>
              <div>
                <h4>Phone / WhatsApp</h4>
                <p>
                  <a href={portfolio.phoneHref}>{portfolio.phone}</a>
                  <a
                    className="wa-chat-btn"
                    href={portfolio.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Chat on WhatsApp
                  </a>
                </p>
              </div>
            </motion.div>
            <motion.div
              className="contact-row"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.8, delay: 0.36 }}
            >
              <div className="icon">
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 12a5 5 0 1 0-5-5 5 5 0 0 0 5 5zm0 2c-4 0-8 2-8 4.5V20h16v-1.5C20 16 16 14 12 14z" />
                </svg>
              </div>
              <div>
                <h4>Freelance</h4>
                <p>Available</p>
              </div>
            </motion.div>
          </div>

          <motion.form
            className="contact-form"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <input type="text" name="name" placeholder="Your Name" required aria-label="Your Name" />
              <input type="email" name="email" placeholder="Your Email" required aria-label="Your Email" />
            </div>
            <input type="text" name="subject" placeholder="Subject" required aria-label="Subject" />
            <textarea name="message" placeholder="Message" required aria-label="Message" />
            <div>
              <button className="btn btn-primary" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "Send Message"}
              </button>
            </div>
            {status === "sent" && (
              <p className="form-note success" role="status">
                Message sent successfully. I will reply to your email soon.
              </p>
            )}
            {status === "error" && (
              <p className="form-note error" role="status">
                Message could not be sent. Please try again, or reach me on WhatsApp.
              </p>
            )}
            {status === "demo" && (
              <p className="form-note" role="status">
                The email form is being connected — meanwhile, please reach me on WhatsApp or LinkedIn.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}

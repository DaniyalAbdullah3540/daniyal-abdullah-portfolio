"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { portfolio } from "@/data/portfolio";
import SectionHeading from "@/components/SectionHeading";
import { LinkedInIcon } from "@/components/Sidebar";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="section">
      <div className="container">
        <SectionHeading
          title="Contact"
          intro="Want to work together or just say hello? The best way to reach me is through LinkedIn."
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
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="form-row">
              <input type="text" name="name" placeholder="Your Name" required aria-label="Your Name" />
              <input type="email" name="email" placeholder="Your Email" required aria-label="Your Email" />
            </div>
            <input type="text" name="subject" placeholder="Subject" required aria-label="Subject" />
            <textarea name="message" placeholder="Message" required aria-label="Message" />
            <div>
              <button className="btn btn-primary" type="submit">Send Message</button>
            </div>
            {submitted && (
              <p className="form-note" role="status">
                This form is a demo in the portfolio mock — please reach out via LinkedIn.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
